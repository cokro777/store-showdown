// Store Showdown — hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder next to this file: plain HTML, CSS
// and ES modules, no build step, nothing loaded over the network. This program
// delivers it: it copies app/ and screenshots/ into the output directory and
// writes dossier.json there with the vendored make.fun library, which is the
// summary the judge reads (screenshots, first-load files and bytes, source).
//
// Run it the way the grader does, or locally with an output override:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy the deliverables next to where the dossier will point at them.
mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(rootDir, 'screenshots'))) {
  cpSync(join(rootDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The caps come from the scorer's gate, so an entry it would refuse is refused
// here instead: dossier text budget, at most 4 screenshots of 256 KiB each,
// and app/ within 993 entries and 16 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`Store Showdown handed in to ${outputDir}`);
