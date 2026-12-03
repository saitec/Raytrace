<div align="center">

<a href="https://saitec.github.io/Raytrace/"><img src="docs/media/cover-intro.gif" alt="The Echo cover: red velvet curtains, a spotlight, and the word ECHO arriving with its own late echo" width="100%"></a>

# Echo

**A man throws a ball through the glass, and it hits him a moment ago.**

Every pixel is ray traced live in your browser. Nothing is pre-rendered.

[**▶ Watch it live**](https://saitec.github.io/Raytrace/) · [How it works (Yuri's notes)](https://saitec.github.io/Raytrace/notes.html) · [Original repo](https://github.com/akella/codevember-2026/tree/main/22-echo)

<sub>Original work by <a href="https://github.com/akella">Yuri Artiukh</a> for Codevember 2026, day 22. Presented by <a href="https://5aitec.com">5aitec</a>, with a new theatre cover.</sub>

</div>

---

## The show

You land on a closed red curtain. One spotlight. The title fades in, and a coral outline of it follows a beat late. That echo is the whole idea of the piece, played out in type.

Behind the curtain the room is already being traced. Once the first frame lands, the button wakes up. Press it and the curtain goes up, with a low boom and a velvet sweep made in code.

<p align="center"><img src="docs/media/curtain-up.gif" alt="The curtain parts and the ray traced marble room shows behind it" width="100%"></p>

The room is black marble with gold veins, walled in glass and mirrors. A man tosses a glowing ball and catches it. He presses his palm on the glass. His reflection presses back, a little late.

<p align="center"><img src="docs/media/the-palm.gif" alt="The man presses his palm to the glass while his delayed reflection reaches back" width="80%"></p>

Then he throws the ball through the glass. It hits his reflection in the back. The reflection stumbles, picks it up, and the loop carries on one room further. Forever.

<p align="center"><img src="docs/media/the-throw.gif" alt="The ball goes through the glass and the loop wraps around" width="80%"></p>

### Stills from the loop

| | |
|:-:|:-:|
| <img src="docs/media/still-echo.jpg" alt="The man and his late reflection"> | <img src="docs/media/still-palm.jpg" alt="Palm meets palm on the glass"> |
| **31.2 s** · he walks off, his reflection still has its hand up | **27.4 s** · palm on the glass, the other palm arriving |
| <img src="docs/media/still-toss.jpg" alt="Tossing the ball in front of the mirrors"> | <img src="docs/media/still-throw.jpg" alt="The ball crossing into the next room"> |
| **18.0 s** · the toss, repeated down every mirror at its own delay | **33.8 s** · the ball on its way through the glass |
| <img src="docs/media/still-hit.jpg" alt="The reflection, hit, bending down for the ball"> | <img src="docs/media/cover.jpg" alt="The 5aitec cover"> |
| **0.8 s** · hit in the back, bending for the ball | **the cover** · before the curtain goes up |

---

## The trick, in one picture

The glass is not a mirror. It is a window into the same room, shifted in time.

```
      the past                   now                     the future
 ┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
 │                  │    │                  │    │                  │
 │   room  t − T    │ ◀─ │   room  t        │ ─▶ │   room  t + T    │
 │                  │    │     you ● ──ball──┼──▶ │  ● him, a loop   │
 │                  │    │                  │    │     later        │
 └──────────────────┘    └──────────────────┘    └──────────────────┘
         glass behind            T = 34.5 s            glass in front
```

Before the throw, each room is the mirror image of itself 3.67 s earlier. So the man you see through the glass reads as a reflection, just slow. The moment the ball crosses, the illusion flips. The "reflection" was always him, a loop away.

The six side mirrors carry their own delays, stepping from 1.7 s up to about 6 s. A ray that bounces off one comes back into the room at that earlier moment, and the man gets posed again for it.

```
             1.7 s      3.4 s      5.1 s
              ┌─┐        ┌─┐        ┌─┐
   eye ──ray──┤ ├──ray───┤ ├──ray───┤ ├──▶ …up to 12 bounces
              └─┘        └─┘        └─┘
           (each hit re-poses the man at that delay)
```

---

## How it's built

Yuri's [notes page](https://saitec.github.io/Raytrace/notes.html) covers it at length, with the filmed take side by side with the render. The short version:

**The person.** A Meshy model made from one photo, about 31k triangles. Rigged from scratch with 65 bones, 52 of them moving him: 22 for the body and 30 for the fingers. He was acted from plain phone video with GVHMR. No mocap suit.

**The tracer.** Raw WebGPU and WGSL, no rasterizer. Each pixel is a Whitted-style ray chain through glass, mirrors, gold, marble and floor. Shadow rays go to the lights. It allows up to 12 glass or mirror bounces.

**The body in the tracer.** Skinning runs on the GPU in a compute pass, once for the eye and once for each glass and mirror. Every view shows him at a different time, so that's nine skins a frame. A BVH of about 21k boxes is built once and refitted after skinning.

**Cheaper copies further in.** Past one glass deep he's skinned as 22 rigid pieces. Past eight he's drawn as capsules. Shadows and AO come from 17 capsules along the bones.

**Light.** The ball is a round light (Karis's sphere-light fit), with a bounce off the floor. Palm prints on the glass glow like mist and fade over about five seconds. The marble veins are baked at load time.

**Picture.** Traced at 0.85 of screen size, then FXAA and a sharp cubic upscale. ACES tone mapping, bloom, grain and vignette. Around 12–13 ms a frame on an M1 Max.

```
 phone video ─▶ GVHMR ─▶ retarget + clean ─▶ baked loop (34.5 s)
                                                    │
 photo ─▶ Meshy mesh ─▶ rig (65 bones) ─────────────┤
                                                    ▼
             ┌──────── every frame, on the GPU ─────────┐
             │ skin ×9 ─▶ refit BVH ─▶ trace ─▶ post fx │
             └──────────────────────────────────────────┘
```

---

## What 5aitec added

The scene is Yuri's, untouched. The changes sit around it.

### A theatre for a cover

`22-echo/src/cover/` holds a full-screen cover in plain HTML and CSS, so it paints before any script loads.

```
┌───────────────────────── letterbox bar · slates ─────────────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ velvet valance, gold trim ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ║║║║║║║║║║║║║║║║         ╲  spotlight  ╱         ║║║║║║║║║║║║║║║║║║║║║║ │
│ ║║║ left curtain         5aitec presents           right curtain   ║║║ │
│ ║║║║║║║║║║║║║║║║          E C H O  ← ghost       ║║║║║║║║║║║║║║║║║║║║ │
│ ║║║║║║║║║║║║║║║║          logline · loop         ║║║║║║║║║║║║║║║║║║║║ │
│ ║║║║║║║║║║║║║║║║       [ raise the curtain ]     ║║║║║║║║║║║║║║║║║║║║ │
│ ┴┴┴┴┴ gold fringe ┴┴┴┴┴    pool of light    ┴┴┴┴┴ gold fringe ┴┴┴┴┴┴┴ │
└───────────────────────── letterbox bar · credits ────────────────────────┘
                  + film grain · vignette · dust in the beam
```

- **Velvet curtains** with fold shading, a scalloped valance and a gold fringe. They sway a little while you wait.
- **A spotlight** that flickers like an old lamp, with dust drifting through it on a canvas.
- **The title** in Bodoni Moda. A coral outline copy lands about half a second late and keeps drifting. A soft reflection sits under it on the stage.
- **Letterbox bars** with film slates: reel number, renderer, credits.
- **A live button.** It shimmers while the shaders compile ("lighting the room"). When the tracer fires `echo-ready` on its first frame, it turns coral and starts to pulse.
- **The curtain going up.** The velvet gathers to each side like it's pulled on a rope. The valance flies out, the bars retract, the grain fades. A quiet `5aitec · echo` mark comes up top left once the room shows.
- **Sound, made in code.** Web Audio plays a falling sine boom, a band-passed noise sweep for the velvet, and a soft triangle chord as the room comes in. No audio files.
- **No WebGPU?** The button says so and points to Chrome, Edge or Safari 26.

The cover respects `prefers-reduced-motion`. It also works on phones: the bars get thinner and the slates hide.

### The control panel is gone

The lil-gui panel and the FPS counter were for working on the piece. Now they only show with `?debug`.

<p align="center"><img src="docs/media/still-debug.jpg" alt="The scene with the debug panel and FPS counter visible" width="70%"></p>

### URL switches

| URL | What you get |
|---|---|
| [`/Raytrace/`](https://saitec.github.io/Raytrace/) | The cover, then the show |
| [`/Raytrace/?skip`](https://saitec.github.io/Raytrace/?skip) | Curtain goes up silently as soon as the room is ready |
| [`/Raytrace/?debug`](https://saitec.github.io/Raytrace/?debug) | Yuri's full control panel and frame counter |
| [`/Raytrace/notes.html`](https://saitec.github.io/Raytrace/notes.html) | How it works, with pictures |
| [`/Raytrace/rig.html`](https://saitec.github.io/Raytrace/rig.html) | The rig viewer. Click him to see the weights |
| [`/Raytrace/story.html`](https://saitec.github.io/Raytrace/story.html) | The same story told by capsules |
| [`/Raytrace/mirrors.html`](https://saitec.github.io/Raytrace/mirrors.html) | The ball relayed through delayed mirrors |
| [`/Raytrace/dust.html`](https://saitec.github.io/Raytrace/dust.html) | The first idea: a light echo in dust |

Keyboard: <kbd>Enter</kbd> or <kbd>Space</kbd> raises the curtain. Drag to orbit once you're in.

---

## Run it yourself

You need Node 22 and a browser with WebGPU.

```sh
git clone https://github.com/saitec/Raytrace.git
cd Raytrace/22-echo
npm ci
npm run dev        # http://localhost:5173
npm run build      # static site in 22-echo/dist
npx vite preview   # serve the build
```

### Deploy

Every push to `main` runs `.github/workflows/deploy.yml`. It installs and builds `22-echo` only, then publishes `22-echo/dist` to GitHub Pages. You can also run it by hand from the Actions tab.

```
push to main ─▶ npm ci (22-echo) ─▶ vite build ─▶ upload dist ─▶ Pages
```

### Browser support

| Browser | Works? |
|---|---|
| Chrome / Edge 113+ (desktop) | ✅ |
| Safari 26 (macOS, iOS) | ✅ |
| Chrome on Android with WebGPU | ✅ on recent GPUs, slower |
| Firefox | ⚠️ only where WebGPU is turned on |

It needs one more storage buffer per shader stage than a default device gives. Most current GPUs have it.

---

## Where things live

```
Raytrace/
├── .github/workflows/deploy.yml   builds 22-echo and ships it to Pages
├── docs/media/                    every GIF and still in this README
├── 22-echo/                       ← the piece
│   ├── index.html                 the page and the cover's markup
│   ├── notes.html                 how it works, by Yuri
│   ├── akella3.glb                the character, packed with meshopt (0.7 MB)
│   ├── motion/                    the acted take and its event timings
│   ├── src/
│   │   ├── cover/                 5aitec's theatre cover (css + ts)
│   │   ├── person/                the tracer: person.wgsl, skin.wgsl, act.ts…
│   │   ├── story/ mirrors/        the earlier takes
│   │   └── rig/                   the rig viewer
│   ├── tools/                     film, stills, profiling, acting checks
│   └── public/                    cover.jpg, notes media, rig clips
└── 01-fold … 24-nest              the rest of Codevember, left as forked
```

---

## Tuning the picture

Open `?debug` and use the **picture** folder, or set values from the console:

```js
const m = window.__echo;
m.look.detail = 3;    // millions of pixels traced (default 0.85)
m.look.samples = 2;   // samples per pixel (default 1)
m.changed("detail"); m.changed("samples");
m.state.hold = 27.4;  // freeze the loop at a moment, in seconds
m.state.hold = null;  // let it run again
```

Higher detail looks great in stills and costs frames live. The defaults are tuned for 60 fps on a laptop.

---

## How this README was made

No screen recorder. Every frame was set by hand.

**Scene frames** came from the live site in a real browser. The loop was frozen with `window.__echo.state.hold = t`, rendered twice, then captured. Stills use `detail 3` and `samples 2`. GIFs step 0.1 s at a time.

**Cover frames** came from headless Chrome. `window.__cover.seek(ms)` pauses every animation on the cover at an exact moment, so each frame is repeatable. The curtain-up GIF puts a traced still behind the cover, since headless Chrome has no WebGPU. Film grain is left out of the GIFs to keep them light. It's still on the live page.

All of it was encoded with ffmpeg (`palettegen` / `paletteuse`).

```js
window.__cover.seek(2500);  // the cover, frozen 2.5 s in
window.__cover.play();      // let it run again
window.__cover.wake();      // force the ready state
window.__cover.raise(true); // curtain up, no sound
```

---

## Credits

- **Echo**: concept, character, acting, rig, tracer and notes by [Yuri Artiukh (akella)](https://github.com/akella), from [Codevember 2026](https://akella.github.io/codevember-2026/). All credit for the piece is his.
- **Cover and presentation**: [5aitec](https://5aitec.com).
- **Built on**: three.js (loading only), WebGPU and WGSL, Meshy, GVHMR, SMPL, FXAA by Timothy Lottes, ACES fit by Krzysztof Narkowicz, Karis's sphere-light fit, and Whitted (1980).

This is a GitHub fork of [akella/codevember-2026](https://github.com/akella/codevember-2026). The upstream repo has no license file, so the original work stays Yuri's. If you want to reuse the piece itself, ask him.
