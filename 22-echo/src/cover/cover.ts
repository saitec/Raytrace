// The cover's behaviour: dust drifting in the spotlight, the button waking up once the first traced picture is
// on the card (the tracer sends "echo-ready"), and the curtain going up, with a sound made on the spot.
// ?skip opens straight into the room (for stills). window.__cover.seek(ms) freezes the cover's animations at a
// moment, so the README's captures are exact.
import "./cover.css";

const cover = document.getElementById("cover")!;
const button = cover.querySelector<HTMLButtonElement>(".raise")!;
const hint = document.getElementById("loaderNote")!;
const mark = document.getElementById("mark");
const links = document.querySelector(".links");
const params = new URLSearchParams(location.search);

// ---------- dust in the beam ----------
const canvas = cover.querySelector<HTMLCanvasElement>("canvas.dust")!;
const ctx = canvas.getContext("2d")!;
type Mote = { x: number; y: number; r: number; vx: number; vy: number; a: number; tw: number };
let motes: Mote[] = [];
let running = true;
const size = () => {
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  motes = Array.from({ length: Math.round((innerWidth * innerHeight) / 9000) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.4 + 0.3,
    vx: (Math.random() - 0.5) * 0.12,
    vy: -Math.random() * 0.18 - 0.03,
    a: Math.random(),
    tw: Math.random() * Math.PI * 2,
  }));
};
// how much of the beam's light a point is in: the cone from the top centre, wider as it falls
const inBeam = (x: number, y: number) => {
  const cx = innerWidth / 2;
  const half = (Math.min(innerWidth, innerHeight) * 0.7 * (0.06 + 0.44 * Math.max(0, y / innerHeight))) / 1;
  const d = Math.abs(x - cx) / Math.max(1, half);
  return Math.max(0, 1 - d * d);
};
const tick = (t: number) => {
  if (!running) return;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const m of motes) {
    m.x += m.vx + Math.sin(t / 2400 + m.tw) * 0.05;
    m.y += m.vy;
    if (m.y < -4) { m.y = innerHeight + 4; m.x = Math.random() * innerWidth; }
    if (m.x < -4) m.x = innerWidth + 4;
    if (m.x > innerWidth + 4) m.x = -4;
    const lit = inBeam(m.x, m.y);
    if (lit < 0.02) continue;
    const twinkle = 0.55 + 0.45 * Math.sin(t / 700 + m.tw * 3);
    ctx.fillStyle = `rgba(255, 236, 200, ${(lit * twinkle * (0.35 + m.a * 0.65)).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fill();
  }
  requestAnimationFrame(tick);
};
size();
addEventListener("resize", size);
requestAnimationFrame(tick);

// ---------- the sound of the curtain ----------
const fanfare = () => {
  try {
    const ac = new AudioContext();
    const now = ac.currentTime;
    const out = ac.createGain();
    out.gain.value = 0.5;
    out.connect(ac.destination);
    // a low boom, as the house goes dark
    const boom = ac.createOscillator();
    const bg = ac.createGain();
    boom.type = "sine";
    boom.frequency.setValueAtTime(90, now);
    boom.frequency.exponentialRampToValueAtTime(34, now + 1.6);
    bg.gain.setValueAtTime(0.0001, now);
    bg.gain.exponentialRampToValueAtTime(0.9, now + 0.03);
    bg.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    boom.connect(bg).connect(out);
    boom.start(now);
    boom.stop(now + 2.3);
    // the velvet sweeping aside: filtered noise, rising then falling
    const len = ac.sampleRate * 3;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const noise = ac.createBufferSource();
    noise.buffer = buf;
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 0.7;
    bp.frequency.setValueAtTime(300, now + 0.2);
    bp.frequency.exponentialRampToValueAtTime(1400, now + 1.3);
    bp.frequency.exponentialRampToValueAtTime(500, now + 2.8);
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.0001, now + 0.2);
    ng.gain.exponentialRampToValueAtTime(0.22, now + 1.1);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 2.9);
    noise.connect(bp).connect(ng).connect(out);
    noise.start(now + 0.2);
    // and a soft shimmer in a fifth, as the room shows
    [392, 587.3, 784].forEach((f, i) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      const at = now + 1.5 + i * 0.12;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.05, at + 0.4);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 3.4);
      o.connect(g).connect(out);
      o.start(at);
      o.stop(at + 3.5);
    });
    setTimeout(() => ac.close(), 6000);
  } catch {
    /* (no sound is fine) */
  }
};

// ---------- ready, and up ----------
let ready = false;
let opened = false;
const showHouse = () => {
  mark?.classList.add("on");
  links?.classList.add("on");
};
const raise = (quiet = false) => {
  if (!ready || opened) return;
  opened = true;
  if (!quiet) fanfare();
  cover.classList.add("open");
  // the velvet gathers to each side: a slow start, as if pulled on a rope, then it runs
  cover.querySelectorAll<HTMLElement>(".curtain").forEach((c) => {
    const side = c.classList.contains("left") ? -1 : 1;
    c.getAnimations().forEach((a) => a.cancel());
    c.animate(
      [
        { transform: "translateX(0) scaleX(1)", filter: "brightness(1)" },
        { transform: `translateX(${side * 6}%) scaleX(0.96)`, filter: "brightness(0.95)", offset: 0.18 },
        { transform: `translateX(${side * 104}%) scaleX(0.5)`, filter: "brightness(0.45)" },
      ],
      { duration: 2700, easing: "cubic-bezier(0.6, 0, 0.25, 1)", fill: "forwards" },
    );
  });
  setTimeout(showHouse, 2600);
  setTimeout(() => {
    running = false;
    cover.classList.add("gone");
  }, 4200);
};
const wake = () => {
  if (ready) return;
  ready = true;
  cover.classList.add("ready");
  button.disabled = false;
  button.textContent = "raise the curtain";
  hint.textContent = "sound on · or press enter";
  if (params.has("skip")) raise(true);
};
document.addEventListener("echo-ready", wake);
button.addEventListener("click", () => raise());
addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") raise();
});
if (!navigator.gpu) {
  button.textContent = "WebGPU needed";
  hint.classList.add("warn");
  hint.textContent = "open this in Chrome, Edge or Safari 26";
}

// ---------- captures ----------
Object.assign(window, {
  __cover: {
    // freeze every animation on the cover at ms since load (or, with open, ms since the curtain went up)
    seek(ms: number) {
      running = false;
      for (const a of document.getAnimations()) {
        a.pause();
        a.currentTime = ms;
      }
    },
    play() {
      for (const a of document.getAnimations()) a.play();
      running = true;
      requestAnimationFrame(tick);
    },
    wake,
    raise,
  },
});
