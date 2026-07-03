import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync } from 'node:fs';

const outdir = 'dist';

rmSync(outdir, { recursive: true, force: true });
mkdirSync(outdir, { recursive: true });

await esbuild.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'esm',
  outfile: `${outdir}/bundle.js`,
  minify: true,
});

cpSync('src/index.html', `${outdir}/index.html`);

console.log('Build complete -> dist/');
