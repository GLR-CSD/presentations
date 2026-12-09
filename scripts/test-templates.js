#!/usr/bin/env node
/**
 * Verliesvrije round-trip van de skill-sjablonen (templates/slides.md en de 5 SVG-blueprints)
 * door parser, brug en serializer. Bewaakt ook dat `blueprint-data.js` niet afwijkt van het skill-bestand.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDeck, serializeDeck } from '../admin/src/state/deck.js';
import { bodyToDoc, docToBody } from '../admin/src/markdown/bridge.js';
import { renderSlideBody } from '../admin/src/markdown/render.js';
import { BLUEPRINTS, uniquifySvgIds, collectIds } from '../admin/src/blocks/blueprints.js';
import { extractFences, META } from './gen-blueprints.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, '.agents/skills/reveal-slide-builder/templates');
let failures = 0;
const ok = (cond, msg) => { if (!cond) { failures += 1; console.error(`✖ ${msg}`); } };

/** Controleert één deck-bron: deck-roundtrip, brug per slide, geen lege regels in html-blokken. */
function checkDeck(src, where) {
  const deck = parseDeck(src);
  ok(serializeDeck(deck) === src, `${where}: deck-roundtrip niet byte-identiek`);
  deck.slides.forEach((slide, i) => {
    const at = `${where} slide ${i + 1}`;
    ok(docToBody(bodyToDoc(slide.body)) === slide.body, `${at}: brug niet byte-identiek`);
    for (const b of bodyToDoc(slide.body).content) {
      if (b.type === 'htmlBlock') ok(!/\n[ \t]*\n/.test(b.attrs.html), `${at}: lege regel in html-/svg-blok`);
    }
  });
  return deck;
}

/* ---- slides.md ---- */
const slidesSrc = fs.readFileSync(path.join(dir, 'slides.md'), 'utf8');
const deck = checkDeck(slidesSrc, 'slides.md');
const all = deck.slides.map((s) => s.attrs + s.body).join('\n');

// Alle klassen/data-attributen uit de <!-- .slide -->-comments overleven (parse → serialize).
for (const m of slidesSrc.matchAll(/<!-- \.slide:[^>]*-->/g)) ok(serializeDeck(deck).includes(m[0]), `slide-attributen verdwenen: ${m[0]}`);
for (const needle of ['slide-hero-scrim', 'scrim-card__panel', 'slide-split-bleed', 'split-media', 'split-text', 'slide-invert',
  'data-auto-animate', 'step-map', 'context-strip', 'spotlight-stage', 'evidence-stage', 'draw-path', 'strike-replace', 'callout-pop', 'data-id="footer"']) {
  ok(all.includes(needle), `sjabloon mist ${needle}`);
  ok(serializeDeck(deck).includes(needle), `${needle} overleeft de round-trip niet`);
}
ok(deck.slides.some((s) => s.attrsData['data-auto-animate'] === ''), 'data-auto-animate zonder waarde blijft behouden');
// Codefence met regelstappen en de bijbehorende .element-comment
const codeSlide = deck.slides.find((s) => /```javascript \[1-2\|4-6\]/.test(s.body));
ok(!!codeSlide, 'code-fence [1-2|4-6] aanwezig');
if (codeSlide) {
  const blocks = bodyToDoc(codeSlide.body).content;
  const code = blocks.find((b) => b.type === 'codeBlock');
  ok(code && code.attrs.highlight === '1-2|4-6' && code.attrs.lang === 'javascript', 'fence-info [1-2|4-6] geparsed');
  const comment = blocks.find((b) => b.type === 'commentBlock' && /code-lg/.test(b.attrs.comment));
  ok(comment && comment.attrs.tight === true, '.element code-lg staat strak onder de fence (tight)');
  ok(/<pre[^>]*class="code-lg"/.test(renderSlideBody(codeSlide.body)), 'preview zet code-lg op de <pre>');
}

/* ---- svg-blueprints.md ---- */
const bpSrc = fs.readFileSync(path.join(dir, 'svg-blueprints.md'), 'utf8');
const fences = extractFences(bpSrc);
ok(fences.length === 5, `5 blueprints verwacht, ${fences.length} gevonden`);
fences.forEach((f, i) => {
  const d = checkDeck(f, `blueprint ${i + 1} (${META[i] && META[i].id})`);
  ok(/<svg[^\n]*>\n/.test(f) || /step-map/.test(f), `blueprint ${i + 1}: <svg …> staat op één regel`);
  // data-*/class-attributen blijven behouden in de serialisatie
  const attrsBefore = [...f.matchAll(/\s(data-[a-z-]+|class)="[^"]*"/g)].length;
  const attrsAfter = [...serializeDeck(d).matchAll(/\s(data-[a-z-]+|class)="[^"]*"/g)].length;
  ok(attrsBefore === attrsAfter, `blueprint ${i + 1}: attributen verdwenen`);
});
// Drift-bewaking: de gebundelde data gelijk aan het skill-bestand.
ok(BLUEPRINTS.length === 5, 'BLUEPRINTS bevat 5 items');
BLUEPRINTS.forEach((bp, i) => ok(bp.slides.join('\n\n---\n\n') === fences[i], `blueprint-data.js wijkt af van svg-blueprints.md (${bp.id}); draai node scripts/gen-blueprints.js`));
ok(BLUEPRINTS.find((b) => b.id === 'stack').slides.length === 2, 'stack-zoom is een paar van twee slides');

/* ---- svg-id's uniek maken ---- */
{
  const svg = BLUEPRINTS[0].slides[0];
  const taken = collectIds(svg);
  const again = uniquifySvgIds(svg, taken);
  const ids = [...again.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ok(new Set(ids).size === ids.length && ids.every((id) => /-2$/.test(id)), 'uniquifySvgIds hernoemt alle id\'s');
  ok(/aria-labelledby="pf-t-2 pf-d-2"/.test(again) && /url\(#pf-pijl-2\)/.test(again), 'verwijzingen (aria-labelledby, url(#…)) volgen de nieuwe id\'s');
  ok(again.includes('data-fragment-index="1"'), 'data-attributen blijven behouden');
}

console.log(failures ? `✖ test:templates: ${failures} fout(en)` : '✔ test:templates geslaagd (slides.md + 5 blueprints).');
process.exit(failures ? 1 : 0);
