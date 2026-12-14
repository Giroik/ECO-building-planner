// Bundles src/planner.js (+ three.js) into one self-contained index.html that works offline / from file://
import { build } from 'esbuild';
import { readFileSync, writeFileSync } from 'node:fs';
const ver = JSON.parse(readFileSync('package.json', 'utf8')).version;
const r = await build({ entryPoints: ['src/planner.js'], bundle: true, minify: true, format: 'iife', write: false, target: 'es2020', legalComments: 'none', define: { __APP_VERSION__: JSON.stringify(ver) } });
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const tpl = readFileSync('src/index.template.html', 'utf8');
writeFileSync('index.html', tpl.replace('/*__BUNDLE__*/', () => js));
console.log('index.html written,', (js.length / 1024).toFixed(0), 'KB of script');
