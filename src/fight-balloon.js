/**
 * fight-balloon — a lightweight 1960s-Batman-style keypress easter egg.
 *
 * Type "na" 16 times in a row to activate. Once active, every keypress flashes
 * a bright contrasting colour across the screen, stamps a big comic-book
 * onomatopoeia on it, and plays the POW sound — until the sound finishes.
 * Press Escape to exit with a brief "GOODBYE!".
 *
 * @module fight-balloon
 */

import { POW_DATA_URI } from './audio.js';

export const version = '1.0.0';

/* ------------------------------------------------------------------ *
 * Defaults
 * ------------------------------------------------------------------ */

/** Onomatopoeia shown on each hit. */
const DEFAULT_WORDS = [
  'KAPOW!', 'ZOWIE!', 'KER-PLOSH!', 'WHOMP!', 'STRUNK!', 'PLAFOMP!',
  'HOK-NOOGIE!', 'WHEYFIZZLE!', 'UBBER-DOMP!', 'THWOMP!', 'GER-BLOWSH!',
  'POOH-HWANG!',
];

/** Comic fonts, in preference order (auto-loaded from Google Fonts). */
const DEFAULT_FONTS = ['"Luckiest Guy"', '"Chewy"', '"Permanent Marker"'];

/**
 * High-contrast palettes inspired by the 1966 Batman fight cards.
 * `bg` is the screen flash, `fill` the text colour, `stroke` the outline.
 */
const DEFAULT_PALETTES = [
  { bg: '#E4002B', fill: '#FFD800', stroke: '#14110F' }, // red / yellow / ink
  { bg: '#008C45', fill: '#FF3CAC', stroke: '#FFFFFF' }, // green / pink / white
  { bg: '#6A0DAD', fill: '#00E0A4', stroke: '#1A0A2E' }, // purple / mint / ink
  { bg: '#FF6B00', fill: '#1565FF', stroke: '#FFF3D6' }, // orange / blue / cream
  { bg: '#FF2D95', fill: '#00E5FF', stroke: '#20003A' }, // magenta / cyan / ink
  { bg: '#FFD000', fill: '#E4002B', stroke: '#2B1A00' }, // yellow / red / brown
  { bg: '#00B5D8', fill: '#FF3B00', stroke: '#00263A' }, // cyan / red / navy
  { bg: '#2D2A8C', fill: '#FFE03A', stroke: '#FFFFFF' }, // indigo / yellow / white
  { bg: '#16A34A', fill: '#FFE600', stroke: '#04210F' }, // leaf / yellow / ink
  { bg: '#C2185B', fill: '#FFE15C', stroke: '#2A0014' }, // raspberry / gold / ink
  { bg: '#7E2BFF', fill: '#FF7AC8', stroke: '#FFFFFF' }, // violet / pink / white
  { bg: '#FF8A00', fill: '#4B0082', stroke: '#FFE9C7' }, // amber / indigo / cream
];

/** Palette for the Escape farewell. */
const GOODBYE_PALETTE = { bg: '#111111', fill: '#FFE800', stroke: '#000000' };

const FONT_LINK_ID = 'fight-balloon-font-link';
const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Chewy&family=Luckiest+Guy&family=Permanent+Marker&display=swap';

/** @type {Required<FightBalloonOptions>} */
const DEFAULTS = {
  trigger: 'na',
  triggerCount: 16,
  words: DEFAULT_WORDS,
  fonts: DEFAULT_FONTS,
  palettes: DEFAULT_PALETTES,
  volume: 0.7,
  pitchRange: [0.82, 1.18],
  maxAngle: 11,
  fadeStart: 0.5,
  zIndex: 2147483646,
  loadFonts: true,
  goodbye: 'GOODBYE!',
  onActivate: null,
  onHit: null,
  onExit: null,
};

/** A read-only snapshot of `cfg`, safe to hand to consumers (frozen, cloned). */
function snapshot(cfg) {
  return Object.freeze({
    ...cfg,
    words: Object.freeze(cfg.words.slice()),
    fonts: Object.freeze(cfg.fonts.slice()),
    palettes: Object.freeze(cfg.palettes.map((p) => Object.freeze({ ...p }))),
    pitchRange: Object.freeze(cfg.pitchRange.slice()),
  });
}

/** The built-in defaults, frozen — useful for introspection before `init()`. */
export const defaults = snapshot(DEFAULTS);

