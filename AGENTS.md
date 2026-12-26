# For agents

Echo: a looping film, ray traced live in WebGPU. TypeScript, WGSL and Vite.

```sh
npm ci
npm run dev        # http://localhost:5173
npm run build      # checks the types, then writes dist
```

## Where things are

- `src/cover/`: the curtain and its sound.
- `src/person/`: the show. `director.ts` is timing, `person.wgsl` is the tracer, `cinema.wgsl` is the grade, `act.ts` fits the performance to the room.
- `src/story/`, `src/mirrors/`: earlier takes, still online. `src/rig/`: the skeleton viewer.
- `tools/`: stills, film, profiling and motion checks.
- `notes.html`: how it all works. Read it before changing the loop.

## Rules

1. The loop must close. The end meets the start, one room along. If you change a time in the story, check the seam.
2. The button wakes on the `echo-ready` signal. Don't let it wake earlier.
3. No WebGPU means a plain sentence, never a blank page.
4. Sound is made in code. No audio files.
5. New page? It needs to be an input in `vite.config.ts`, and its links must be relative.

## Done means

`npm run build` passes, and you watched the whole loop on a real graphics card, at `/` and at `/?clean`. A headless browser can't judge this one. A push to `main` builds and publishes. That workflow checks the types and nothing else.
