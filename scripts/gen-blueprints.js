#!/usr/bin/env node
/**
 * Genereert admin/src/blocks/blueprint-data.js uit
 * .agents/skills/reveal-slide-builder/templates/svg-blueprints.md.
 * De Studio bundelt de data (geen runtime-fetch); test-templates.js bewaakt dat
 * de gegenereerde data niet afwijkt van het skill-bestand.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, '.agents/skills/reveal-slide-builder/templates/svg-blueprints.md');
const out = path.join(root, 'admin/src/blocks/blueprint-data.js');

export const META = [
  { id: 'pipeline', label: 'Proces / pipeline', hint: 'Stappen met pijlen die zich tekenen', icon: 'steps' },
  { id: 'matrix', label: '2×2-afwegingsmatrix', hint: 'Vier kwadranten, spotlight per klik', icon: 'layout-grid' },
  { id: 'stack', label: 'Gelaagde architectuur met zoom', hint: 'Twee slides met Magic Move', icon: 'columns' },
  { id: 'misvatting', label: 'Misvatting vs. mentaal model', hint: 'Doorstrepen en corrigeren', icon: 'circle-help' },
  { id: 'timeline', label: 'Tijdlijn / sprintstrook', hint: 'Planning die zich opbouwt', icon: 'timer' },
];

export function extractFences(text) {
  const re = /^```markdown\n([\s\S]*?)\n```$/gm;
  const found = [];
  let m;
  while ((m = re.exec(text))) found.push(m[1]);
  return found;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const fences = extractFences(fs.readFileSync(src, 'utf8'));
  if (fences.length !== META.length) throw new Error(`Verwacht ${META.length} blueprints, vond ${fences.length}`);
  // Elke fence is een mini-deck: slides gescheiden door een regel `---` met lege regels eromheen.
  const data = META.map((meta, i) => ({ ...meta, slides: fences[i].split(/\n\n---\n\n/) }));
  const body = `/**\n * GEGENEREERD door scripts/gen-blueprints.js uit\n * .agents/skills/reveal-slide-builder/templates/svg-blueprints.md — niet met de hand bewerken.\n */\nexport const BLUEPRINT_DATA = ${JSON.stringify(data, null, 2)};\n`;
  fs.writeFileSync(out, body);
  console.log(`✔ ${data.length} blueprints → ${path.relative(root, out)}`);
}
