/**
 * Rendert een slide-body (Markdown + HTML) naar reveal.js-HTML.
 * Wordt gebruikt door de LivePreviewController (in-memory Reveal) en de
 * slide-sorter-miniaturen.
 */
import { md } from './md.js';
import { annotate as annotateHtml } from '../blocks/html-tree.js';

const escapeAttr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const BLOCK_OPEN = new Set(['hr', 'heading_open', 'paragraph_open', 'bullet_list_open', 'ordered_list_open', 'blockquote_open']);

/**
 * Rendert de body van één slide naar HTML (zonder <section>).
 *
 * Met `{ annotate: true }` (alleen live preview) krijgt elk top-level blok
 * `data-bi="N"` (N = index in `bodyToDoc(body).content`, exact dezelfde telling
 * als de ProseMirror-brug) en elk element binnen een HTML-blok bovendien
 * `data-bp="0.2.1"` (pad). Zo kan een klik op het canvas een blok én het
 * geneste onderdeel terugvinden.
 */
export function renderSlideBody(body, { annotate = false } = {}) {
  const env = {};
  const tokens = md.parse(body || '', env);
  applyStandaloneElementComments(tokens);
  if (!annotate) return md.renderer.render(tokens, md.options, env);
  let n = 0;
  for (let ti = 0; ti < tokens.length; ti += 1) {
    const t = tokens[ti];
    if (t.type === 'list_item_open') {
      // `- item <!-- .element: class="fragment" -->`: reveal.js past de comment toe op het
      // ouder-element: de <li> in een strakke lijst, de <p> in een losse lijst.
      const p = tokens[ti + 1];
      if (p && p.type === 'paragraph_open') applyElementComment(p.hidden ? t : p, tokens[ti + 2]);
    }
    if (t.level !== 0) continue;
    if (t.type === 'html_block') {
      t.content = annotateHtml(t.content, n);
      n += 1;
    } else if (t.type === 'fence' || t.type === 'code_block') {
      t.meta = { ...(t.meta || {}), bi: n };
      n += 1;
    } else if (BLOCK_OPEN.has(t.type)) {
      t.attrSet('data-bi', String(n));
      n += 1;
      if (t.type === 'heading_open' || t.type === 'paragraph_open') applyElementComment(t, tokens[ti + 1]);
    }
  }
  return md.renderer.render(tokens, md.options, env);
}

/**
 * Een losse `<!-- .element: … -->` direct onder een codeblok geldt (net als in reveal.js)
 * voor dat blok: de attributen komen op de `<pre>`, zodat bijv. `class="code-lg"` zichtbaar is.
 */
function applyStandaloneElementComments(tokens) {
  for (let i = 1; i < tokens.length; i += 1) {
    const t = tokens[i];
    const prev = tokens[i - 1];
    if (t.type !== 'html_block' || t.level !== 0 || prev.type !== 'fence') continue;
    const m = /^\s*<!--\s*\.element:\s*([\s\S]*?)-->\s*$/.exec(t.content);
    if (!m || !prev.map || !t.map || t.map[0] !== prev.map[1]) continue;
    const re = /([A-Za-z_:][-\w:.]*)\s*=\s*"([^"]*)"/g;
    let a;
    prev.meta = prev.meta || {};
    prev.meta.preAttrs = prev.meta.preAttrs || [];
    while ((a = re.exec(m[1]))) prev.meta.preAttrs.push([a[1], a[2]]);
  }
}

/**
 * Emuleert de reveal.js markdown-plugin: `<!-- .element: class="fragment" -->`
 * aan het eind van een kop/alinea geldt voor dat element.
 */
function applyElementComment(open, inline) {
  const kids = inline && inline.children;
  if (!kids || !kids.length) return;
  const last = kids[kids.length - 1];
  const m = last.type === 'html_inline' && /^<!--\s*\.element:\s*([\s\S]*?)-->$/.exec(last.content);
  if (!m) return;
  const re = /([A-Za-z_:][-\w:.]*)\s*=\s*"([^"]*)"/g;
  let a;
  while ((a = re.exec(m[1]))) {
    if (a[1] === 'class') open.attrJoin('class', a[2]);
    else open.attrSet(a[1], a[2]);
  }
  kids.pop();
  const prev = kids[kids.length - 1];
  if (prev && prev.type === 'text' && prev.content.trim() === '') kids.pop();
}

