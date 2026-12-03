// The One Percent Excuse.
// Writes one line, 1-200 chars, to /output/entry.txt.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "I gave you three hours at 1% and you spent them opening tabs — so I'm taking the remaining percent with me.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY + '\n', 'utf8');
console.log(`wrote ${join(out, 'entry.txt')} (${ENTRY.length} chars)`);
