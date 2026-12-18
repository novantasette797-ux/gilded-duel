import { buildDossier } from './vendor/makefun-game.ts';
import { mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || '/output';
mkdirSync(output, { recursive: true });
cpSync(new URL('./game', import.meta.url), join(output, 'game'), {recursive:true});
cpSync(new URL('./screenshots', import.meta.url), join(output, 'screenshots'), {recursive:true});
const dossier = buildDossier(output, {
  text_max_bytes: 163840,
  screenshots: {max:4,max_bytes:262144},
  game_max_files:993,
  game_max_bytes:50331648,
  game_path_max_bytes:1000
});
writeFileSync(join(output,'dossier.json'), dossier);
