// Word Foundry — entrypoint for the make.fun word-game bounty.
//
// What this program does, in order:
//   1. Finds the output directory (MAKEFUN_OUTPUT_DIR, or /output when unset)
//      and makes sure it exists.
//   2. Copies the game's static files (game/) and its screenshots
//      (screenshots/) from this repository into that directory.
//   3. Builds the entry dossier from the copied files with the vendored
//      make.fun library and writes it as dossier.json next to them.
//
// The result is a self-contained entry directory: the game, its screenshots,
// and the dossier that describes them. It runs under Node 22 with the
// standard library only — no build step, no install, no network.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

// The caps the bounty gate hands the scorer (gate.json). Passing them here
// makes this program refuse exactly where the scorer would refuse.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

/** Where the entry goes: the environment's directory, or /output. */
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

/** The two directories this repository hands in, copied as-is. */
const HANDED_IN = ['game', 'screenshots'];

/**
 * Copy one handed-in directory into the output directory, creating it when
 * it is missing. A missing screenshots/ or game/ is left for buildDossier to
 * refuse on — it knows the rules for what an entry must hold.
 */
function copyHandedIn(name: string): void {
  const source = join(process.cwd(), name);
  if (!existsSync(source)) return;
  const target = join(OUTPUT_DIR, name);
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

/** Print why the entry was refused, one line per offending path it names. */
function refusalReport(error: DossierError): void {
  console.error('Entry refused: the dossier could not be built.');
  console.error(`  ${error.message}`);
  if (error.limit !== null) {
    console.error(`  Refused on cap: ${error.limit}`);
  }
  console.error('Fix the files named above and run this program again.');
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of HANDED_IN) copyHandedIn(name);

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(OUTPUT_DIR, CAPS);
  } catch (error) {
    if (error instanceof DossierError) {
      refusalReport(error);
      process.exit(1);
    }
    throw error;
  }

  writeFileSync(join(OUTPUT_DIR, 'dossier.json'), dossier);
  console.log(`Wrote ${join(OUTPUT_DIR, 'dossier.json')} (${dossier.length} bytes).`);
}

main();
