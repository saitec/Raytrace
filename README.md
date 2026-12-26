<div align="center">

<a href="https://saitec.github.io/Raytrace/"><img src="docs/media/cover-intro.gif" alt="Red velvet curtains, one spotlight, and the word ECHO arriving with its own late echo" width="100%"></a>

# Echo

**He throws a ball through the glass. It hits him a moment ago.**

**Hosted version:** https://saitec.github.io/Raytrace/

[**▶ Raise the curtain**](https://saitec.github.io/Raytrace/)

</div>

---

## The curtain

The lights are low when you walk in.

A red curtain fills the screen. One spotlight hangs on it, and dust drifts through the beam. A word fades up: ECHO. A thin coral copy of it follows, a beat behind, like it missed its cue.

Behind the curtain, someone is building a room. Every surface, every reflection, every glint of gold. The button reads *lighting the room* while that happens. Once the room is ready, it turns coral and starts to breathe.

You press it. A low boom rolls out. The velvet sweeps aside.

<p align="center"><img src="docs/media/curtain-up.gif" alt="The curtain parts and the marble room shows behind it" width="100%"></p>

## The room

It's a room of black marble, veined with gold. The walls are glass and mirrors, and the arches fold into each other forever.

A man stands in the middle, holding a ball of light. He tosses it up and catches it. Down every mirror, a hundred of him do the same. Look closer, though. They're not together. Each one is a little behind the last.

<p align="center"><img src="docs/media/still-toss.jpg" alt="He tosses the ball while every mirror replays it late" width="80%"></p>

He walks to the glass and lays his palm on it. His reflection reaches back, but it's late. The hands almost meet and never quite do.

<p align="center"><img src="docs/media/the-palm.gif" alt="Palm on the glass, the reflection's palm arriving late" width="80%"></p>

Then he takes his hand away and walks off. The reflection is still standing there, palm up, pressing on nothing.

<p align="center"><img src="docs/media/still-echo.jpg" alt="He walks away while his reflection still holds its palm to the glass" width="80%"></p>

## The throw

So he does the one thing you never do with a mirror. He throws the ball straight through it.

Time drags as it goes. The frame narrows, and a coral flare tears sideways off the ball. The glass lets it through. On the far side it hits his reflection square in the back, and the whole room flashes white.

<p align="center"><img src="docs/media/the-throw.gif" alt="In slow motion, the ball crosses the glass with a coral flare and lands in a white flash" width="100%"></p>

The reflection staggers. It bends down and picks up the ball. Now it's standing right where he stood when this began.

And so it begins again, one room further in. It never stops, and you can't find the seam.

<p align="center"><img src="docs/media/still-hit.jpg" alt="The reflection, hit in the back, bends for the ball" width="80%"></p>

---

## The secret

The glass was never a mirror. It's a window into the same room, a little later on.

```
      before                     now                       after
┌──────────────────┐    ┌──────────────────┐    ┌──────────────────┐
│                  │    │                  │    │                  │
│  this room,      │ ◀─ │  this room       │ ─▶ │  this room,      │
│  one loop ago    │    │     you ● ──ball─┼──▶ │  one loop later  │
│                  │    │                  │    │                  │
└──────────────────┘    └──────────────────┘    └──────────────────┘
     glass behind                                    glass in front
```

Until the throw, the room behind the glass is flipped and running slightly behind. So the man in there moves like a reflection. A lazy one. You buy it completely. Then the ball crosses, and you see what he really was all along: himself, one whole loop later.

The side mirrors play the same trick, each with its own lag. Bounce light off one and you see the room as it was a moment ago. Bounce off the next and you go back further still.

```
              ┌─┐        ┌─┐        ┌─┐
   eye ──ray──┤ ├──ray───┤ ├──ray───┤ ├──▶ …deeper, and further back
              └─┘        └─┘        └─┘
             late      later     latest
```

That's why the mirrors never agree. Every one of them is telling the truth, just about a different moment.

---

## How the room gets drawn

Nothing in it was rendered ahead of time. Your browser paints every frame, live.

It does it the way light works, just backwards. For each pixel, it fires a ray out of your eye. The ray strikes marble, or gold, or glass. Glass sends it on into the next room. A mirror sends it back in time. It keeps bouncing, a dozen times deep, until it finds a light.

That's ray tracing. It runs on WebGPU, written straight in WGSL, with no game engine underneath.

```
 phone video ─▶ read his pose ─▶ clean the motion ─▶ one seamless loop
                                                          │
 one photo ─▶ a 3D body ─▶ a skeleton ────────────────────┤
                                                          ▼
          ┌──────────── every frame, on your GPU ─────────────┐
          │ pose him in every moment ─▶ refit ─▶ trace ─▶ grade │
          └───────────────────────────────────────────────────┘
```

**The man** started life as a single photo, turned into a full 3D body. He has a hand-built skeleton, down to every finger joint. His performance was shot on a phone. No mocap suit, no dots. Software read his pose straight from the video.

**He lives in many moments at once.** Your eye sees him now. Each glass and mirror sees him at some other time. So every frame, the GPU poses his body again for each of those moments.

**Finding him fast.** A ray can't check every triangle of his body. So he's wrapped in a tree of nested boxes. A ray checks the big box first, then the smaller ones inside, and touches real triangles only at the end. The tree reshapes itself every frame to follow him.

**Cheaper copies further in.** Past the first glass he becomes a set of stiff pieces. Deep in the tunnel he turns into simple capsules. From where you stand you can't tell, and the frame stays fast.

**The light.** The ball is a real light. It warms his skin and bounces off the floor. When his palm leaves the glass, a print stays behind and fades like breath on a window.

---

## The director's cut

On top of the room sits a cinema layer. It reshapes the film without touching the story.

**Time bends.** The clock slows into the moments that matter. The mirrors' late toss. Palm meeting palm. The ball crossing the glass, and the hit. Then it eases back to speed, and the loop still closes perfectly.

**The frame breathes.** Black bars close in whenever time slows, so the shot turns wider and tighter right when it counts.

**The lens has a character.** Anything bright throws a long, smooth coral anamorphic flare. Colours fringe at the edges of the frame. The grade pushes shadows cool and highlights warm, like print film.

**The hit lands.** A white flash and a sharp camera shake, with a burst of fringing that settles as the reflection staggers.

<p align="center">
<img src="docs/media/still-flare.jpg" alt="The coral anamorphic flare off the ball as it nears the glass" width="49%">
<img src="docs/media/still-flash.jpg" alt="The white flash as the ball hits" width="49%">
</p>

**Words in the dark.** Between the beats, short lines rise up in Bodoni italic, clean and quiet:

> *late again.*
> *he plays catch with the light.*
> *every mirror remembers a different second.*
> *he reaches for himself.*
> *and leaves before he arrives.*
> *so he throws.*

Press <kbd>C</kbd> any time to cut back to the raw render. Press it again to bring the cinema back.

---

## The curtain, up close

The curtain is plain HTML and CSS. It paints before any code loads, so you never stare at a blank screen.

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

The curtain waits on the room. When the first traced frame is done, the scene sends an `echo-ready` signal and the button wakes up.

The sound is made on the spot with Web Audio. A falling boom, a sweep of noise for the velvet, and a soft chord as the room appears. There isn't a single audio file in the repo.

If your browser can't run WebGPU, the button says so and points you to one that can.

---

## Ways in

| Link | What you get |
|---|---|
| [`/Raytrace/`](https://saitec.github.io/Raytrace/) | The full show, curtain first |
| [`/Raytrace/?skip`](https://saitec.github.io/Raytrace/?skip) | Straight into the room, no sound |
| [`/Raytrace/?clean`](https://saitec.github.io/Raytrace/?clean) | The raw render, no director's cut |
| [`/Raytrace/?debug`](https://saitec.github.io/Raytrace/?debug) | Every dial, plus a frame counter |
| [`/Raytrace/notes.html`](https://saitec.github.io/Raytrace/notes.html) | The full making-of, with pictures |
| [`/Raytrace/rig.html`](https://saitec.github.io/Raytrace/rig.html) | His skeleton. Click him to see the weights |
| [`/Raytrace/story.html`](https://saitec.github.io/Raytrace/story.html) | The same story, told with capsules |
| [`/Raytrace/mirrors.html`](https://saitec.github.io/Raytrace/mirrors.html) | The ball passed down a hall of late mirrors |
| [`/Raytrace/dust.html`](https://saitec.github.io/Raytrace/dust.html) | Where it began: a light echo in dust |

<kbd>Enter</kbd> or <kbd>Space</kbd> raises the curtain. <kbd>C</kbd> toggles the director's cut. Drag to look around.

<p align="center"><img src="docs/media/still-debug.jpg" alt="The room with the debug dials and frame counter showing" width="70%"></p>

### Play with it

Open the console once you're in the room:

```js
const m = window.__echo;
m.state.hold = m.story().times.press;  // freeze on the palm
m.look.detail = 3;        // trace more pixels
m.look.samples = 2;       // more rays per pixel
m.changed("detail"); m.changed("samples");
m.state.hold = null;      // let time run again

__cut.streak = 0.6;       // longer coral flares
__cut.flash = 0.5;        // a harder hit
__cut.on = false;         // the raw render
```

---

## Run it yourself

You'll need Node 22 and a browser with WebGPU.

```sh
git clone https://github.com/saitec/Raytrace.git
cd Raytrace
npm ci
npm run dev        # http://localhost:5173
npm run build      # the static site, in dist
```

Every push to `main` builds the site and ships it to GitHub Pages on its own.

```
push to main ─▶ install ─▶ build ─▶ upload dist ─▶ live
```

It plays in Chrome and Edge on desktop, and in Safari 26 on Mac and iPhone. Recent Android phones manage too, a little slower. Firefox needs WebGPU switched on.

### Where things live

```
Raytrace/
├── index.html                 the page and the curtain
├── notes.html                 the making-of
├── akella3.glb                the man
├── motion/                    the filmed take and its beats
├── src/
│   ├── cover/                 the curtain, its light and its sound
│   ├── person/
│   │   ├── director.ts        time ramps, flash, shake, bars, the lines
│   │   ├── cinema.wgsl        flares, fringe, grade, the final frame
│   │   ├── person.wgsl        the ray tracer
│   │   ├── skin.wgsl          posing him on the GPU
│   │   └── act.ts             fitting the performance to the room
│   ├── story/ · mirrors/      earlier takes
│   └── rig/                   the skeleton viewer
├── tools/                     film, stills, profiling, motion checks
├── public/                    share image, making-of media
└── docs/media/                everything on this page
```

### How these pictures were made

There's no screen recording here. Every frame was posed.

The room was frozen at chosen moments, traced at high detail on a real GPU, and captured. The slow-motion throw follows the director's own time curve, frame by frame. The curtain was paused at exact instants in headless Chrome. Then ffmpeg stitched the frames into GIFs. The film grain is left out of the GIFs to keep them light. You'll see it live.

---

<sub>Built on <a href="https://github.com/akella/codevember-2026/tree/main/22-echo">Echo</a> by <a href="https://github.com/akella">Yuri Artiukh</a>. The room, the man and the tracer are his. The curtain, the director's cut and this telling are by <a href="https://5aitec.com">5aitec</a>.</sub>

**Guides:** [How to change something](CONTRIBUTING.md) · [notes for agents](AGENTS.md) · [whose work we use](THIRD-PARTY.md)