/* ------------------------------------------------- asset-overrides (preview) --- */

/**
 * In-memory vervangers voor relatieve asset-paden: een net geplakte afbeelding staat
 * (nog) niet op de server maar als blob-URL. Zo tonen preview, miniaturen en editor hem meteen.
 */
const overrides = new Map();
export const normalizeAssetPath = (p) => String(p || '').trim().replace(/^(?:\.\/)+/, '');

export function setAssetOverride(relPath, url) {
  const key = normalizeAssetPath(relPath);
  if (!key) return;
  const prev = overrides.get(key);
  if (prev && prev !== url && prev.startsWith('blob:')) { try { URL.revokeObjectURL(prev); } catch { /* geen DOM */ } }
  overrides.set(key, url);
}
export function getAssetOverride(relPath) { return overrides.get(normalizeAssetPath(relPath)) || null; }
export function hasAssetOverride(relPath) { return overrides.has(normalizeAssetPath(relPath)); }
export function clearAssetOverrides() {
  for (const url of overrides.values()) if (url.startsWith('blob:')) { try { URL.revokeObjectURL(url); } catch { /* geen DOM */ } }
  overrides.clear();
}

const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|\/|#|data:)/i;

/** Maakt relatieve `src`/`data-src`/`poster`-paden absoluut t.o.v. `base` (alleen voor preview/miniaturen). */
export function resolveAssets(html, base) {
  if (!base && !overrides.size) return html;
  return html.replace(/(\s(?:src|data-src|poster|data-background-image)=")(?!(?:[a-z][a-z0-9+.-]*:|\/|#|data:))([^"]+)"/gi, (m, pre, url) => {
    const over = overrides.get(normalizeAssetPath(url));
    return `${pre}${over || `${base}${normalizeAssetPath(url)}`}"`;
  });
}

/** Relatief achtergrondpad → absoluut t.o.v. `base` (alleen voor preview/miniaturen). */
export function resolveBackground(url, base) {
  if (!url || ABSOLUTE.test(url)) return url;
  const over = overrides.get(normalizeAssetPath(url));
  if (over) return over;
  return base ? `${base}${normalizeAssetPath(url)}` : url;
}

/** Zet de `<!-- .slide: ... -->`-attributen om naar HTML-attributen. */
export function slideAttrsToHtml(slide, base = '') {
  const attrs = slide.attrsData || {};
  return Object.entries(attrs)
    .map(([key, raw]) => {
      const value = key === 'data-background-image' ? resolveBackground(raw, base) : raw;
      return value === '' ? key : `${key}="${escapeAttr(value)}"`;
    })
    .join(' ');
}

/**
 * Bouwt de volledige `<div class="slides">`-inhoud voor een Deck.
 * Horizontale slides worden top-level <section>; opeenvolgende verticale
 * slides (kind === 'vertical') worden in een wrapper-<section> gegroepeerd —
 * exact zoals de reveal.js markdown-plugin dat doet.
 */
export function deckToSlidesHtml(deck) {
  const groups = [];
  for (const slide of deck.slides) {
    if (slide.kind === 'vertical' && groups.length) groups[groups.length - 1].push(slide);
    else groups.push([slide]);
  }

  return groups
    .map((group) => {
      if (group.length === 1) {
        const s = group[0];
        return `<section ${slideAttrsToHtml(s)}>${renderSlideBody(s.body)}</section>`;
      }
      const inner = group
        .map((s) => `<section ${slideAttrsToHtml(s)}>${renderSlideBody(s.body)}</section>`)
        .join('\n');
      return `<section>\n${inner}\n</section>`;
    })
    .join('\n');
}

/** Eenvoudige platte tekst uit een slide-body (voor de sorter-miniatuur). */
export function slideToPlainText(slide) {
  return md
    .render(slide.body || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
