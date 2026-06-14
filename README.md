<div align="center">

# 🦇 Fight Balloon

**A tiny, dependency-free 1960s-Batman-style keypress easter egg for any website.**

Type `na` sixteen times in a row — *na na na na … Batman!* — then mash the
keyboard. Every keypress flashes a bright colour across the screen, stamps a big
comic-book onomatopoeia on it (**KAPOW!**, **ZOWIE!**, **THWOMP!**), and plays
the POW sound. Press <kbd>Esc</kbd> for a quick **GOODBYE!**

[![npm version](https://img.shields.io/npm/v/fight-balloon.svg)](https://www.npmjs.com/package/fight-balloon)
[![minzipped size](https://img.shields.io/bundlephobia/minzip/fight-balloon)](https://bundlephobia.com/package/fight-balloon)
[![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](https://www.npmjs.com/package/fight-balloon)
[![license](https://img.shields.io/npm/l/fight-balloon.svg)](./LICENSE)

</div>

## Features

- 🪶 **Zero dependencies** — plain vanilla JS, no framework.
- 📦 **Self-contained** — the sound effect is embedded, so there are no runtime
  assets to host. One file, works offline.
- ⚡ **~15 KB gzipped**, most of which is the audio.
- 🔌 **Drop-in or import** — a single `<script>` tag *or* an ESM/CJS module.
- 🎛️ **Configurable** — your own words, colours, fonts, trigger and more.
- 🧩 **Framework-friendly** — read-only `getConfig()` makes wrapping it trivial.
- ♿ **Polite** — overlay is `pointer-events: none` and `aria-hidden`; it never
  steals focus or blocks typing.

## Install

```bash
npm install fight-balloon
```

…or skip npm entirely and use the CDN build (see [Plain `<script>`](#plain-script)).

## Quick start

### ES modules / bundlers

```js
import { init } from 'fight-balloon';

init(); // start listening. Now type "na" ×16, then mash the keyboard.
```

### Plain `<script>`

The global build auto-activates when the tag carries a `data-fight-balloon`
attribute — no JavaScript required:

```html
<script src="https://unpkg.com/fight-balloon" data-fight-balloon></script>
```

Or load it and start it yourself:

```html
<script src="https://unpkg.com/fight-balloon"></script>
<script>fightBalloon.init({ volume: 0.5 });</script>
```

## How it behaves

- Typing the trigger (`na`) the required number of times **in a row** arms the
  egg. Any other key resets the streak; modifier keys (Shift/Ctrl/Alt/Meta) are
  ignored so capitals don't break it.
- Once armed, **each keypress fires one hit** — a random palette, word and font,
  a slight random tilt, and a pitch-shifted POW for variety.
- A new hit can't start while one is playing. The background **fades out** toward
  the end of the sound; the word **snaps away** the instant it ends.
- <kbd>Esc</kbd> exits immediately with a brief, silent **GOODBYE!** and disarms
  (type the trigger again to re-arm).

## API

```js
import { init, destroy, isActive, getConfig, defaults, version } from 'fight-balloon';
```

### `init(options?) → handle`

Starts the easter egg and returns a handle. Calling `init()` again returns the
**same** instance (options are applied on the first call only — `destroy()` first
to reconfigure). In a non-browser environment (SSR) it's a safe no-op.

The returned **handle**:

| Method | Returns | Description |
| --- | --- | --- |
| `handle.isActive()` | `boolean` | Whether the egg is currently armed. |
| `handle.getConfig()` | `FightBalloonConfig` | Frozen snapshot of the resolved options. |
| `handle.destroy()` | `void` | Remove listeners, overlay, audio and injected fonts. |

### `destroy()` · `isActive()` · `getConfig()`

Module-level conveniences that act on the live instance: `destroy()` tears it
down, `isActive()` reports whether it's armed, and `getConfig()` returns the
running instance's resolved config (or `defaults` if not yet initialised).

### `defaults`

A frozen snapshot of the built-in defaults (including the default word list and
palettes) — useful for introspection before calling `init()`.

### `version`

The package version string.

## Options

All options are optional. Pass them to `init(options)`.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `string` | `"na"` | Sequence to type repeatedly to arm. |
| `triggerCount` | `number` | `16` | How many times in a row. **`0` = always active** (no sequence to type). |
| `words` | `string[]` | 12 onomatopoeia | Words to choose from instead of the built-in list. |
| `fonts` | `string[]` | Luckiest Guy, Chewy, Permanent Marker | CSS `font-family` values (quote multi-word names). |
| `palettes` | `{ bg, fill, stroke }[]` | 12 schemes | Colour schemes; `bg` is the flash, `fill` the text, `stroke` the outline. |
| `volume` | `number` | `0.7` | Sound volume, 0–1. |
| `pitchRange` | `[number, number]` | `[0.82, 1.18]` | Playback-rate range for pitch variety. |
| `maxAngle` | `number` | `11` | Maximum absolute word tilt, in degrees. |
| `fadeStart` | `number` | `0.5` | Fraction (0–1) of the sound after which the background fade begins. |
| `zIndex` | `number` | `2147483646` | Overlay stacking order. |
| `loadFonts` | `boolean` | `true` | Inject the Google Fonts stylesheet automatically. |
| `goodbye` | `string` | `"GOODBYE!"` | Word shown on Escape. |
| `onActivate` | `() => void` | — | Called when the egg is armed. |
| `onHit` | `(word: string) => void` | — | Called on each hit with the displayed word. |
| `onExit` | `() => void` | — | Called after the Escape farewell completes. |

### `data-*` attributes (script-tag build only)

When auto-activating via `<script … data-fight-balloon>`, a subset of options can
be set with attributes:

```html
<script
  src="https://unpkg.com/fight-balloon"
  data-fight-balloon
  data-fight-balloon-trigger="na"
  data-fight-balloon-count="16"
  data-fight-balloon-volume="0.5"
  data-fight-balloon-no-fonts></script>
```

| Attribute | Maps to |
| --- | --- |
| `data-fight-balloon` | enables auto-init (required) |
| `data-fight-balloon-trigger` | `trigger` |
| `data-fight-balloon-count` | `triggerCount` |
| `data-fight-balloon-volume` | `volume` |
| `data-fight-balloon-no-fonts` | `loadFonts: false` |

## Recipes

### Always active (no sequence)

Every keypress fires a hit from the start. Nothing fires on page load (that needs
a key gesture), and <kbd>Esc</kbd> still plays GOODBYE! but stays armed.

```js
init({ triggerCount: 0 });
```

### Custom words and colours

```js
init({
  words: ['BONK!', 'SOCK!', 'BIFF!', 'ZONK!'],
  palettes: [
    { bg: '#E4002B', fill: '#FFD800', stroke: '#000' },
    { bg: '#008C45', fill: '#FF3CAC', stroke: '#FFF' },
  ],
  volume: 0.6,
});
```

### Bring your own fonts

Fight Balloon loads three Google Fonts by default. To self-host or use your own, disable
the injection and pass a `fonts` list:

```js
init({ loadFonts: false, fonts: ['"Bangers"', 'Impact', 'sans-serif'] });
```

### Wrapping in a framework

The config is exposed as a **read-only** snapshot — there are no live setters, so
a wrapper just re-initialises when its props change. Example React hook:

```jsx
import { useEffect } from 'react';
import { init, destroy } from 'fight-balloon';

export function useFightBalloon(options) {
  useEffect(() => {
    const egg = init(options);
    return () => destroy();
  }, [JSON.stringify(options)]); // re-init when options change
}
```

## Browser support

Any modern evergreen browser (Chrome, Edge, Firefox, Safari). Uses the Web
Animations API, `HTMLAudioElement`, and standard DOM APIs. The library is
SSR-safe: importing it never touches the DOM, and `init()` is a no-op outside a
browser.

## Development

The source is a single hand-written vanilla ESM file ([`src/fight-balloon.js`](src/fight-balloon.js));
[esbuild](https://esbuild.github.io/) only inlines the audio and emits the
distributable formats. Consumers never build — the published package ships
`dist/`.

```bash
npm install         # installs esbuild (the only dev dependency)
npm run build       # emit dist/ (ESM, CJS, IIFE, minified) + type defs
npm run gen:audio   # re-embed the mp3 into src/audio.js
```

Open [`demo/index.html`](demo/index.html) in a browser to try it.

## License

[MIT](./LICENSE)
