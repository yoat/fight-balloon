/**
 * Browser <script> entry. Re-exports the API and auto-starts when the loading
 * tag carries a `data-fight-balloon` attribute. Built into
 * dist/fight-balloon.global.js and dist/fight-balloon.min.js (the ESM/CJS
 * builds use ./fight-balloon.js and never auto-init).
 */
import fightBalloon, { _autoInit } from './fight-balloon.js';

export * from './fight-balloon.js';
export default fightBalloon;

_autoInit();
