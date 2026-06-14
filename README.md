# 🦇 batpow

A tiny, dependency-free easter egg for any website. Type **`na`** sixteen times
in a row — *na na na na … Batman!* — and every keypress after that flashes a
bright colour across the screen, stamps a big comic-book onomatopoeia on it
(**KAPOW!**, **ZOWIE!**, **THWOMP!**), and plays the POW sound effect. Press
<kbd>Esc</kbd> for a quick **GOODBYE!**

- **Zero dependencies.** Plain vanilla JS.
- **Self-contained.** The sound effect is embedded — one file, works offline.
- **~15 KB gzipped**, most of which is the audio.
- **Drop-in** via a `<script>` tag, or **`import`** it in any bundler.

## Install

```bash
npm install batpow
```

…or skip npm entirely and drop in the CDN build (see below).

## Usage

### Module (bundlers, ESM/CJS)

```js
import { init } from 'batpow';

init(); // start listening. Now type "na" x16, then mash the keyboard.
```

`init()` returns a handle:

```js
const egg = init({ volume: 0.5 });
egg.isActive();   // true once armed
egg.getConfig();  // resolved options (read-only snapshot)
egg.destroy();    // remove everything
```

### Plain `<script>` (no build step)

The global build auto-activates when the tag has a `data-batpow` attribute:

```html
<script src="https://unpkg.com/batpow" data-batpow></script>
```

Configure it with `data-*` attributes:

```html
<script
  src="https://unpkg.com/batpow"
  data-batpow
  data-batpow-volume="0.5"
  data-batpow-trigger="na"
  data-batpow-count="16"></script>
```

Or load it and start it yourself:

```html
<script src="https://unpkg.com/batpow"></script>
<script>batpow.init({ volume: 0.5 });</script>
```

## How it behaves

- Typing the trigger (`na`) the required number of times **in a row** arms the
  egg. Any other key resets the streak (modifier keys are ignored).
- Once armed, **each keypress fires one hit** — random palette, random word,
  random font, a slight random tilt, and a pitch-shifted POW for variety.
- A new hit can't start while one is playing. The background **fades out**
  toward the end of the sound; the word **snaps away** the instant it ends.
- <kbd>Esc</kbd> exits immediately with a brief, silent **GOODBYE!** and disarms
  (type the trigger again to re-arm).

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `string` | `"na"` | Sequence to type repeatedly to arm. |
| `triggerCount` | `number` | `16` | How many times in a row. **`0` = always active** (no sequence to type). |
| `words` | `string[]` | 12 onomatopoeia | Words to choose from instead of the built-in list. |
| `fonts` | `string[]` | Luckiest Guy, Chewy, Permanent Marker | CSS font-families. |
| `palettes` | `{bg,fill,stroke}[]` | 12 schemes | Colour schemes. |
| `volume` | `number` | `0.7` | 0–1. |
| `pitchRange` | `[number, number]` | `[0.82, 1.18]` | Playback-rate range. |
| `maxAngle` | `number` | `11` | Max word tilt in degrees. |
| `fadeStart` | `number` | `0.5` | Fraction of the sound before the background fade begins. |
| `zIndex` | `number` | `2147483646` | Overlay stacking order. |
| `loadFonts` | `boolean` | `true` | Inject the Google Fonts stylesheet. |
| `goodbye` | `string` | `"GOODBYE!"` | Word shown on Escape. |
| `onActivate` | `() => void` | — | Fired when armed. |
| `onHit` | `(word) => void` | — | Fired on each hit. |
| `onExit` | `() => void` | — | Fired after the Escape farewell. |

```js
init({
  words: ['BONK!', 'SOCK!', 'BIFF!'],
  palettes: [{ bg: '#E4002B', fill: '#FFD800', stroke: '#000' }],
  volume: 0.6,
});
```

### Reading the config

Both the handle and the module expose the **resolved** config (your overrides
merged onto the defaults) as a frozen, read-only snapshot — convenient when
wrapping batpow in a framework component:

```js
import { init, getConfig, defaults } from 'batpow';

defaults.words;            // the built-in word list (before init)
const egg = init({ words: ['BONK!'] });
egg.getConfig().words;     // ['BONK!']
egg.getConfig().volume;    // 0.7 (filled in from defaults)
getConfig() === egg.getConfig() // module-level reads the live instance
```

It's intentionally **read-only** — there are no live setters. To change options,
`destroy()` and `init()` again. (Keeping it one-way avoids reactive-state
complexity; a thin framework wrapper can hold the options and re-init on change.)

### Always active

Set `triggerCount: 0` to skip the `na`-typing entirely — every keypress fires a
hit from the start (no POW on page load, since that needs a key gesture).
In this mode <kbd>Esc</kbd> still plays the brief **GOODBYE!** but stays armed.

```js
init({ triggerCount: 0 });
```

### Fonts

By default batpow loads three Google Fonts (Luckiest Guy, Chewy, Permanent
Marker). To self-host or supply your own, pass `loadFonts: false` and your own
`fonts` list:

```js
init({ loadFonts: false, fonts: ['"Bangers"', 'Impact'] });
```

## Development

```bash
npm run gen:audio   # re-embed the mp3 into src/audio.js
npm run build       # emit dist/ (ESM, CJS, IIFE, minified)
```

Open `demo/index.html` in a browser to try it.

## License

MIT
