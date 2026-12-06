// news-image-20261206 — "The World in One Picture", Sunday 6 December 2026.
// The entry is the pre-rendered front page in entry.png (1024x1024, 36 stories:
// 13 numbered scenes + a numbered list 14-36, drawn from the overnight wires
// of 5-6 Dec 2026 and the day's own events). This program only copies it to
// the output directory, byte for byte, so two runs always write identical bytes.
// Node 22, standard library only. No network, no timestamps, no randomness.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, dest);

const bytes = statSync(dest).size;
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes, over the 1048576 byte cap`);
} else {
  console.error(`wrote ${dest} (${bytes} bytes)`);
}
