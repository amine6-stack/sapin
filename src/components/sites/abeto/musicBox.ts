let audioCtx: AudioContext | null = null;
let loopTimer: number | null = null;
let stepIdx = 0;

// Gentle winter music-box melody (Hz)
const MELODY = [
  523.25, 659.25, 783.99, 659.25,
  587.33, 698.46, 880.0, 698.46,
  523.25, 659.25, 783.99, 1046.5,
  987.77, 783.99, 659.25, 587.33,
];

function playBellNote(freq: number, volume = 0.035, duration = 1.4) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.05);
}

export function playChime() {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      setTimeout(() => playBellNote(freq, 0.045, 0.7), idx * 75);
    });
  } catch {
    // Ignore audio context restriction
  }
}

export function startMusicBox() {
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    stopMusicBox();
    stepIdx = 0;
    playBellNote(MELODY[0], 0.03, 1.5);
    loopTimer = window.setInterval(() => {
      stepIdx = (stepIdx + 1) % MELODY.length;
      playBellNote(MELODY[stepIdx], 0.028, 1.5);
    }, 620);
  } catch {
    // Ignore audio context restriction
  }
}

export function stopMusicBox() {
  if (loopTimer !== null) {
    window.clearInterval(loopTimer);
    loopTimer = null;
  }
}
