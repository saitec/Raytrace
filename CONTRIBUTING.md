# Changing something

You'll need Node 22 and a browser with WebGPU. Chrome and Edge on a laptop are the easy choice.

```sh
npm ci
```

```sh
npm run dev
```

## Common jobs

| I want to | Go to |
|---|---|
| Change words on the curtain | `index.html` and `src/cover/` |
| Change the making-of | `notes.html`. You can edit it on GitHub in the browser |
| Change when time slows down | `src/person/director.ts` |
| Change colour, flares or grain | `src/person/cinema.wgsl` |
| Try things without changing code | Open `/?debug` for every dial |

## Before you push

```sh
npm run build
```

Then watch one whole loop. Look hard at the last few seconds and the first few: that's where it breaks.

A push to `main` goes live by itself. The Actions tab shows it happening.

## If a bad version goes live

`git revert <commit>` and push. The old version comes back the same way the bad one arrived.

## You see this, do that

| You see | Do |
|---|---|
| "Lighting the room" that never ends | Look in the console for a shader error |
| It crawls | Lower `detail` in `/?debug`, and close other tabs |
| Nothing in Firefox | WebGPU has to be switched on there |
