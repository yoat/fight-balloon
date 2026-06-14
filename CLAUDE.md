# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

`fight-balloon` is a tiny, dependency-free browser easter egg: type `na` 16× to arm it,
then every keypress flashes a colour, stamps a comic onomatopoeia, and plays a
POW sound. Published to npm as a self-contained library (the mp3 is base64-inlined,
so there are no runtime assets or dependencies).

## Commands

```bash
npm run build       # bundle src/ → dist/ (ESM, CJS, IIFE, minified) + copy d.ts
npm run gen:audio   # regenerate src/audio.js from batman-pow-audio-extractor.mp3
```

- **There is no committed test suite.** Behaviour is verified ad-hoc in real
  headless Chrome via `puppeteer-core` pointed at the system Chrome binary —
  install it only when needed (`npm install -D puppeteer-core`) and remove it
  after so the sole devDependency stays `esbuild`. Launch headless with
  `--autoplay-policy=no-user-gesture-required --mute-audio` so the audio
  lifecycle (`timeupdate` fade, `ended` snap) actually runs; dispatch keys with
  `page.keyboard.press` (CDP key events are trusted, so they count as gestures).
- To try it by hand, open `demo/index.html` in a browser.
- `npm pack --dry-run` previews the published tarball (should contain only
  `dist/` + `src/`, gated by the `files` field in package.json).

## Architecture

**Single hand-written source, prebuilt dist.** `src/fight-balloon.js` is the only place
logic lives — vanilla ESM, no framework, no TypeScript. esbuild ([build.js](build.js))
just inlines the audio and emits the output formats. **Consumers never build**;
the published package ships `dist/`. Don't add logic to `dist/` or to `build.js`.

**The three entry points and why they differ:**
- `src/fight-balloon.js` — the library. Exports `init/destroy/isActive/getConfig/version/defaults`.
  Used for the ESM (`dist/fight-balloon.mjs`) and CJS (`dist/fight-balloon.cjs`) builds. Does
  **not** auto-init.
- `src/auto.js` — the browser `<script>` entry. Re-exports everything and calls
  `_autoInit()`, which reads `data-fight-balloon*` attributes off `document.currentScript`.
  Used for the IIFE builds (`dist/fight-balloon.global.js`, `dist/fight-balloon.min.js`,
  `globalName: fightBalloon`). This split is how only the `<script>` build self-activates.
- `src/audio.js` — **auto-generated** base64 data URI of the mp3. Never edit by
  hand; run `npm run gen:audio`. The `exports`/`main`/`module`/`unpkg` map in
  package.json routes each consumer to the right dist file.

**One live instance.** Module-level `current` holds at most one instance; `init()`
is idempotent (returns the existing handle). All runtime state and DOM live inside
the `createInstance` closure — there are no globals beyond `current`.

**State machine** (inside `createInstance`): three flags — `armed` sequence
detection via a rolling `armProgress` buffer compared against `trigger × triggerCount`;
`active` (armed → keypresses fire hits); `playing` (a hit/goodbye is on screen,
which blocks new hits). `triggerCount: 0` is a special case meaning "always
active" — `init` activates immediately (without firing a POW, since page load has
no key gesture) and Escape re-arms instead of disarming.

**Hit lifecycle is driven by the audio element, not fixed timers.** One reused
`HTMLAudioElement` with `preservesPitch=false` (random `playbackRate` per hit for
variety). The `timeupdate` handler starts the background fade past `fadeStart`;
the `ended` event snaps the word away; a guard `setTimeout` is a fallback in case
`ended` never fires. `fadeTimer`/`endTimer` are shared and cleared by `clearTimers()`
— note the subtlety in `goodbyeExit()`: the silent farewell hit deliberately does
**not** schedule its own end timer (the caller owns the lifecycle) so the disarm
timeout isn't cancelled by the hit's own `endHit()`.

**Config is resolved once and exposed read-only.** `normalize()` merges options
over `DEFAULTS` and clamps them. `getConfig()` (on the handle and module-level)
and the `defaults` export return **frozen, deep-cloned snapshots** via `snapshot()`.
This is intentionally one-way: there are no live setters. To change options,
`destroy()` then `init()` again — keep it that way rather than adding mutation APIs.

## Conventions

- Keep it dependency-free and small; the bundle budget matters (most of the
  ~15 KB gzipped is the embedded audio, so watch added code size).
- Library code must be SSR-safe: guard browser access with `isBrowser()` and
  never touch the DOM at import time (only inside `init()`).
- Public API changes must be reflected in `src/fight-balloon.d.ts` (copied to dist by
  the build) and in README.md.
