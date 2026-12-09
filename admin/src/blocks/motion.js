/**
 * Epistemische beweging: Auto-Animate ("Magic Move") en de toegestane fragmentstijlen.
 *
 * Beweging dient begrip (herkennen wat dezelfde zaak blijft, aandacht sturen), nooit decoratie:
 * er is bewust geen bounce, spin, zoom of vlieg-in. Zie skill `educational-presentation-nl` v1.4.0.
 */
import * as T from './html-tree.js';
import { bodyToDoc, docToBody, blockToMarkdown } from '../markdown/bridge.js';
import { serializeSlideAttrs } from '../state/deck.js';
import { collectIds, uniquifySvgIds } from './blueprints.js';

/** Klassen die een fragment zijn eigen epistemische stijl geven. */
export const FRAGMENT_STYLES = ['spotlight', 'draw-path', 'strike-replace', 'callout-pop'];
/** Alles wat de Studio aanbiedt bij "Verschijnen": geen decoratieve opties. */
export const EPISTEMIC_FRAGMENTS = ['fragment', ...FRAGMENT_STYLES];

const ID_RE = /\sdata-id="([^"]*)"/g;
const pad2 = (n) => String(n).padStart(2, '0');

/** Alle `data-id`-waarden in een body (HTML-attribuut én `.element`-comment). */
export function collectDataIds(body) {
  const ids = new Set();
  for (const m of String(body || '').matchAll(ID_RE)) ids.add(m[1]);
  return ids;
}

const SKIP_CLASS = new Set(['row', 'col', 'fragment', 'footer']);

function slugFor(el, taken) {
  const cls = T.classesOf(el).find((c) => !SKIP_CLASS.has(c) && /^[a-z][a-z0-9-]*$/.test(c));
  const base = cls || el.tag.replace(/[^a-z0-9]/g, '') || 'blok';
  return unique(base, taken);
}

function unique(base, taken) {
  let id = base;
  let n = 2;
  while (taken.has(id)) { id = `${base}-${n}`; n += 1; }
  taken.add(id);
  return id;
}

/** Zet `data-id` op de hoofdkop, de footer en de root van elk ander top-level html-blok (nooit dubbel). */
export function assignDataIds(body) {
  const taken = collectDataIds(body);
  const doc = bodyToDoc(body || '');
  let titleDone = false;
  const content = doc.content.map((node) => {
    if (node.type === 'heading' && node.attrs.level <= 2 && !titleDone) {
      titleDone = true;
      const md = blockToMarkdown(node);
      if (/data-id\s*=/.test(md)) return node;
      const id = unique('title', taken);
      const m = /^([\s\S]*?)<!--\s*\.element:\s*([\s\S]*?)-->\s*$/.exec(md);
      const next = m
        ? `${m[1]}<!-- .element: ${m[2].trim()} data-id="${id}" -->`
        : `${md} <!-- .element: data-id="${id}" -->`;
      return bodyToDoc(next).content[0] || node;
    }
    if (node.type !== 'htmlBlock') return node;
    let html = node.attrs.html;
    // Van achter naar voren, zodat de offsets van eerdere elementen geldig blijven.
    const roots = T.elementChildren(T.parse(html));
    for (let i = roots.length - 1; i >= 0; i -= 1) {
      const el = roots[i];
      if (T.hasAttr(el, 'data-id')) continue;
      const isHeading = /^h[12]$/.test(el.tag);
      if (isHeading) { if (titleDone) continue; titleDone = true; }
      const id = T.hasClass(el, 'footer') ? (taken.has('footer') ? unique('footer', taken) : (taken.add('footer'), 'footer'))
        : isHeading ? unique('title', taken) : slugFor(el, taken);
      html = T.setAttr(html, el, 'data-id', id);
      // Offsets van de overgebleven (eerdere) wortels blijven geldig: er is alleen achter hen ingevoegd.
    }
    return { ...node, attrs: { ...node.attrs, html } };
  });
  return docToBody({ type: 'doc', content });
}

export const isAutoAnimate = (attrs) => !!attrs && Object.prototype.hasOwnProperty.call(attrs, 'data-auto-animate');

/**
 * Dupliceert slide `index` direct erna als tweede stap van een Auto-Animate: beide slides krijgen
 * `data-auto-animate` en dezelfde unieke `data-id`'s (hoofdkop, blokken en `data-id="footer"`).
 * De kloon krijgt uniek gemaakte svg-id's (Reveal houdt alle slides in één document) en een eigen paginanummer.
 * @param {object} deck  Deck uit `parseDeck`
 * @returns {object|null} de nieuwe slide
 */
export function prepareMagicMove(deck, index) {
  const slide = deck.slides[index];
  if (!slide) return null;

  const body = assignDataIds(slide.body);
  const attrsObj = { ...slide.attrsData, 'data-auto-animate': '' };
  const attrs = serializeSlideAttrs(attrsObj);
  if (!slide.attrs && attrs && slide.gap1 === '') slide.gap1 = '\n\n';
  slide.setBody(body);
  slide.setAttrs(attrs);

  let cloneBody = uniquifySvgIds(body, collectIds(body));
  cloneBody = cloneBody.replace(/(<span class="num">)\d+(<\/span>)/, (m, a, b) => `${a}${pad2(index + 2)}${b}`);
  const raw = slide.lead + attrs + slide.gap1 + cloneBody + slide.gap2 + slide.note;
  return deck.insertSlide(index + 1, { vertical: slide.kind === 'vertical', body: raw });
}

/* ------------------------------------------------------ stapsgewijze regel-focus --- */

const STEP = '\\d+(?:-\\d+)?(?:,\\d+(?:-\\d+)?)*';
/** reveal.js line-numbers: `1-3|5-8` = eerst regel 1–3, dan 5–8. */
export const LINE_STEPS_RE = new RegExp(`^${STEP}(?:\\|${STEP})*$`);

/** Geeft een Nederlandse foutmelding, of '' als de invoer geldig (of leeg) is. */
export function validateLineSteps(value) {
  const v = String(value == null ? '' : value).trim();
  if (v === '') return '';
  if (!LINE_STEPS_RE.test(v)) return 'Gebruik regelnummers en bereiken gescheiden door | (bijv. 1-3|5-8).';
  for (const m of v.matchAll(/(\d+)-(\d+)/g)) if (Number(m[1]) > Number(m[2])) return `Het bereik ${m[0]} loopt achteruit.`;
  if (/(?:^|[|,-])0(?!\d)/.test(v)) return 'Regelnummers beginnen bij 1.';
  return '';
}
