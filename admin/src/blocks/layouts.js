/**
 * Layout-modus van een slide: Standaard, Hero-scrim, Split-bleed of Dark pivot.
 *
 * Puur (geen DOM). `applyLayout()` herschrijft in één stap de slide-attributen én de body, zodat
 * de Studio er één Undo-stap van kan maken. De bouwstenen komen uit `shared/css/glr-theme.css`
 * (Fase 1) en de skill `reveal-slide-builder/templates/slides.md`.
 *
 * Afspraken:
 *  - Altijd eerst uitpakken: een bestaande `.split-text`/`.split-media`/`.scrim-card__panel` gaat
 *    eruit voordat de doelmodus wordt toegepast, zodat wrappers nooit nesten.
 *  - Binnen `.split-text` en `.scrim-card__panel` staat de HTML NIET ingesprongen: 4+ spaties
 *    worden in CommonMark een codeblok en spaties in `<pre><code>` zijn betekenisvol.
 *  - Geen lege regels in een html-blok (markdown-it breekt het blok daar af).
 */
import * as T from './html-tree.js';
import { bodyToDoc, docToBody, blockToMarkdown } from '../markdown/bridge.js';
import { mdTokens } from '../markdown/md.js';
import { headingOf } from '../pedagogy/phases.js';
import { assetTarget, roleForLayout } from '../pedagogy/visual-prompts.js';
import { HERO_SCRIM, SPLIT_BLEED, INVERT, slideClasses } from '../pedagogy/visuals.js';

export const LAYOUT_CLASSES = [
  HERO_SCRIM, 'scrim-left', 'scrim-bottom', 'scrim-card', 'at-right', 'at-bottom',
  SPLIT_BLEED, 'split-image-right', 'split-image-left', 'split-60', 'split-40',
  INVERT, 'dark', 'bleed',
];

export const LAYOUT_MODES = ['standard', 'scrim', 'split', 'invert'];

/** Afmetingen (px) van `.split-media` per verhouding, bij 720 px hoogte. */
const SPLIT_SIZE = { 50: [640, 720], 60: [768, 720], 40: [512, 720] };

/** Naam die de Studio zelf aan een nog ontbrekend beeld geeft (`assets/NN-<rol>-<onderwerp>.png`). */
const AUTO_NAME = /^assets\/\d{2,}-(?:hook|split|context|invert|transfer|illustratie)-[a-z0-9-]+\.png$/;
export const isAutoWiredPath = (p) => AUTO_NAME.test(String(p || '').replace(/^(?:\.\/)+/, ''));

/**
 * Huidige layout van een slide.
 * @returns {{ mode:'standard'|'scrim'|'split'|'invert', variant:string, at:string, side:string, size:string }}
 */
export function detectLayout(attrs) {
  const c = slideClasses(attrs);
  if (c.includes(HERO_SCRIM)) {
    const variant = c.includes('scrim-card') ? 'card' : c.includes('scrim-bottom') ? 'bottom' : 'left';
    return { mode: 'scrim', variant, at: c.includes('at-bottom') ? 'bottom' : 'right', side: 'right', size: '50' };
  }
  if (c.includes(SPLIT_BLEED)) {
    return { mode: 'split', variant: 'left', at: 'right', side: c.includes('split-image-left') ? 'left' : 'right', size: c.includes('split-60') ? '60' : c.includes('split-40') ? '40' : '50' };
  }
  if (c.includes(INVERT) || c.includes('dark')) return { mode: 'invert', variant: 'left', at: 'right', side: 'right', size: '50' };
  return { mode: 'standard', variant: 'left', at: 'right', side: 'right', size: '50' };
}

/* ------------------------------------------------------------------- helpers --- */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const hasCls = (el, c) => T.hasClass(el, c);

/** Een regel-tekst zonder blokstructuur → inline HTML. */
const inlineHtml = (text) => mdTokens.renderInline(text);

/** `text <!-- .element: class="x" data-id="y" -->` → { text, attrs } (trailing comment van reveal). */
function splitElementComment(text) {
  const m = /^([\s\S]*?)\s*<!--\s*\.element:\s*([\s\S]*?)-->\s*$/.exec(text);
  if (!m) return { text, attrs: [] };
  const attrs = [];
  const re = /([A-Za-z_:][-\w:.]*)\s*=\s*"([^"]*)"/g;
  let a;
  while ((a = re.exec(m[2]))) attrs.push([a[1], a[2]]);
  return { text: m[1], attrs };
}

