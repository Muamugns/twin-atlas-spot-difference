// The Twin Atlas, handed in.
// The grader runs this file with Node 22 and expects three things in its
// output folder: the playable game, the screenshots, and a dossier the
// judge can read. Everything needed already sits beside this file, so the
// job is a careful copy plus one call into the vendored dossier builder,
// using exactly the caps this bounty publishes. Run it by hand with
// MAKEFUN_OUTPUT_DIR pointing somewhere writable to see the same result.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const capsForThisBounty = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(destination, { recursive: true });
for (const folder of ['game', 'screenshots']) {
  cpSync(join(repoRoot, folder), join(destination, folder), { recursive: true });
}
const dossier = buildDossier(destination, capsForThisBounty);
writeFileSync(join(destination, 'dossier.json'), dossier);
console.log(`Twin Atlas handed in: game, screenshots and dossier are in ${destination}`);
