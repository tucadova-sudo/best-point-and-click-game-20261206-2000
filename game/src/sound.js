// Tiny WebAudio synth: soft blips and a warm win chord. No audio files, and
// nothing plays until the player has clicked (browsers require a gesture).
// In screenshot staging there is no gesture, so it stays silent.
let audio = null;

function context() {
  if (audio === null) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      audio = AC ? new AC() : false;
    } catch {
      audio = false;
    }
  }
  return audio || null;
}

function tone(freq, seconds, type = 'sine', gain = 0.08, when = 0) {
  const ctx = context();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t = ctx.currentTime + when;
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + seconds + 0.05);
}

export function playSound(name) {
  if (name === 'blip') tone(520, 0.08, 'sine', 0.05);
  else if (name === 'pickup') { tone(660, 0.1, 'sine', 0.07); tone(880, 0.14, 'sine', 0.07, 0.08); }
  else if (name === 'chime') { tone(740, 0.12, 'triangle', 0.06); tone(988, 0.2, 'triangle', 0.06, 0.1); }
  else if (name === 'unlock') { tone(300, 0.06, 'square', 0.05); tone(420, 0.1, 'square', 0.05, 0.07); }
  else if (name === 'thud') tone(140, 0.1, 'sine', 0.08);
  else if (name === 'song') { tone(392, 0.25, 'triangle', 0.05); tone(494, 0.25, 'triangle', 0.05, 0.22); tone(587, 0.4, 'triangle', 0.05, 0.44); }
  else if (name === 'win') {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.7, 'triangle', 0.06, i * 0.12));
  }
}