/* ------------------------------------------------------------------ *
 * Small helpers
 * ------------------------------------------------------------------ */

const rand = (min, max) => min + Math.random() * (max - min);
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const isBrowser = () =>
  typeof window !== 'undefined' && typeof document !== 'undefined';

/* ------------------------------------------------------------------ *
 * Single live instance
 * ------------------------------------------------------------------ */

/** @type {ReturnType<typeof createInstance> | null} */
let current = null;

/**
 * Start the easter egg. Safe to call once; calling again returns the existing
 * instance (pass new options only after `destroy()`).
 *
 * @param {FightBalloonOptions} [options]
 * @returns {FightBalloonHandle}
 */
export function init(options = {}) {
  if (!isBrowser()) {
    return { destroy() {}, isActive: () => false, getConfig: () => defaults };
  }
  if (current) return current.handle;
  current = createInstance({ ...DEFAULTS, ...options });
  return current.handle;
}

/** Tear everything down: listeners, overlay, audio and injected fonts. */
export function destroy() {
  if (current) {
    current.teardown();
    current = null;
  }
}

/** Whether the egg is currently in its activated (POW-on-keypress) state. */
export function isActive() {
  return !!current && current.handle.isActive();
}

/**
 * The resolved options of the running instance (defaults merged with overrides),
 * or the built-in defaults if not yet initialised. Read-only — handy for
 * wrapping fight-balloon in a framework component.
 */
export function getConfig() {
  return current ? current.handle.getConfig() : defaults;
}

/* ------------------------------------------------------------------ *
 * Instance factory
 * ------------------------------------------------------------------ */

/**
 * @param {Required<FightBalloonOptions>} opts
 */
