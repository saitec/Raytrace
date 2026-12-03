// The director's cut over Echo: time that ramps into slow motion on the beats that matter, a flash and a shake when
// the ball lands, bars that close in while time is slow, and lines of text between the beats. All of it is driven by
// the loop's own clock, so the loop still closes on itself. ?clean or the C key turns it all off.

export type Beats = { T: number; press: number; leave: number; toss: number; echoToss: number; throw: number; crossing: number; hit: number };

const params = new URLSearchParams(location.search);
export const cut = { on: !params.has("clean"), streak: 0.35, threshold: 3, fringe: 1, flash: 0.22 };

// distance from a to b round the loop, signed, in (-T/2, T/2]
const around = (a: number, b: number, T: number) => {
  let d = (a - b) % T;
  if (d > T / 2) d -= T;
  if (d <= -T / 2) d += T;
  return d;
};
const bump = (d: number, w: number) => Math.exp(-(d * d) / (2 * w * w));

// how fast the story runs at loop time t: 1 is real time
export const speedAt = (t: number, b: Beats) => {
  if (!cut.on) return 1;
  const slow =
    0.72 * bump(around(t, b.crossing, b.T), 0.45) + // the ball going through the glass
    0.62 * bump(around(t, b.hit + 0.15, b.T), 0.35) + // and landing
    0.45 * bump(around(t, b.press + 0.4, b.T), 0.6) + // palm to palm
    0.3 * bump(around(t, b.echoToss, b.T), 0.5); // the mirrors tossing late
  return Math.max(0.22, 1 - slow);
};

// what the picture does at loop time t
export const shotAt = (t: number, b: Beats, clock: number) => {
  if (!cut.on) return { flash: 0, fringe: 0, streak: 0, grade: 0, bars: 0, threshold: 1e9, shake: [0, 0] as [number, number] };
  const dh = around(t, b.hit, b.T);
  const hitHard = dh >= -0.04 ? Math.exp(-Math.max(0, dh) * 5.5) * (dh < 1.5 ? 1 : 0) : Math.exp(dh * 60);
  const dc = around(t, b.crossing, b.T);
  const crossFlash = dc >= 0 ? Math.exp(-dc * 9) * (dc < 0.8 ? 1 : 0) : Math.exp(dc * 50);
  const flash = 0.55 * hitHard + 0.22 * crossFlash;
  const slow = 1 - speedAt(t, b);
  const amp = 0.007 * hitHard + 0.0025 * crossFlash;
  const shake: [number, number] = [Math.sin(clock * 91.7) * amp, Math.cos(clock * 77.3) * amp * 0.8];
  return {
    flash: flash * cut.flash,
    fringe: (0.012 + 0.09 * flash) * cut.fringe,
    streak: cut.streak * (1 + 1.2 * flash),
    threshold: cut.threshold,
    grade: 0.85,
    bars: 0.055 + 0.075 * Math.min(1, slow / 0.7),
    shake,
  };
};

// the lines between the beats, in the loop's time
const lines = (b: Beats) => [
  { at: b.hit + 1.1, text: "late again." },
  { at: b.toss + 0.1, text: "he plays catch with the light." },
  { at: b.echoToss - 0.3, text: "every mirror remembers a different second." },
  { at: b.press - 1.4, text: "he reaches for himself." },
  { at: b.leave + 0.6, text: "and leaves before he arrives." },
  { at: b.throw - 1.9, text: "so he throws." },
];

export const titles = (getTime: () => number | undefined, b: Beats, held: () => boolean) => {
  const css = document.createElement("style");
  css.textContent = `
    #lines { position: fixed; left: 0; right: 0; bottom: 15vh; z-index: 15; text-align: center; pointer-events: none;
      font: italic 400 clamp(18px, 2.3vw, 34px)/1.2 "Bodoni Moda", Georgia, serif; color: #f6ead4; letter-spacing: 0.02em;
      text-shadow: 0 0 24px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9); }
    #lines span { display: inline-block; opacity: 0; filter: blur(8px); transform: translateY(8px);
      transition: opacity 0.9s ease, filter 0.9s ease, transform 0.9s ease; }
    #lines span.on { opacity: 1; filter: none; transform: none; }
    #lines span::after { content: attr(data-echo); position: absolute; left: 0; right: 0; transform: translate(0.35em, -0.25em);
      color: transparent; -webkit-text-stroke: 0.6px rgba(240,138,126,0.7); }
  `;
  document.head.append(css);
  const box = document.createElement("div");
  box.id = "lines";
  const span = document.createElement("span");
  span.style.position = "relative";
  box.append(span);
  document.body.append(box);
  const all = lines(b);
  let shown = "";
  const tick = () => {
    const t = getTime();
    let want = "";
    if (cut.on && t !== undefined && !held() && document.getElementById("cover")?.classList.contains("gone") !== false) {
      for (const l of all) {
        const d = around(t, l.at, b.T);
        if (d >= 0 && d < 2.6) want = l.text;
      }
    }
    if (want !== shown) {
      span.classList.remove("on");
      shown = want;
      setTimeout(() => {
        if (shown !== want) return;
        span.textContent = want;
        span.dataset.echo = want;
        if (want) requestAnimationFrame(() => span.classList.add("on"));
      }, want ? 450 : 0);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  addEventListener("keydown", (e) => {
    if (e.key === "c" || e.key === "C") cut.on = !cut.on;
  });
};
