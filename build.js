/**
 * Build the consumer-ready dist/ bundles. Consumers never run this — the
 * published package ships the prebuilt files. Source stays hand-written
 * vanilla ESM; esbuild only inlines the audio and emits the output formats.
 *
 *   dist/fight-balloon.mjs        ESM           (package "import")
 *   dist/fight-balloon.cjs        CommonJS      (package "require")
 *   dist/fight-balloon.global.js  IIFE global   (readable <script> drop-in, auto-init)
 *   dist/fight-balloon.min.js     IIFE global   (minified, for CDNs)
 *   dist/fight-balloon.d.ts       types         (copied from src)
 */
import { build } from 'esbuild';
import { copyFileSync } from 'node:fs';

const common = { bundle: true, target: ['es2019'], logLevel: 'info' };

async function run() {
  await build({ ...common, entryPoints: ['src/fight-balloon.js'], outfile: 'dist/fight-balloon.mjs', format: 'esm' });
  await build({ ...common, entryPoints: ['src/fight-balloon.js'], outfile: 'dist/fight-balloon.cjs', format: 'cjs' });
  await build({ ...common, entryPoints: ['src/auto.js'], outfile: 'dist/fight-balloon.global.js', format: 'iife', globalName: 'fightBalloon' });
  await build({ ...common, entryPoints: ['src/auto.js'], outfile: 'dist/fight-balloon.min.js', format: 'iife', globalName: 'fightBalloon', minify: true });
  copyFileSync('src/fight-balloon.d.ts', 'dist/fight-balloon.d.ts');
  console.log('\n✓ fight-balloon dist built');
}

run().catch((err) => { console.error(err); process.exit(1); });
