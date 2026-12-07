// Writes one original office-life joke sentence to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "The invite said \"quick sync,\" and an hour later someone suggested we take it offline, which is where the first fifty minutes had already been living.");
