/**
 * Reconhecimento de fala dentro do próprio aparelho (Vosk em WebAssembly).
 * O áudio nunca sai daqui nem é guardado. Para trocar de motor, basta manter:
 *   isSupported() · loadEngine(languageId) · listen({ ... })
 */
const FILES = { pt: "/modelos/pt.tar.gz", en: "/modelos/en.tar.gz" };
const SCRIPT = "/modelos/vosk.js";
const LIMIT = 10000; // ms no máximo ouvindo
const PAUSE = 1300; // ms de silêncio depois da fala
const AT_LEAST = 2200; // ms abertos no mínimo: um barulhinho não fecha o microfone antes da criança falar
const HELD_LIMIT = 20000; // ms no máximo com o botão apertado
const TAIL = 350; // ms a mais depois de soltar, para não cortar o fim da palavra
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

/** Ouve de novo a mesma fala, agora sem a opção "desconhecido": ajuda pronúncia ainda em construção. */
function forcedChoice(model, sampleRate, words, recording) {
  return new Promise((resolve) => {
    const recognizer = new model.KaldiRecognizer(sampleRate, JSON.stringify(words));
    const texts = [];
    let closing = false;
    let timer;
    const end = () => { clearTimeout(timer); recognizer.remove(); resolve(texts); };
    timer = setTimeout(end, ANSWER);
    recognizer.on("result", ({ result }) => { if (result?.text) texts.push(result.text); if (closing) end(); });
    recording.forEach((samples) => recognizer.acceptWaveformFloat(samples, sampleRate));
    recognizer.acceptWaveformFloat(new Float32Array(Math.round(sampleRate * 0.3)), sampleRate);
    closing = true;
    recognizer.retrieveFinalResult();
  });
}

/**
 * Ouve uma fala. Resolve com { status: "heard", heard: [{ text, confidence }] },
 * { status: "silence" }, { status: "cancelled" }, { status: "denied" } ou { status: "failed" }.
 * Chame dentro do toque. `stopSignal` encerra e avalia; `cancelSignal` descarta tudo.
 */
export async function listen({ languageId, grammar, secondChance, isHeld = () => false, onLevel, onListening, onChecking, stopSignal, cancelSignal }) {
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
    window.addEventListener("pointerup", () => { if (context.state === "suspended") context.resume(); }, { once: true });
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
    let loudFrames = 0;
    let released = false; // soltou o botão: avalia mesmo se a voz foi baixinha
    const recording = []; // só na memória, até o fim deste turno
    await new Promise((resolve) => {
      const started = performance.now();
      let floor = 0.003;
      let lastVoice = 0;
      processor = context.createScriptProcessor(4096, 1, 1);
      processor.onaudioprocess = (event) => {
        const samples = event.inputBuffer.getChannelData(0).slice();
        const level = loudness(samples);
        const now = performance.now();
        const voice = level > Math.max(0.006, floor * 2.2);
        if (voice) { loudFrames += 1; if (loudFrames > 1) spoke = true; lastVoice = now; } else floor = floor * 0.9 + level * 0.1;
        onLevel?.(Math.min(1, level * 8));
        recording.push(samples.slice());
        recognizer.acceptWaveformFloat(samples, context.sampleRate);
        if (isHeld()) { if (now - started > HELD_LIMIT) resolve(); } else if (now - started > LIMIT || (spoke && now - started > AT_LEAST && now - lastVoice > PAUSE)) resolve();
      };
      context.createMediaStreamSource(stream).connect(processor);
      processor.connect(context.destination); // sem isso o Chrome não processa; a saída é silêncio
      stopSignal.addEventListener("abort", () => { released = true; setTimeout(resolve, TAIL); }, { once: true });
      cancelSignal.addEventListener("abort", resolve, { once: true });
      if (cancelSignal.aborted) resolve();
      onListening?.();
    });

    const { sampleRate } = context;
    closeMic();
    if (cancelSignal.aborted) return { status: "cancelled" };
    if (!spoke && !released) return { status: "silence" };

    onChecking?.();
    recognizer.acceptWaveformFloat(new Float32Array(Math.round(sampleRate * 0.3)), sampleRate);
    closing = true;
    recognizer.retrieveFinalResult();
    await Promise.race([answered, new Promise((_, reject) => { setTimeout(() => reject(new Error("timeout")), ANSWER); })]);
    if (cancelSignal.aborted) return { status: "cancelled" };
    const guess = secondChance ? await forcedChoice(model, sampleRate, secondChance, recording) : [];
    if (cancelSignal.aborted) return { status: "cancelled" };
    return { status: "heard", heard, guess };
  } catch {
    return { status: cancelSignal.aborted ? "cancelled" : "failed" };
  } finally {
    closeMic();
    recognizer?.remove();
  }
}
