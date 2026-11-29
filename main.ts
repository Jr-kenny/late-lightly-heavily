// Writes the entry line to entry.txt in the output directory.
// The output directory is created first so the write never fails on a missing path.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
// Write the entry line exactly as judged.
writeFileSync(join(outputDir, 'entry.txt'), "I submitted late, tested lightly, and hoped heavily: a three-step plan to hand my dignity to the leaderboard.");
