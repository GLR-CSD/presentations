#!/usr/bin/env node
/** Gemini-beeldprompts: naamgeving, prompt-opbouw, VISUAL_PROMPTS.md, merge en manifest-uitsluiting. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseDeck } from '../admin/src/state/deck.js';
import {
  ANTI_TEXT, SWATCH_GUARD, assetSlug, assetTarget, inspectSlide, buildGeminiPrompt, collectVisualNeeds,
  buildVisualPromptsMd, mergeVisualPrompts, isVisualPromptsFile, stockSearchUrls,
} from '../admin/src/pedagogy/visual-prompts.js';
import { Workspace } from './mcp/workspace.js';

let failures = 0;
const ok = (c, m) => { if (!c) { failures += 1; console.error(`✖ ${m}`); } };

ok(assetSlug('Één Café: Ärger & Überleben!') === assetSlug('Een Cafe Arger Uberleben'), 'assetSlug haalt accenten weg');
ok(/^[a-z0-9-]+$/.test(assetSlug('Wat is een “casus” voor jou?')), 'assetSlug is ASCII kebab-case');
ok(assetTarget(3, 'hook', 'Gebroken brug') === 'assets/03-hook-gebroken-brug.png', `assetTarget: ${assetTarget(3, 'hook', 'Gebroken brug')}`);
ok(assetTarget(12, 'onzin', 'x').includes('-illustratie-'), 'onbekende rol valt terug op illustratie');

const su = stockSearchUrls('team planning & board');
ok(su.unsplash === 'https://unsplash.com/s/photos/team%20planning%20%26%20board', `unsplash-url: ${su.unsplash}`);
ok(su.pexels === 'https://www.pexels.com/search/team%20planning%20%26%20board/', `pexels-url: ${su.pexels}`);
ok(su.openverse === 'https://openverse.org/search/image?q=team%20planning%20%26%20board', `openverse-url: ${su.openverse}`);

const SRC = [
  '<!-- frontmatter\ntitle: "Mijn deck"\n-->', '',
  '<!-- .slide: class="slide-hero-scrim scrim-left" data-background-image="assets/01-hook-brug.png" data-background-size="cover" -->', '## Hook', '', '---', '',
  '<!-- .slide: class="slide-split-bleed split-image-right" -->', '## Split', '',
  '<div class="split-text"><p>x</p></div>\n<div class="split-media"><img src="assets/02-split-vorm.png" alt=""></div>', '', '---', '',
  '## Zonder beeld', '', '- punt een', '- punt twee', '',
].join('\n');
const deck = parseDeck(SRC);

const info = inspectSlide(deck.slides[0], 0);
ok(info.nn === '01' && info.role === 'hook', `inspectSlide: nn=${info.nn} rol=${info.role}`);
ok(inspectSlide(deck.slides[1], 1).nn === '02', 'NN is 1-gebaseerd');

for (const preset of [1, 2, 3]) {
  const p = buildGeminiPrompt({ preset, subject: 'een gebroken brug', heading: 'Hook', ratio: '16:9', layout: 'scrim-left' });
  ok(p.endsWith(ANTI_TEXT), `preset ${preset}: prompt eindigt verbatim op ANTI_TEXT`);
  if (preset === 2) {
    ok(/#000000/.test(p) && /#F0F2F4/i.test(p) && p.includes(SWATCH_GUARD), 'preset 2: hexcodes en swatch-guard');
    ok(p.indexOf(SWATCH_GUARD) < p.lastIndexOf(ANTI_TEXT), 'preset 2: swatch-guard staat vóór ANTI_TEXT');
  }
}

const needs = collectVisualNeeds(deck);
ok(needs.some((n) => n.path === 'assets/01-hook-brug.png') && needs.some((n) => n.path === 'assets/02-split-vorm.png'), 'needs bevatten alle assets-verwijzingen');
const skip = collectVisualNeeds(deck, { existingAssets: new Set(['assets/01-hook-brug.png']) });
ok(!skip.some((n) => n.path === 'assets/01-hook-brug.png') && skip.some((n) => n.path === 'assets/02-split-vorm.png'), 'existingAssets sluit bestaande beelden uit');

const md = buildVisualPromptsMd({ title: 'Mijn deck', needs });
ok(md.startsWith('# Beeldprompts · Mijn deck'), 'begint met "# Beeldprompts · titel"');
ok(!/^(---|<!--\s*frontmatter)/.test(md), 'begint nooit met frontmatter');
ok(isVisualPromptsFile('presentations/x/VISUAL_PROMPTS.md') && !isVisualPromptsFile('slides.md'), 'isVisualPromptsFile');
ok(md.includes('assets/01-hook-brug.png') && md.includes(ANTI_TEXT), 'bestand bevat Save Target en anti-tekstzin');

// Merge: afgevinkte entry blijft staan, ook als de slides herordend zijn.
const done = md.replace(/☐/, '☑');
const doneCount = (done.match(/☑/g) || []).length;
ok(doneCount >= 1, 'testbestand heeft een afgevinkte entry');
const reordered = parseDeck(SRC.replace('## Hook', '## Hook herschreven'));
const merged = mergeVisualPrompts(done, buildVisualPromptsMd({ title: 'Mijn deck', needs: collectVisualNeeds(reordered) }));
ok((merged.match(/☑/g) || []).length >= doneCount, 'merge behoudt ☑');
ok(merged.startsWith('# Beeldprompts · '), 'merge begint nog steeds met kop');
ok(mergeVisualPrompts(done.replace(/☑/g, '✅'), md).includes('✅'), 'merge behoudt ✅');
ok(mergeVisualPrompts(null, md) === md, 'merge zonder bestaand bestand geeft het gegenereerde terug');

ok(/\[Unsplash\]\(https:\/\/unsplash\.com\/s\/photos\/[^)\s]+\)/.test(md) && /\[Openverse\]\(https:\/\/openverse\.org\/search\/image\?q=[^)\s]+\)/.test(md), 'VISUAL_PROMPTS.md bevat zoeklinks met zoekterm');

// VISUAL_PROMPTS.md is nooit een presentatie (ook niet als hij met frontmatter begint).
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'glr-vp-'));
try {
  const dir = path.join(tmp, 'presentations', 'demo');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'slides.md'), SRC);
  fs.writeFileSync(path.join(dir, 'VISUAL_PROMPTS.md'), md);
  const found = new Workspace(tmp).scanDecks().map((d) => d.path);
  ok(found.length === 1 && found[0].endsWith('slides.md'), `scanDecks: ${found}`);
  fs.writeFileSync(path.join(dir, 'VISUAL_PROMPTS.md'), `---\ntitle: x\n---\n${md}`);
  ok(new Workspace(tmp).scanDecks().length === 1, 'scanDecks negeert VISUAL_PROMPTS.md ook met frontmatter');
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
ok(/VISUAL_PROMPTS\\\.md/.test(fs.readFileSync(new URL('./build-index.js', import.meta.url), 'utf8')), 'build-index.js sluit VISUAL_PROMPTS.md uit');

console.log(failures ? `✖ test:visual: ${failures} fout(en)` : '✔ test:visual geslaagd.');
process.exit(failures ? 1 : 0);