function createInstance(opts) {
  const cfg = normalize(opts);

  // ----- state -----
  let active = false;       // armed sequence completed; keypresses fire hits
  let playing = false;      // a hit (or goodbye) is on screen; blocks new hits
  let armProgress = '';     // rolling buffer of recent characters
  const target = cfg.trigger.repeat(cfg.triggerCount).toLowerCase();

  let fadeTimer = 0;
  let endTimer = 0;
  let fading = false;
  let fontsAdded = false;

  // ----- DOM -----
  const root = document.createElement('div');
  root.setAttribute('aria-hidden', 'true');
  Object.assign(root.style, {
    position: 'fixed', inset: '0', zIndex: String(cfg.zIndex),
    display: 'none', alignItems: 'center', justifyContent: 'center',
    pointerEvents: 'none', overflow: 'hidden', margin: '0',
  });

  const bg = document.createElement('div');
  Object.assign(bg.style, { position: 'absolute', inset: '0', opacity: '0' });

  const word = document.createElement('div');
  Object.assign(word.style, {
    position: 'relative', textAlign: 'center', lineHeight: '0.9',
    padding: '0 4vw', userSelect: 'none', whiteSpace: 'nowrap',
    fontWeight: '400', letterSpacing: '0.01em',
    paintOrder: 'stroke fill', willChange: 'transform',
  });

  root.appendChild(bg);
  root.appendChild(word);

  // ----- audio -----
  const audio = new Audio(POW_DATA_URI);
  audio.preload = 'auto';
  setPreservesPitch(audio, false);

  /* -------------------------------------------------------------- *
   * Visuals
   * -------------------------------------------------------------- */

  function startHit(text, palette, { silent = false } = {}) {
    playing = true;
    fading = false;
    clearTimers();

    const angle = rand(-cfg.maxAngle, cfg.maxAngle);
    const font = pick(cfg.fonts);

    bg.style.transition = 'none';
    bg.style.background = palette.bg;
    bg.style.opacity = '1';

    word.textContent = text;
    word.style.fontFamily = `${font}, system-ui, Impact, sans-serif`;
    word.style.color = palette.fill;
    word.style.webkitTextStroke = `0.055em ${palette.stroke}`;
    word.style.textShadow = `0.03em 0.05em 0 rgba(0,0,0,0.25)`;
    word.style.transform = `rotate(${angle}deg)`;

    root.style.display = 'flex';
    fitText();

    // Springy comic pop-in; holds the final rotated/scaled transform.
    word.animate(
      [
        { transform: `rotate(${angle}deg) scale(0.3)`, opacity: 0 },
        { transform: `rotate(${angle}deg) scale(1.12)`, opacity: 1, offset: 0.7 },
        { transform: `rotate(${angle}deg) scale(1)`, opacity: 1 },
      ],
      { duration: 200, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'forwards' },
    );
    // Quick white flash settling into the palette colour.
    bg.animate(
      [{ background: '#FFFFFF' }, { background: palette.bg }],
      { duration: 90, easing: 'ease-out' },
    );

    // Silent hit (the Escape farewell): the caller owns the end timer so it can
    // disarm afterwards — see goodbyeExit(). Don't schedule our own here.
    if (silent) return;

    try {
      audio.pause();
      audio.currentTime = 0;
      audio.volume = cfg.volume;
      setPreservesPitch(audio, false);
      audio.playbackRate = rand(cfg.pitchRange[0], cfg.pitchRange[1]);
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) { /* ignore */ }

    // Safety net in case 'ended' never fires.
    const guessMs = ((audio.duration || 1.2) / audio.playbackRate) * 1000 + 400;
    endTimer = window.setTimeout(() => endHit(), guessMs);
  }

  function beginFade() {
    if (fading) return;
    const dur = audio.duration;
    if (!dur || !isFinite(dur)) return;
    fading = true;
    const remainMs = ((dur - audio.currentTime) / audio.playbackRate) * 1000;
    bg.style.transition = `opacity ${Math.max(remainMs, 0)}ms linear`;
    bg.style.opacity = '0';
  }

  function endHit() {
    clearTimers();
    try { audio.pause(); } catch (_) { /* ignore */ }
    root.style.display = 'none';
    bg.style.transition = 'none';
    bg.style.opacity = '0';
    word.textContent = '';
    playing = false;
  }

  function clearTimers() {
    if (fadeTimer) { clearTimeout(fadeTimer); fadeTimer = 0; }
    if (endTimer) { clearTimeout(endTimer); endTimer = 0; }
  }

  /** Shrink the word until it fits the viewport (long words bleed otherwise). */
  function fitText() {
    const max = Math.min(window.innerWidth, window.innerHeight);
    let size = Math.min(window.innerWidth * 0.18, max * 0.34, 260);
    word.style.fontSize = size + 'px';
    let guard = 0;
    while (word.scrollWidth > window.innerWidth * 0.94 && size > 28 && guard++ < 40) {
      size *= 0.92;
      word.style.fontSize = size + 'px';
    }
  }

  /* -------------------------------------------------------------- *
   * Events
   * -------------------------------------------------------------- */

  function fireHit(text) {
    startHit(text || pick(cfg.words), pick(cfg.palettes));
    if (cfg.onHit) { try { cfg.onHit(word.textContent); } catch (_) {} }
  }

  function activate(fire = true) {
    active = true;
    armProgress = '';
    ensureFonts();
    if (cfg.onActivate) { try { cfg.onActivate(); } catch (_) {} }
    if (fire) fireHit(); // immediate feedback — the egg is on
  }

  function goodbyeExit() {
    // Override anything on screen with a brief, silent farewell, then exit.
    endHit();
    startHit(cfg.goodbye, GOODBYE_PALETTE, { silent: true });
    endTimer = window.setTimeout(() => {
      endHit();
      // Always-on mode (triggerCount 0) stays armed; otherwise disarm and wait
      // for the trigger sequence to be typed again.
      active = cfg.triggerCount === 0;
      armProgress = '';
      if (cfg.onExit) { try { cfg.onExit(); } catch (_) {} }
    }, 800);
  }

  /* -------------------------------------------------------------- *
   * Keyboard
   * -------------------------------------------------------------- */

  function onKeyDown(e) {
    if (active) {
      if (e.key === 'Escape') { goodbyeExit(); return; }
      if (playing) return;
      if (isModifierKey(e.key)) return;
      fireHit();
      return;
    }

    // Arming: detect the trigger typed N times in a row.
    if (isModifierKey(e.key)) return;       // shift/ctrl/alt/meta don't break it
    if (e.key.length === 1) {
      armProgress = (armProgress + e.key.toLowerCase()).slice(-target.length);
    } else {
      armProgress = '';                      // any other key breaks the streak
      return;
    }
    if (armProgress === target) activate();
  }

  function audioTimeUpdate() {
    if (playing && audio.currentTime >= audio.duration * cfg.fadeStart) {
      beginFade();
    }
  }
  function audioEnded() { if (playing) endHit(); }

  /* -------------------------------------------------------------- *
   * Fonts
   * -------------------------------------------------------------- */

  function ensureFonts() {
    if (!cfg.loadFonts || fontsAdded) return;
    if (document.getElementById(FONT_LINK_ID)) { fontsAdded = true; return; }
    const link = document.createElement('link');
    link.id = FONT_LINK_ID;
    link.rel = 'stylesheet';
    link.href = FONT_HREF;
    document.head.appendChild(link);
    fontsAdded = true;
  }

  /* -------------------------------------------------------------- *
   * Wiring
   * -------------------------------------------------------------- */

  window.addEventListener('keydown', onKeyDown, true);
  audio.addEventListener('timeupdate', audioTimeUpdate);
  audio.addEventListener('ended', audioEnded);
  document.body.appendChild(root);

  // triggerCount 0 → always active from the start (no sequence to type). Don't
  // fire a POW on load (no user gesture); the first keypress will do that.
  if (cfg.triggerCount === 0) activate(false);

  function teardown() {
    window.removeEventListener('keydown', onKeyDown, true);
    audio.removeEventListener('timeupdate', audioTimeUpdate);
    audio.removeEventListener('ended', audioEnded);
    clearTimers();
    try { audio.pause(); } catch (_) {}
    root.remove();
    if (fontsAdded) {
      const link = document.getElementById(FONT_LINK_ID);
      if (link) link.remove();
    }
  }

  const handle = {
    destroy,
    isActive: () => active,
    getConfig: () => snapshot(cfg),
  };
  return { handle, teardown };
}

