/**
 * Build the consumer-ready dist/ bundles. Consumers never run this — the
 * published package ships the prebuilt files. Source stays hand-written
 * vanilla ESM; esbuild only inlines the audio and emits the output formats.
 *
 *   dist/batpow.mjs        ESM           (package "import")
 *   dist/batpow.cjs        CommonJS      (package "require")
 *   dist/batpow.global.js  IIFE global   (readable <script> drop-in, auto-init)
 *   dist/batpow.min.js     IIFE global   (minified, for CDNs)
 *   dist/batpow.d.ts       types         (copied from src)
 */
import { build } from 'esbuild';
import { copyFileSync } from 'node:fs';

const common = { bundle: true, target: ['es2019'], logLevel: 'info' };

async function run() {
  await build({ ...common, entryPoints: ['src/batpow.js'], outfile: 'dist/batpow.mjs', format: 'esm' });
  await build({ ...common, entryPoints: ['src/batpow.js'], outfile: 'dist/batpow.cjs', format: 'cjs' });
  await build({ ...common, entryPoints: ['src/auto.js'], outfile: 'dist/batpow.global.js', format: 'iife', globalName: 'batpow' });
  await build({ ...common, entryPoints: ['src/auto.js'], outfile: 'dist/batpow.min.js', format: 'iife', globalName: 'batpow', minify: true });
  copyFileSync('src/batpow.d.ts', 'dist/batpow.d.ts');
  console.log('\n✓ batpow dist built');
}

run().catch((err) => { console.error(err); process.exit(1); });
