/**
 * Reconhecimento de fala dentro do próprio aparelho (Vosk em WebAssembly).
 * O áudio nunca sai daqui nem é guardado. Para trocar de motor, basta manter:
 *   isSupported() · loadEngine(languageId) · listen({ ... })
 */
const FILES = { pt: "/modelos/pt.tar.gz", en: "/modelos/en.tar.gz" };
const SCRIPT = "/modelos/vosk.js";
const LIMIT = 8000; // ms no máximo ouvindo
const PAUSE = 900; // ms de silêncio depois da fala
const ANSWER = 6000; // ms esperando o motor responder

const models = {};
let script = null;

export const isSupported = () => typeof WebAssembly === "object" && Boolean(navigator.mediaDevices?.getUserMedia) && typeof AudioContext === "function";

function loadScript() {
  if (window.Vosk) return Promise.resolve();
  script ||= new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = SCRIPT;
    el.onload = resolve;
    el.onerror = () => { script = null; el.remove(); reject(new Error("engine")); };
    document.head.append(el);
  });
  return script;
}

/** Baixa e abre o modelo uma vez por língua; as próximas chamadas reaproveitam. */
export function loadEngine(languageId) {
  models[languageId] ||= loadScript()
    .then(() => window.Vosk.createModel(new URL(FILES[languageId], window.location.href).href, -1))
    .catch((error) => { delete models[languageId]; throw error; });
  return models[languageId];
}

const loudness = (samples) => Math.sqrt(samples.reduce((sum, s) => sum + s * s, 0) / samples.length);

/**
 * Ouve uma fala. Resolve com { status: "heard", heard: [{ text, confidence }] },
 * { status: "silence" }, { status: "cancelled" }, { status: "denied" } ou { status: "failed" }.
 * Chame dentro do toque. `stopSignal` encerra e avalia; `cancelSignal` descarta tudo.
 */
export async function listen({ languageId, grammar, onLevel, onListening, onChecking, stopSignal, cancelSignal }) {
  let stream;
  let context;
  let recognizer;
  let processor;
  const closeMic = () => {
    if (processor) processor.onaudioprocess = null;
    stream?.getTracks().forEach((track) => track.stop());
    if (context?.state !== "closed") context?.close();
  };

  try {
    context = new AudioContext();
    context.resume();
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (error) {
      return { status: ["NotAllowedError", "SecurityError"].includes(error.name) ? "denied" : "failed" };
    }
    const model = await loadEngine(languageId);
    if (cancelSignal.aborted) return { status: "cancelled" };

    recognizer = new model.KaldiRecognizer(context.sampleRate, JSON.stringify(grammar));
    recognizer.setWords(true);
    const heard = [];
    let finish;
    const answered = new Promise((resolve, reject) => {
      finish = resolve;
      recognizer.on("error", () => reject(new Error("engine")));
    });
    let closing = false;
    recognizer.on("result", ({ result }) => {
      if (result?.text) {
        const words = result.result || [];
        const confidence = words.length ? words.reduce((sum, w) => sum + w.conf, 0) / words.length : 1;
        heard.push({ text: result.text, confidence });
      }
      if (closing) finish();
    });
    answered.catch(() => {}); // tratado mais abaixo

    let spoke = false;
    await new Promise((resolve) => {
      const started = performance.now();
      let floor = 0.01;
      let lastVoice = 0;
      processor = context.createScriptProcessor(4096, 1, 1);
      processor.onaudioprocess = (event) => {
        const samples = event.inputBuffer.getChannelData(0).slice();
        const level = loudness(samples);
        const now = performance.now();
        const voice = level > Math.max(0.012, floor * 3);
        if (voice) { spoke = true; lastVoice = now; } else floor = floor * 0.9 + level * 0.1;
        onLevel?.(Math.min(1, level * 8));
        recognizer.acceptWaveformFloat(samples, context.sampleRate);
        if (now - started > LIMIT || (spoke && now - lastVoice > PAUSE)) resolve();
      };
      context.createMediaStreamSource(stream).connect(processor);
      processor.connect(context.destination); // sem isso o Chrome não processa; a saída é silêncio
      stopSignal.addEventListener("abort", resolve, { once: true });
      cancelSignal.addEventListener("abort", resolve, { once: true });
      if (stopSignal.aborted || cancelSignal.aborted) resolve();
      onListening?.();
    });

    const { sampleRate } = context;
    closeMic();
    if (cancelSignal.aborted) return { status: "cancelled" };
    if (!spoke) return { status: "silence" };

    onChecking?.();
    recognizer.acceptWaveformFloat(new Float32Array(Math.round(sampleRate * 0.3)), sampleRate);
    closing = true;
    recognizer.retrieveFinalResult();
    await Promise.race([answered, new Promise((_, reject) => { setTimeout(() => reject(new Error("timeout")), ANSWER); })]);
    if (cancelSignal.aborted) return { status: "cancelled" };
    return { status: "heard", heard };
  } catch {
    return { status: cancelSignal.aborted ? "cancelled" : "failed" };
  } finally {
    closeMic();
    recognizer?.remove();
  }
}