function attrString(attrs, baseClass = '') {
  const classes = [baseClass, ...attrs.filter(([k]) => k === 'class').map(([, v]) => v)].filter(Boolean).join(' ');
  const rest = attrs.filter(([k]) => k !== 'class').map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
  return `${classes ? ` class="${esc(classes)}"` : ''}${rest}`;
}

/** Een lege regel in een `<pre>` zou het html-blok afbreken: schrijf ze als `&#10;` (zelfde weergave). */
function protectPre(html) {
  return html.replace(/<pre\b[\s\S]*?<\/pre>/g, (pre) => {
    const lines = pre.split('\n');
    if (!lines.some((l) => l.trim() === '')) return pre;
    let out = '';
    lines.forEach((l, i) => {
      out += l;
      if (i < lines.length - 1) out += (l.trim() === '' || lines[i + 1].trim() === '') ? '&#10;' : '\n';
    });
    return out;
  });
}

/** Strip de gezamenlijke inspringing (alleen de kleinste, zodat relatieve inspringing blijft). */
function dedent(html) {
  const lines = html.split('\n');
  const min = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^[ \t]*/)[0].length));
  return Number.isFinite(min) && min > 0 ? lines.map((l) => l.slice(Math.min(min, l.match(/^[ \t]*/)[0].length))).join('\n') : html;
}

