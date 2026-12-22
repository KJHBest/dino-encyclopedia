// 소리: 빵빵, 공룡 울음소리 (소리 파일 없이 그 자리에서 만들어요)
let ctx = null;
export function audioOn() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume();
  } catch { /* 소리를 못 내도 괜찮아요 */ }
  return ctx;
}

export function honk() {
  if (!audioOn()) return;
  const t = ctx.currentTime;
  [0, 0.28].forEach((off) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t + off);
    g.gain.exponentialRampToValueAtTime(0.18, t + off + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + off + 0.22);
    g.connect(ctx.destination);
    [415, 523].forEach((f) => {
      const o = ctx.createOscillator();
      o.type = "square";
      o.frequency.value = f;
      o.connect(g);
      o.start(t + off);
      o.stop(t + off + 0.25);
    });
  });
}

let noise = null;
function noiseBuffer() {
  if (noise) return noise;
  noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = noise.getChannelData(0);
  let b = 0;
  for (let i = 0; i < d.length; i++) d[i] = (b = b * 0.92 + (Math.random() * 2 - 1) * 0.3) * 1.6;
  return noise;
}

// 몸이 클수록 낮고 길게. kind: roar 육식 / call 초식 / horn 볏 공룡 / chirp 작은 공룡
export function cry(d, volume = 1) {
  if (!ctx || ctx.state !== "running" || volume < 0.03) return;
  const t = ctx.currentTime, big = Math.min(1, Math.log2(1 + d.len) / 4.6);
  const kind = d.len < 3.2 ? "chirp" : /parasaur|corytho/.test(d.id) ? "horn" : d.diet === "육식" ? "roar" : "call";
  const dur = kind === "chirp" ? 0.35 : 0.9 + big * 1.1, f0 = kind === "chirp" ? 620 - d.len * 90 : kind === "horn" ? 150 : 190 - big * 135;
  const out = ctx.createGain(), low = ctx.createBiquadFilter();
  low.type = "lowpass";
  low.frequency.setValueAtTime(f0 * 4, t);
  low.frequency.linearRampToValueAtTime(f0 * (kind === "roar" ? 11 : 6), t + dur * 0.3);
  low.frequency.linearRampToValueAtTime(f0 * 3, t + dur);
  low.Q.value = 3;
  out.gain.setValueAtTime(0.0001, t);
  out.gain.exponentialRampToValueAtTime(0.22 * volume, t + dur * 0.16);
  out.gain.setValueAtTime(0.2 * volume, t + dur * 0.55);
  out.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  low.connect(out);
  out.connect(ctx.destination);
  const wob = ctx.createOscillator(), wg = ctx.createGain();
  wob.frequency.value = kind === "roar" ? 27 : kind === "chirp" ? 14 : 6;
  wg.gain.value = f0 * (kind === "roar" ? 0.22 : kind === "horn" ? 0.02 : 0.08);
  wob.connect(wg);
  wob.start(t);
  wob.stop(t + dur);
  (kind === "horn" ? [1, 1.5, 2.01] : [1, 1.01, 2.03]).forEach((m, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = kind === "horn" ? "triangle" : "sawtooth";
    o.frequency.setValueAtTime(f0 * m * 0.8, t);
    o.frequency.linearRampToValueAtTime(f0 * m * (kind === "chirp" ? 1.5 : 1.15), t + dur * 0.3);
    o.frequency.linearRampToValueAtTime(f0 * m * 0.7, t + dur);
    wg.connect(o.frequency);
    g.gain.value = i ? 0.35 : 0.6;
    o.connect(g);
    g.connect(low);
    o.start(t);
    o.stop(t + dur);
  });
  if (kind === "roar" || kind === "call") {
    const n = ctx.createBufferSource(), g = ctx.createGain();
    n.buffer = noiseBuffer();
    n.playbackRate.value = 0.55 + (1 - big) * 0.6;
    g.gain.value = kind === "roar" ? 1.1 : 0.3;
    n.connect(g);
    g.connect(low);
    n.start(t);
    n.stop(t + dur);
  }
}
