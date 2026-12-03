// Word Foundry — the program that assembles this repository into a make.fun entry.
//
// Running it does three things, in this order:
//
//   1. It prepares the output directory named by MAKEFUN_OUTPUT_DIR
//      (/output when the variable is unset), creating it if needed.
//   2. It copies the two directories this repository hands in — the game
//      itself (game/) and its screenshots (screenshots/) — into that
//      output directory, exactly as they are on disk.
//   3. It asks the vendored make.fun library to build the entry dossier
//      from those copied files and writes it as dossier.json beside them.
//
// The finished output directory is self-contained: the game, its
// screenshots, and the dossier that describes them, ready for scoring.
//
// Two details matter for the scoring sandbox, and both are deliberate:
//
//   * The repository is located from this file's own URL, never from the
//     process's working directory. The scorer runs this program with a
//     working directory of /, so anything relative to the current
//     directory would point at the wrong place.
//   * The output directory is only ever created, never emptied, moved, or
//     re-permissioned. The scorer owns it; this program only fills it.
//
// It runs on Node 22 with the standard library only — no build step,
// no install, no network access.

import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

// The directory this file lives in is the repository root: the game and
// its screenshots sit next to this file, wherever the program is run from.
const REPOSITORY_ROOT = dirname(fileURLToPath(import.meta.url));

// Where the finished entry goes: the environment's directory, or /output.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The directories this repository hands in, copied into the entry as-is.
const HANDED_IN = ['game', 'screenshots'] as const;

// The caps the bounty gate hands the scorer (gate.json). Passing the same
// values here makes this program refuse exactly where the scorer would.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Permissions the entry is handed in with: readable files, traversable dirs.
const FILE_MODE = 0o644;
const DIRECTORY_MODE = 0o755;

/**
 * Create the output directory when it is missing. A directory that already
 * exists is left exactly as it is — its contents and its permissions are
 * the caller's business, not this program's.
 */
function prepareOutputDirectory(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true, mode: DIRECTORY_MODE });
}

/**
 * Give every file and directory under `root` the entry's permissions:
 * 0644 for files, 0755 for directories. The copy below preserves the
 * source files' own modes, which may be anything, so this pass normalizes
 * them to what the entry is expected to carry.
 */
function normalizePermissions(root: string): void {
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    const path = join(root, entry.name);
    if (entry.isDirectory()) {
      normalizePermissions(path);
      chmodSync(path, DIRECTORY_MODE);
    } else {
      chmodSync(path, FILE_MODE);
    }
  }
}

/**
 * Copy one handed-in directory from the repository into the output
 * directory, creating the target when it is missing. A directory that is
 * not in the repository is skipped here and left for buildDossier to
 * refuse on — it knows the rules for what an entry must hold.
 */
function copyHandedInDirectory(name: string): void {
  const source = join(REPOSITORY_ROOT, name);
  if (!existsSync(source)) return;
  const target = join(OUTPUT_DIR, name);
  mkdirSync(target, { recursive: true, mode: DIRECTORY_MODE });
  cpSync(source, target, { recursive: true });
  normalizePermissions(target);
  // normalizePermissions covers the entries under the target; the target
  // itself still carries the mode mkdirSync gave it (masked by the umask),
  // so set it explicitly too.
  chmodSync(target, DIRECTORY_MODE);
}

/** Print why the entry was refused, one line per offending path it names. */
function reportRefusal(error: DossierError): void {
  console.error('Entry refused: the dossier could not be built.');
  console.error(`  ${error.message}`);
  if (error.limit !== null) {
    console.error(`  Refused on cap: ${error.limit}`);
  }
  console.error('Fix the files named above and run this program again.');
}

function main(): void {
  prepareOutputDirectory();
  for (const name of HANDED_IN) copyHandedInDirectory(name);

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(OUTPUT_DIR, CAPS);
  } catch (error) {
    if (error instanceof DossierError) {
      reportRefusal(error);
      process.exit(1);
    }
    throw error;
  }

  const dossierPath = join(OUTPUT_DIR, 'dossier.json');
  writeFileSync(dossierPath, dossier, { mode: FILE_MODE });
  // The mode passed to writeFileSync is masked by the umask; set the
  // entry's file mode explicitly so the dossier is always 0644.
  chmodSync(dossierPath, FILE_MODE);
  console.log(`Wrote ${dossierPath} (${dossier.length} bytes).`);
}

main();