/** Een Markdown-blok → HTML-regel(s) zonder lege regels. `headingClass` krijgt de eerste h1/h2. */
function nodeToHtml(node, ctx) {
  switch (node.type) {
    case 'heading': {
      const { text, attrs } = splitElementComment(blockToMarkdown(node).replace(/^#+\s*/, ''));
      const lvl = node.attrs.level;
      const cls = lvl <= 2 && !ctx.titleDone ? ctx.headingClass : '';
      if (lvl <= 2) ctx.titleDone = true;
      return `<h${lvl}${attrString(attrs, cls)}>${inlineHtml(text)}</h${lvl}>`;
    }
    case 'paragraph': {
      const { text, attrs } = splitElementComment(blockToMarkdown(node));
      return `<p${attrString(attrs)}>${inlineHtml(text)}</p>`;
    }
    case 'hr': return '<hr>';
    case 'htmlBlock': return node.attrs.html;
    case 'commentBlock': return node.attrs.comment;
    default: return mdTokens.render(blockToMarkdown(node)).trim();
  }
}

const isFooterNode = (n) => {
  if (n.type !== 'htmlBlock') return false;
  const kids = T.elementChildren(T.parse(n.attrs.html));
  return kids.length === 1 && hasCls(kids[0], 'footer');
};

/** Een eenvoudige kop, alinea of codeblok terug naar Markdown (anders blijft het HTML). */
function htmlRootToNodes(html) {
  const kids = T.elementChildren(T.parse(html));
  if (kids.length === 1) {
    const el = kids[0];
    const inner = T.innerHtml(html, el);
    const plain = !/[<&]/.test(inner) && inner.trim() !== '';
    const classes = T.classesOf(el);
    const other = el.attrs.filter((a) => a.lname !== 'class');
    if (plain && el.tag === 'h2' && classes.every((c) => c === 'title' || c === 'title--sm')) {
      const extra = other.length ? ` <!-- .element: ${other.map((a) => `${a.name}="${a.value == null ? '' : a.value}"`).join(' ')} -->` : '';
      return [{ type: 'heading', attrs: { level: 2 }, content: [{ type: 'text', text: inner.trim() + extra }] }];
    }
    if (plain && el.tag === 'p' && el.attrs.length === 0) return [{ type: 'paragraph', content: [{ type: 'text', text: inner.trim() }] }];
    if (el.tag === 'pre' && el.attrs.length === 0) {
      const code = T.elementChildren(el);
      if (code.length === 1 && code[0].tag === 'code' && code[0].attrs.every((a) => a.lname === 'class' || a.lname === 'data-line-numbers')) {
        const lang = (T.classesOf(code[0]).find((c) => c.startsWith('language-')) || '').slice(9);
        const highlight = T.getAttr(code[0], 'data-line-numbers') || '';
        const text = T.rawTextOf(html, code[0]).replace(/\n$/, '');
        return [{ type: 'codeBlock', attrs: { lang, highlight }, content: [{ type: 'text', text }] }];
      }
    }
  }
  return [{ type: 'htmlBlock', attrs: { html } }];
}

/** Splitst HTML in één blok per root-element; comments en losse tekst blijven op hun plek. */
function explode(html) {
  const out = [];
  for (const c of T.parse(html).children) {
    const raw = html.slice(c.start, c.end);
    if (c.type === 'el') out.push(...htmlRootToNodes(raw));
    else if (c.type === 'comment') out.push({ type: 'commentBlock', attrs: { comment: raw.trim() } });
    else if (raw.trim()) out.push({ type: 'paragraph', content: [{ type: 'text', text: raw.trim() }] });
  }
  return out.length ? out : [{ type: 'htmlBlock', attrs: { html: html.trim() } }];
}

/* ------------------------------------------------------------ uitpakken (stap 1) --- */

/**
 * Haalt `.split-text`, `.split-media` en `.scrim-card__panel` uit de body. De inhoud van de tekstvlakken
 * komt als gewone blokken terug; het mediabeeld wordt apart teruggegeven.
 * @returns {{ nodes: object[], media: null|{ src:string, alt:string, width:string, height:string, style:string, html:string } }}
 */
export function unwrapLayout(body) {
  const nodes = [];
  let media = null;
  for (const node of bodyToDoc(body || '').content) {
    if (node.type !== 'htmlBlock') { nodes.push(node); continue; }
    const html = node.attrs.html;
    const root = T.parse(html);
    const wrapper = T.elementChildren(root).some((el) => hasCls(el, 'split-text') || hasCls(el, 'split-media') || hasCls(el, 'scrim-card__panel'));
    if (!wrapper) { nodes.push(node); continue; }
    let leftover = '';
    for (const child of root.children) {
      if (child.type !== 'el') { leftover += html.slice(child.start, child.end); continue; }
      if (hasCls(child, 'split-text') || hasCls(child, 'scrim-card__panel')) {
        nodes.push(...explode(dedent(T.innerHtml(html, child).replace(/^\n+|\s+$/g, ''))));
      } else if (hasCls(child, 'split-media')) {
        let img = null;
        T.walk(child, (el) => { if (!img && el.tag === 'img') img = el; return !img; });
        if (img) {
          const g = (n) => T.getAttr(img, n) || '';
          media = { src: g('src'), alt: g('alt'), width: g('width'), height: g('height'), style: g('style'), html: html.slice(img.start, img.end) };
        }
      } else leftover += html.slice(child.start, child.end);
    }
    if (leftover.trim()) nodes.push({ type: 'htmlBlock', attrs: { html: leftover.trim() } });
  }
  return { nodes, media };
}

/** Eerste losse afbeelding in de flow (alleen een blok dat niets anders is dan die afbeelding). */
function takeFlowImage(nodes) {
  for (let i = 0; i < nodes.length; i += 1) {
    const n = nodes[i];
    if (n.type === 'paragraph' && n.content && n.content.length === 1 && n.content[0].type === 'image') {
      const im = n.content[0].attrs;
      nodes.splice(i, 1);
      return { src: im.src, alt: im.alt || '', width: '', height: '', style: '', html: '' };
    }
    if (n.type === 'htmlBlock') {
      const kids = T.elementChildren(T.parse(n.attrs.html));
      if (kids.length === 1 && (kids[0].tag === 'figure' || kids[0].tag === 'img')) {
        let img = kids[0].tag === 'img' ? kids[0] : null;
        if (!img) T.walk(kids[0], (el) => { if (!img && el.tag === 'img') img = el; return !img; });
        if (img) {
          const g = (name) => T.getAttr(img, name) || '';
          nodes.splice(i, 1);
          return { src: g('src'), alt: g('alt'), width: g('width'), height: g('height'), style: g('style'), html: '' };
        }
      }
    }
  }
  return null;
}

const mediaHtml = (m, size) => {
  const [w, h] = SPLIT_SIZE[size] || SPLIT_SIZE[50];
  const style = m.style ? ` style="${esc(m.style)}"` : '';
  return `<div class="split-media"><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="${m.width || w}" height="${m.height || h}"${style}></div>`;
};

/* ------------------------------------------------------------------ beeldplek --- */

/**
 * Lege beeldplek van de layout: een hero-scrim-achtergrond of een `.split-media`-beeld met een
 * auto-benoemd pad waarvan het bestand nog ontbreekt. Een gekozen beeld hoort dáár te landen,
 * niet als extra figuur in de tekst.
 * @param {{ attrs?:object, body?:string }} slide  `attrs` = attrsData
 * @param {(path:string)=>boolean} [isMissing]  standaard: elk auto-benoemd pad ontbreekt
 * @returns {null|{ kind:'background'|'split', path:string }}
 */
export function slotOf(slide, isMissing = () => true) {
  const attrs = (slide && slide.attrs) || {};
  const classes = slideClasses(attrs);
  const pending = (p) => isAutoWiredPath(p) && isMissing(String(p).replace(/^(?:\.\/)+/, ''));
  const bg = attrs['data-background-image'] || '';
  if (classes.includes(HERO_SCRIM) && bg && pending(bg)) return { kind: 'background', path: bg };
  if (classes.includes(SPLIT_BLEED)) {
    const { media } = unwrapLayout((slide && slide.body) || '');
    if (media && media.src && pending(media.src)) return { kind: 'split', path: media.src };
  }
  return null;
}

/** Staat er een losse afbeelding in de tekst die de beeldplek kan vullen? (alleen lezen) */
export function hasFlowImage(body) {
  return !!takeFlowImage(unwrapLayout(body || '').nodes);
}

/* ----------------------------------------------------------------- toepassen --- */

/**
 * @param {{ attrs: object, body: string }} slide  `attrs` = `attrsData`-object (wordt niet gemuteerd)
 * @param {'standard'|'scrim'|'split'|'invert'} mode
 * @param {{ variant?:'left'|'bottom'|'card', at?:'right'|'bottom', side?:'right'|'left', size?:'50'|'60'|'40' }} opts
 * @param {{ number?:number, isMissing?:(path:string)=>boolean }} env  `number` = 1-gebaseerd slidenummer;
 *   `isMissing` zegt of een auto-benoemd pad nog geen bestand heeft (standaard: ja).
 * @returns {{ attrs: object, body: string }}
 */
export function applyLayout(slide, mode, opts = {}, env = {}) {
  const number = env.number || 1;
  const isMissing = env.isMissing || (() => true);
  const old = { ...(slide.attrs || {}) };
  const heading = headingOf(slide.body || '');

  /* 1. altijd eerst uitpakken */
  const { nodes, media: oldMedia } = unwrapLayout(slide.body);
  const footerIdx = nodes.findIndex(isFooterNode);
  const footer = footerIdx >= 0 ? nodes.splice(footerIdx, 1)[0] : null;

  /* 2. attributen opschonen */
  const attrs = { ...old };
  const classes = slideClasses(attrs).filter((c) => !LAYOUT_CLASSES.includes(c));
  if (attrs['data-background-color'] === '#111111') delete attrs['data-background-color'];
  const bg = attrs['data-background-image'] || '';
  const bgPending = !!bg && isAutoWiredPath(bg) && isMissing(bg.replace(/^(?:\.\/)+/, ''));
  const bgReal = !!bg && !bgPending;
  const mediaPending = !!oldMedia && isAutoWiredPath(oldMedia.src) && isMissing(oldMedia.src.replace(/^(?:\.\/)+/, ''));

  const dropAutoBackground = () => {
    delete attrs['data-background-image'];
    if (attrs['data-background-size'] === 'cover') delete attrs['data-background-size'];
  };

  let outNodes = nodes;
  let media = oldMedia && !mediaPending ? oldMedia : null; // een echt beeld uit `.split-media` blijft behouden

  const wantClasses = [];
  const o = { variant: opts.variant || 'left', at: opts.at || 'right', side: opts.side || 'right', size: opts.size || '50' };

  if (mode === 'scrim') {
    const variant = ['left', 'bottom', 'card'].includes(o.variant) ? o.variant : 'left';
    wantClasses.push(HERO_SCRIM, `scrim-${variant}`);
    if (variant === 'card') wantClasses.push(o.at === 'bottom' ? 'at-bottom' : 'at-right');
    // Achtergrond: bestaand beeld behouden; anders het beeld uit het split-vlak/de flow; anders een pending pad.
    if (!bg) {
      const flow = media || takeFlowImage(outNodes);
      if (flow && flow.src) { attrs['data-background-image'] = flow.src; media = null; } else {
        attrs['data-background-image'] = assetTarget(number, roleForLayout(`scrim-${variant}`), heading);
      }
      attrs['data-background-size'] = 'cover';
    } else if (bgPending) {
      // De achtergrond is nog leeg: een echt beeld op de slide (split-vlak of losse afbeelding) vult hem.
      // Anders hoort het auto-benoemde pad bij de rol van de nieuwe variant.
      const flow = media || takeFlowImage(outNodes);
      attrs['data-background-image'] = flow && flow.src ? flow.src : assetTarget(number, roleForLayout(`scrim-${variant}`), heading);
      if (!attrs['data-background-size']) attrs['data-background-size'] = 'cover';
    }
    media = null;
    if (variant === 'card') {
      const ctx = { headingClass: 'title title--sm', titleDone: false };
      const inner = protectPre(outNodes.map((n) => nodeToHtml(n, ctx)).join('\n'));
      outNodes = inner.trim() ? [{ type: 'htmlBlock', attrs: { html: `<div class="scrim-card__panel">\n${inner}\n</div>` } }] : [];
    }
  } else if (mode === 'split') {
    const side = o.side === 'left' ? 'left' : 'right';
    const size = ['50', '60', '40'].includes(String(o.size)) ? String(o.size) : '50';
    wantClasses.push(SPLIT_BLEED, `split-image-${side}`);
    if (size !== '50') wantClasses.push(`split-${size}`);
    // Beeld: echt beeld uit `.split-media`, echte achtergrond, een losse afbeelding in de flow, anders pending.
    if (!media && bgReal) media = { src: bg, alt: '', width: '', height: '', style: '', html: '' };
    // Ook bij een leeg split-vlak gaat een losse afbeelding op de slide naar het split-vlak.
    if (!media) media = takeFlowImage(outNodes);
    // De achtergrond is nu het split-beeld (echt) of een weggegooid placeholder-pad (pending).
    if (bg) { delete attrs['data-background-image']; delete attrs['data-background-size']; }
    const pendingSrc = assetTarget(number, 'split', heading);
    if (!media) {
      media = mediaPending
        ? { ...oldMedia, src: pendingSrc } // alt en focuspunt van de docent blijven, pad volgt het nieuwe nummer
        : { src: pendingSrc, alt: heading ? `Beeld bij: ${heading}` : 'Beschrijf wat het beeld laat zien', width: '', height: '', style: '' };
    }
    const ctx = { headingClass: 'title', titleDone: false };
    const parts = outNodes.map((n) => nodeToHtml(n, ctx));
    if (footer) parts.push(footer.attrs.html);
    const text = `<div class="split-text">\n${parts.join('\n')}\n</div>`;
    outNodes = [{ type: 'htmlBlock', attrs: { html: protectPre(`${text}\n${mediaHtml(media, size)}`) } }];
    return finish(attrs, classes, wantClasses, outNodes, null);
  } else if (mode === 'invert') {
    wantClasses.push(INVERT);
    if (bgPending) dropAutoBackground();
  } else {
    // standaard
    if (bgPending) dropAutoBackground();
    if (media) {
      const alt = esc(media.alt);
      outNodes.push({ type: 'htmlBlock', attrs: { html: `<figure class="img-auto"><img src="${esc(media.src)}" alt="${alt}"></figure>` } });
    }
  }
  return finish(attrs, classes, wantClasses, outNodes, footer);
}

function finish(attrs, keepClasses, wantClasses, nodes, footer) {
  const all = [...keepClasses, ...wantClasses];
  const rebuilt = {};
  if (all.length) rebuilt.class = all.join(' ');
  for (const [k, v] of Object.entries(attrs)) if (k !== 'class') rebuilt[k] = v;
  const list = footer ? [...nodes, footer] : nodes;
  return { attrs: rebuilt, body: docToBody({ type: 'doc', content: list }) };
}