/* ------------------------------------------------------------------ *
 * Option normalisation & misc
 * ------------------------------------------------------------------ */

function normalize(opts) {
  const cfg = { ...opts };
  cfg.trigger = String(cfg.trigger || 'na').toLowerCase();
  // 0 = always active (no sequence to type); otherwise clamp to a whole count.
  cfg.triggerCount = Math.max(0, cfg.triggerCount | 0);
  if (!Array.isArray(cfg.words) || !cfg.words.length) cfg.words = DEFAULT_WORDS;
  if (!Array.isArray(cfg.fonts) || !cfg.fonts.length) cfg.fonts = DEFAULT_FONTS;
  if (!Array.isArray(cfg.palettes) || !cfg.palettes.length) cfg.palettes = DEFAULT_PALETTES;
  cfg.volume = clamp(cfg.volume, 0, 1);
  cfg.fadeStart = clamp(cfg.fadeStart, 0, 0.99);
  cfg.maxAngle = Math.abs(cfg.maxAngle || 0);
  if (!Array.isArray(cfg.pitchRange) || cfg.pitchRange.length !== 2) {
    cfg.pitchRange = DEFAULTS.pitchRange;
  }
  return cfg;
}

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Number.isFinite(n) ? n : lo));

function isModifierKey(key) {
  return key === 'Shift' || key === 'Control' || key === 'Alt' || key === 'Meta';
}

function setPreservesPitch(el, value) {
  // Allow the pitch to shift with playbackRate for "maximum variety".
  if ('preservesPitch' in el) el.preservesPitch = value;
  if ('mozPreservesPitch' in el) el.mozPreservesPitch = value;
  if ('webkitPreservesPitch' in el) el.webkitPreservesPitch = value;
}

/* ------------------------------------------------------------------ *
 * Auto-init (used only by the browser <script> build)
 * ------------------------------------------------------------------ */

/**
 * Reads config from the currently-executing <script> tag's data-* attributes
 * and starts fight-balloon. Triggered automatically in the IIFE build.
 * @internal
 */
export function _autoInit() {
  if (!isBrowser()) return;
  const s = document.currentScript;
  if (!s || !s.hasAttribute('data-fight-balloon')) return;
  const d = s.dataset;
  /** @type {FightBalloonOptions} */
  const o = {};
  if (d.fightBalloonTrigger) o.trigger = d.fightBalloonTrigger;
  if (d.fightBalloonCount) o.triggerCount = parseInt(d.fightBalloonCount, 10);
  if (d.fightBalloonVolume) o.volume = parseFloat(d.fightBalloonVolume);
  if (d.fightBalloonNoFonts != null) o.loadFonts = false;
  const start = () => init(o);
  if (document.body) start();
  else window.addEventListener('DOMContentLoaded', start, { once: true });
}

export default { init, destroy, isActive, getConfig, version, defaults };
