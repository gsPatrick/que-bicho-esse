/** Musiquinha de vitória feita na hora (sem arquivo): sobe quatro notas e termina num acorde de sininhos. */
const NOTES = [
  [523.25, 0], [659.25, 0.14], [783.99, 0.28], [1046.5, 0.42],
  [783.99, 0.66], [1046.5, 0.8], [1318.5, 0.8], [1568, 0.8],
];
let context;

export default function playFanfare(volume) {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return () => {};
  context = context || new Context();
  context.resume?.();
  const master = context.createGain();
  master.gain.value = volume * 0.5;
  master.connect(context.destination);
  const now = context.currentTime + 0.04;
  NOTES.forEach(([pitch, at]) => {
    [[pitch, 0.5], [pitch * 2, 0.12]].forEach(([frequency, level]) => {
      const tone = context.createOscillator();
      const envelope = context.createGain();
      tone.type = "triangle";
      tone.frequency.value = frequency;
      // entrada macia: alegre, mas sem estalo nem susto
      envelope.gain.setValueAtTime(0.0001, now + at);
      envelope.gain.exponentialRampToValueAtTime(level, now + at + 0.03);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + at + (at >= 0.8 ? 1.3 : 0.5));
      tone.connect(envelope).connect(master);
      tone.start(now + at);
      tone.stop(now + at + 1.4);
    });
  });
  return () => {
    master.gain.setTargetAtTime(0, context.currentTime, 0.05);
    setTimeout(() => master.disconnect(), 300);
  };
}
