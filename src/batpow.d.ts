/** A single colour scheme used for one hit. */
export interface BatpowPalette {
  /** Full-screen flash colour. */
  bg: string;
  /** Text fill colour. */
  fill: string;
  /** Text outline colour. */
  stroke: string;
}

export interface BatpowOptions {
  /** Sequence to type repeatedly to arm the egg. Default `"na"`. */
  trigger?: string;
  /** How many times `trigger` must be typed in a row. Default `16`. */
  triggerCount?: number;
  /** Onomatopoeia words to choose from. */
  words?: string[];
  /** CSS font-family values to choose from (quote multi-word names). */
  fonts?: string[];
  /** Colour schemes to choose from. */
  palettes?: BatpowPalette[];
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

export interface BatpowHandle {
  /** Tear everything down. */
  destroy(): void;
  /** Whether the egg is currently armed. */
  isActive(): boolean;
}

/** Start the easter egg. Calling twice returns the existing instance. */
export function init(options?: BatpowOptions): BatpowHandle;
/** Tear everything down: listeners, overlay, audio and injected fonts. */
export function destroy(): void;
/** Whether the egg is currently in its activated state. */
export function isActive(): boolean;
/** Package version. */
export const version: string;

declare const _default: {
  init: typeof init;
  destroy: typeof destroy;
  isActive: typeof isActive;
  version: string;
};
export default _default;
