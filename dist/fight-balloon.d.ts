/** A single colour scheme used for one hit. */
export interface FightBalloonPalette {
  /** Full-screen flash colour. */
  bg: string;
  /** Text fill colour. */
  fill: string;
  /** Text outline colour. */
  stroke: string;
}

export interface FightBalloonOptions {
  /** Sequence to type repeatedly to arm the egg. Default `"na"`. */
  trigger?: string;
  /**
   * How many times `trigger` must be typed in a row to arm. Default `16`.
   * `0` means always active (no sequence to type; every keypress fires a hit).
   */
  triggerCount?: number;
  /** Onomatopoeia words to choose from instead of the built-in list. */
  words?: string[];
  /** CSS font-family values to choose from (quote multi-word names). */
  fonts?: string[];
  /** Colour schemes to choose from. */
  palettes?: FightBalloonPalette[];
  /** Sound volume, 0–1. Default `0.7`. */
  volume?: number;
  /** `[min, max]` playback-rate range for pitch variety. Default `[0.82, 1.18]`. */
  pitchRange?: [number, number];
  /** Maximum absolute tilt of the word in degrees. Default `11`. */
  maxAngle?: number;
  /** Fraction (0–1) of the sound after which the background starts fading. Default `0.5`. */
  fadeStart?: number;
  /** z-index of the overlay. Default `2147483646`. */
  zIndex?: number;
  /** Inject the Google Fonts stylesheet automatically. Default `true`. */
  loadFonts?: boolean;
  /** Farewell word shown on Escape. Default `"GOODBYE!"`. */
  goodbye?: string;
  /** Called when the egg is armed. */
  onActivate?: (() => void) | null;
  /** Called on each hit with the displayed word. */
  onHit?: ((word: string) => void) | null;
  /** Called after the Escape farewell completes. */
  onExit?: (() => void) | null;
}

/** The fully-resolved configuration (defaults merged with your overrides). */
export type FightBalloonConfig = Readonly<Required<FightBalloonOptions>>;

export interface FightBalloonHandle {
  /** Tear everything down. */
  destroy(): void;
  /** Whether the egg is currently armed. */
  isActive(): boolean;
  /** A read-only snapshot of this instance's resolved configuration. */
  getConfig(): FightBalloonConfig;
}

/** Start the easter egg. Calling twice returns the existing instance. */
export function init(options?: FightBalloonOptions): FightBalloonHandle;
/** Tear everything down: listeners, overlay, audio and injected fonts. */
export function destroy(): void;
/** Whether the egg is currently in its activated state. */
export function isActive(): boolean;
/**
 * The resolved options of the running instance, or the built-in defaults if not
 * yet initialised. Read-only — handy for wrapping fight-balloon in a framework.
 */
export function getConfig(): FightBalloonConfig;
/** The built-in defaults, frozen — useful for introspection before `init()`. */
export const defaults: FightBalloonConfig;
/** Package version. */
export const version: string;

declare const _default: {
  init: typeof init;
  destroy: typeof destroy;
  isActive: typeof isActive;
  getConfig: typeof getConfig;
  version: string;
  defaults: FightBalloonConfig;
};
export default _default;
