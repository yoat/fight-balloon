/**
 * Browser <script> entry. Re-exports the API and auto-starts when the loading
 * tag carries a `data-batpow` attribute. Built into dist/batpow.global.js and
 * dist/batpow.min.js (the ESM/CJS builds use ./batpow.js and never auto-init).
 */
import batpow, { _autoInit } from './batpow.js';

export * from './batpow.js';
export default batpow;

_autoInit();
