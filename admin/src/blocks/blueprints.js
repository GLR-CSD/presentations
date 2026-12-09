/**
 * De 5 GLR SVG-blueprints (Assertion-Evidence-diagrammen) voor de Studio.
 *
 * De bron staat in `.agents/skills/reveal-slide-builder/templates/svg-blueprints.md`;
 * `blueprint-data.js` wordt daaruit gegenereerd (`node scripts/gen-blueprints.js`) en
 * `scripts/test-templates.js` bewaakt dat ze gelijk blijven.
 *
 * Afspraak (zie het skill-bestand): de opening-tag `<svg …>` staat op één regel en er staan
 * GEEN lege regels in een html/svg-blok. Een lege regel breekt het blok in markdown-it af, en
 * ingesprongen regels erna worden dan een codeblok.
 */
import { BLUEPRINT_DATA } from './blueprint-data.js';

export const BLUEPRINTS = BLUEPRINT_DATA;

const ID_ATTR = /(\sid=")([^"]+)(")/g;
const REF_ATTRS = ['aria-labelledby', 'aria-describedby'];

/** Alle `id="…"`-waarden in een stuk tekst (documentbreed unieke ids). */
export function collectIds(text) {
  const ids = new Set();
  for (const m of String(text || '').matchAll(ID_ATTR)) ids.add(m[2]);
  return ids;
}

/**
 * Hernoemt de ids in `html` die al in `taken` voorkomen (`pf-t` → `pf-t-2`) en past alle
 * verwijzingen consistent aan: `url(#id)`, `href="#id"` en de tokens van `aria-labelledby`.
 * `taken` wordt aangevuld met de uiteindelijke ids, zodat een volgende aanroep ze ook mijdt.
 * `data-id` blijft ongemoeid (die moet juist gelijk blijven voor Magic Move).
 */
export function uniquifySvgIds(html, taken = new Set()) {
  const rename = new Map();
  const own = collectIds(html);
  for (const id of own) {
    if (!taken.has(id)) continue;
    let n = 2;
    while (taken.has(`${id}-${n}`) || own.has(`${id}-${n}`)) n += 1;
    rename.set(id, `${id}-${n}`);
  }
  let out = String(html);
  if (rename.size) {
    out = out.replace(ID_ATTR, (m, a, id, c) => `${a}${rename.get(id) || id}${c}`);
    out = out.replace(/url\(#([^)\s]+)\)/g, (m, id) => `url(#${rename.get(id) || id})`);
    out = out.replace(/(\s(?:xlink:)?href=")#([^"]+)"/g, (m, a, id) => `${a}#${rename.get(id) || id}"`);
    for (const attr of REF_ATTRS) {
      out = out.replace(new RegExp(`(\\s${attr}=")([^"]*)"`, 'g'), (m, a, list) => `${a}${list.split(/\s+/).map((t) => rename.get(t) || t).join(' ')}"`);
    }
  }
  for (const id of collectIds(out)) taken.add(id);
  return out;
}

const pad2 = (n) => String(n).padStart(2, '0');

/**
 * De slides (Markdown, inclusief eventuele `<!-- .slide: -->`) van één blueprint, met
 * footertekst en paginanummers ingevuld en svg-ids uniek t.o.v. `existingText`.
 * @returns {string[]}
 */
export function blueprintSlides(id, { number = 1, footerText = 'Vak · Onderwerp', existingText = '' } = {}) {
  const bp = BLUEPRINTS.find((b) => b.id === id);
  if (!bp) return [];
  const taken = collectIds(existingText);
  return bp.slides.map((slide, i) => {
    const filled = slide
      .replace(/(<div class="footer"[^>]*><span>)[^<]*(<\/span><span class="num">)\d+(<\/span>)/, (m, a, b, c) => `${a}${footerText}${b}${pad2(number + i)}${c}`);
    return uniquifySvgIds(filled, taken);
  });
}

/**
 * Het diagram van een blueprint als los blok (voor het blokkeuzemenu): het `<svg>`-element, of
 * voor de gelaagde architectuur (die geen svg heeft) de `.step-map`. Ids uniek t.o.v. `existingText`.
 */
export function blueprintSvg(id, { existingText = '' } = {}) {
  const bp = BLUEPRINTS.find((b) => b.id === id);
  if (!bp) return '';
  for (const slide of bp.slides) {
    const m = /<svg\b[\s\S]*?<\/svg>/.exec(slide) || /<div class="step-map"[\s\S]*?\n<\/div>/.exec(slide);
    if (m) return uniquifySvgIds(m[0], collectIds(existingText));
  }
  return '';
}
