<div align="center">

<a href="https://saitec.github.io/Raytrace/"><img src="docs/media/cover-intro.gif" alt="Red velvet curtains, one spotlight, and the word ECHO arriving with its own late echo" width="100%"></a>

# Echo

**He throws a ball through the glass. It hits him a moment ago.**

[**▶ Raise the curtain**](https://saitec.github.io/Raytrace/)

</div>

---

## Act one · the curtain

The lights are low when you walk in.

A red curtain fills the screen. One spotlight hangs on it, and dust floats in the beam. Then a word fades up: ECHO. A thin coral copy of it follows, half a second late, like it missed its cue.

Behind the curtain, someone is building the room. Every surface, every reflection, every glint of gold. The button says *lighting the room* while that happens. When the first picture is ready, it turns coral and starts to breathe.

You press it. A low boom. The velvet sweeps aside.

<p align="center"><img src="docs/media/curtain-up.gif" alt="The curtain parts and the marble room shows behind it" width="100%"></p>

## Act two · the room

It's a room of black marble with veins of gold. The walls are glass and mirrors, and the arches repeat forever.

A man stands in the middle with a glowing ball. He tosses it up and catches it. Down every mirror, a hundred of him do the same. But look closer. They're not in sync. Each one is a little behind the last.

<p align="center"><img src="docs/media/still-toss.jpg" alt="The man tosses the ball while every mirror replays it at its own delay" width="80%"></p>

He walks up to the glass and presses his palm on it. His reflection reaches back. It's late. The hands almost meet and never quite do.

<p align="center"><img src="docs/media/the-palm.gif" alt="Palm on the glass, the reflection's palm arriving late" width="80%"></p>

He takes his hand away. He walks off. The reflection still has its hand up, pressing on nothing.

<p align="center"><img src="docs/media/still-echo.jpg" alt="He walks away while his reflection still holds its palm to the glass" width="80%"></p>

## Act three · the throw

Then he does the thing you're not supposed to do with a mirror. He throws the ball through it.

The glass lets it pass. The ball flies into the other room and hits his reflection square in the back.

<p align="center"><img src="docs/media/the-throw.gif" alt="The ball goes through the glass and the loop wraps around" width="80%"></p>

The reflection stumbles. It bends down and picks up the ball. And now it's standing exactly where he stood at the start. The loop begins again, one room further.

<p align="center"><img src="docs/media/still-hit.jpg" alt="The reflection, hit in the back, bends for the ball" width="80%"></p>

It never ends. It's 34.5 seconds long, and it's seamless.

---

## The secret

The glass was never a mirror. It's a window. The room on the other side is this same room, just later.

```
     the past                    now                     the future
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│                  │    │                  │    │                  │
│  this room,      │ ◀─ │  this room       │ ─▶ │  this room,      │
│  one loop ago    │    │     you ● ──ball─┼──▶ │  one loop later  │
│                  │    │                  │    │                  │
└──────────────────┘    └──────────────────┘    └──────────────────┘
     glass behind                                    glass in front
```

Before the throw, the room flips into a mirror image of itself, 3.67 seconds back. So the man behind the glass moves like a reflection. A slow one. You believe it. Then the ball crosses over, and you see what he really was. Him, a whole loop later.

The side mirrors play the same trick on a smaller scale. Each one has its own delay. The first is 1.7 seconds behind, and the delay grows from there. Bounce light off one, and you see the room as it was back then.

```
             1.7 s      3.4 s      5.1 s
              ┌─┐        ┌─┐        ┌─┐
   eye ──ray──┤ ├──ray───┤ ├──ray───┤ ├──▶ …as deep as 12 bounces
              └─┘        └─┘        └─┘
            each mirror shows him at a different moment
```

That's why the mirrors never agree. Every one of them is telling the truth about a different second.

---

## How the room gets drawn

Nothing in this film was rendered ahead of time. Your browser draws every frame, live.

It does it the way light does, only in reverse. For each pixel, it fires a ray from your eye into the room. The ray hits marble, or gold, or glass. Glass sends it onward into the next room. A mirror sends it back in time. It keeps going, up to twelve bounces deep, until it finds a light.

That's ray tracing. It runs on WebGPU, written straight in WGSL. There's no game engine in between.

```
 phone video ─▶ pose capture ─▶ clean the motion ─▶ one perfect loop
                                                         │
 one photo ─▶ 3D body ─▶ skeleton, 65 bones ─────────────┤
                                                         ▼
           ┌────────── every frame, on your GPU ───────────┐
           │ pose him ×9 ─▶ rebuild the tree ─▶ trace ─▶ grade │
           └───────────────────────────────────────────────┘
```

**The man** began as a single photo, turned into a 3D body of about 31,000 triangles. He has 65 bones, 30 of them in his fingers alone. His performance was filmed on a phone. No mocap suit, no markers. Software read his pose from the video and turned it into motion.

**He lives in nine moments at once.** The eye sees him now. Each glass and mirror sees him at another time. So every frame, the GPU poses his body nine times, once for each moment.

**Finding him fast.** A ray can't test 31,000 triangles one by one. So his body is wrapped in a tree of about 21,000 boxes. A ray checks the big box first, then smaller ones, and only touches triangles at the end. The tree is reshaped every frame to follow him.

**Further away, cheaper copies.** Past the first glass he's drawn as 22 stiff pieces. Deep in the tunnel he becomes simple capsules. You can't tell from here, and the frame stays fast.

**The light.** The ball is a real light. It glows on his skin and bounces off the floor. When his palm leaves the glass, a print stays behind and fades like breath on a window.

**The finish.** The frame is traced a little smaller than your screen, smoothed and sharpened back up. Then it gets a film grade, a soft bloom, grain and a vignette. On an M1 Max a frame takes about 12 milliseconds.

---

## Behind the scenes

The curtain is plain HTML and CSS. It paints before any code loads, so you never see a blank screen.

```
┌───────────────────────── letterbox · slates ─────────────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ velvet valance, gold trim ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ║║║║║║║║║║║║║║║        ╲  spotlight  ╱        ║║║║║║║║║║║║║║║║║║║║ │
│ ║║║ left curtain        5aitec presents         right curtain  ║║║ │
│ ║║║║║║║║║║║║║║║         E C H O  ← its echo     ║║║║║║║║║║║║║║║║║║ │
│ ║║║║║║║║║║║║║║║       [ raise the curtain ]     ║║║║║║║║║║║║║║║║║║ │
│ ┴┴┴┴ gold fringe ┴┴┴┴     pool of light     ┴┴┴┴ gold fringe ┴┴┴┴ │
└──────────────────────────── letterbox ───────────────────────────────┘
                 film grain · vignette · dust in the beam
```

The curtain waits for the room. When the first traced frame is done, the scene sends an `echo-ready` signal and the button wakes up.

The sound is made on the spot with Web Audio. A falling boom, a sweep of noise for the velvet, and a soft chord as the room appears. There's no audio file anywhere.

If your browser can't do WebGPU, the button tells you so and points you to one that can.

### Ways in

| Link | What you get |
|---|---|
| [`/Raytrace/`](https://saitec.github.io/Raytrace/) | The full show, curtain first |
| [`/Raytrace/?skip`](https://saitec.github.io/Raytrace/?skip) | Straight into the room, no sound |
| [`/Raytrace/?debug`](https://saitec.github.io/Raytrace/?debug) | Every dial, plus a frame counter |
| [`/Raytrace/notes.html`](https://saitec.github.io/Raytrace/notes.html) | The full making-of, with pictures |
| [`/Raytrace/rig.html`](https://saitec.github.io/Raytrace/rig.html) | His skeleton. Click him to see the weights |
| [`/Raytrace/story.html`](https://saitec.github.io/Raytrace/story.html) | The same story, told with capsules |
| [`/Raytrace/mirrors.html`](https://saitec.github.io/Raytrace/mirrors.html) | The ball passed down a hall of late mirrors |
| [`/Raytrace/dust.html`](https://saitec.github.io/Raytrace/dust.html) | Where it began: a light echo in dust |

Press <kbd>Enter</kbd> or <kbd>Space</kbd> to raise the curtain. Drag to look around once you're in.

<p align="center"><img src="docs/media/still-debug.jpg" alt="The room with the debug dials and frame counter showing" width="70%"></p>

### Play with the light

Open the browser console in the room:

```js
const m = window.__echo;
m.state.hold = 27.4;      // freeze time at the palm press
m.look.detail = 3;        // trace three million pixels
m.look.samples = 2;       // two rays per pixel
m.changed("detail"); m.changed("samples");
m.state.hold = null;      // let time run again
```

More detail makes beautiful stills, and it costs you frames. The defaults hold 60 fps on a laptop.

---

## Run it yourself

You'll need Node 22 and a browser with WebGPU.

```sh
git clone https://github.com/saitec/Raytrace.git
cd Raytrace/22-echo
npm ci
npm run dev        # http://localhost:5173
npm run build      # the static site, in 22-echo/dist
```

Every push to `main` builds `22-echo` and ships it to GitHub Pages on its own.

```
push to main ─▶ install ─▶ build ─▶ upload dist ─▶ live
```

It runs in Chrome and Edge 113+, and in Safari 26 on Mac and iPhone. Recent Android phones work too, just slower. Firefox only works where WebGPU is switched on.

### Where things live

```
Raytrace/
├── .github/workflows/deploy.yml   build and ship to Pages
├── docs/media/                    every GIF and still on this page
└── 22-echo/                       the show
    ├── index.html                 the page and the curtain
    ├── notes.html                 the making-of
    ├── akella3.glb                the man (0.7 MB)
    ├── motion/                    the filmed take and its timings
    ├── src/cover/                 the curtain, its light and its sound
    ├── src/person/                the tracer: person.wgsl, skin.wgsl, act.ts
    ├── src/story/ · src/mirrors/  earlier takes
    ├── src/rig/                   the skeleton viewer
    └── tools/                     film, stills, profiling, motion checks
```

### How these pictures were made

There's no screen recording on this page. Every frame was posed.

The room was frozen at exact moments with `__echo.state.hold`, traced at high detail in a real browser, and captured. The curtain was paused frame by frame with `__cover.seek(ms)` in headless Chrome. Then ffmpeg turned the frames into GIFs. The grain is left out of the GIFs to keep them light. You'll see it live.

---

<sub>Built on <a href="https://github.com/akella/codevember-2026/tree/main/22-echo">Echo</a> by <a href="https://github.com/akella">Yuri Artiukh</a>, from Codevember 2026. The scene, the man and the tracer are his work. The curtain and this telling are by <a href="https://5aitec.com">5aitec</a>.</sub>
