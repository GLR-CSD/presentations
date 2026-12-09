/**
 * Gedeelde, pure helpers over de visuele opbouw van een slide: welke layout-klasse,
 * is er visueel bewijs, en hoort de slide bij het ritme "wit / beeld / zwart".
 *
 * Staat los van coach.js en layouts.js zodat die elkaar niet circulair hoeven te importeren.
 * Onderbouwing: skill `educational-presentation-nl` v1.4.0 (Sparkline-ritme, Assertion-Evidence).
 */
import * as T from '../blocks/html-tree.js';
import { bodyToDoc } from '../markdown/bridge.js';

export const HERO_SCRIM = 'slide-hero-scrim';
export const SPLIT_BLEED = 'slide-split-bleed';
export const INVERT = 'slide-invert';

/** Een run van meer dan dit aantal gewone lichte slides is eentonig. */
export const MONOTONY_RUN = 3;

export const slideClasses = (attrs) => String((attrs && attrs.class) || '').split(/\s+/).filter(Boolean);

/** Layout-klasse van de slide: 'scrim-left' | 'scrim-bottom' | 'scrim-card' | 'split' | 'invert' | 'standard'. */
export function layoutKind(attrs) {
  const c = slideClasses(attrs);
  if (c.includes(HERO_SCRIM)) {
    if (c.includes('scrim-card')) return 'scrim-card';
    if (c.includes('scrim-bottom')) return 'scrim-bottom';
    return 'scrim-left';
  }
  if (c.includes(SPLIT_BLEED)) return 'split';
  if (c.includes(INVERT) || c.includes('dark')) return 'invert';
  return 'standard';
}

const SKIP_SVG_IN = ['timer', 'footer'];

/** Loopt de HTML-blokken van een body af; `fn(el)` mag `false` geven om een tak over te slaan. */
function walkHtml(body, fn) {
  for (const node of bodyToDoc(body || '').content) {
    if (node.type !== 'htmlBlock') continue;
    T.walk(T.parse(node.attrs.html), (el) => fn(el));
  }
}

/** Is er een `<svg>`-diagram dat geen timerwijzer of footer-ornament is? */
export function hasDiagramSvg(body) {
  let found = false;
  walkHtml(body, (el) => {
    if (found) return false;
    if (SKIP_SVG_IN.some((c) => T.hasClass(el, c))) return false;
    if (el.tag === 'svg') { found = true; return false; }
    return true;
  });
  return found;
}

/** Echte formulierelementen: een live demo die de klas zelf kan invullen, is het bewijs. */
const LIVE_DEMO_TAGS = ['form', 'input', 'select', 'textarea'];

/**
 * Heeft de slide visueel bewijs? Telt: `<img>`, `<figure>`, `.split-media`, een diagram-`<svg>`
 * (niet in `.timer`/`.footer`), iframe/video, codeblok of terminalvenster, een live formulier-demo
 * (`<form>`, `<input>`, `<select>`, `<textarea>`), een Markdown-afbeelding, een blueprint-vlak en
 * een achtergrondbeeld/-video/-iframe op de slide zelf.
 * @param {{ body?: string, attrsData?: object }} slide
 */
export function hasVisualEvidence(slide) {
  const body = (slide && slide.body) || '';
  const attrs = (slide && slide.attrsData) || {};
  if (attrs['data-background-image'] || attrs['data-background-video'] || attrs['data-background-iframe']) return true;
  let found = false;
  for (const node of bodyToDoc(body).content) {
    if (found) break;
    if (node.type === 'codeBlock') { found = true; break; }
    if ((node.type === 'paragraph' || node.type === 'heading') && (node.content || []).some((c) => c.type === 'image')) { found = true; break; }
    if (node.type !== 'htmlBlock') continue;
    T.walk(T.parse(node.attrs.html), (el) => {
      if (found) return false;
      if (SKIP_SVG_IN.some((c) => T.hasClass(el, c))) return false;
      if (['img', 'figure', 'svg', 'iframe', 'video', 'pre', ...LIVE_DEMO_TAGS].includes(el.tag)
        || ['split-media', 'terminal-window', 'visual-pending'].some((c) => T.hasClass(el, c))) {
        found = true;
        return false;
      }
      return true;
    });
  }
  return found;
}

/**
 * Rol van de slide in het ritme: 'licht' (gewoon wit canvas), 'beeld' (hero-scrim, split-bleed,
 * achtergrondbeeld, `.bleed` of een diagram-svg) of 'donker' (`slide-invert` / `dark`).
 */
export function rhythmKind(slide) {
  const attrs = (slide && slide.attrsData) || {};
  const c = slideClasses(attrs);
  if (c.includes(INVERT) || c.includes('dark')) return 'donker';
  if (c.includes(HERO_SCRIM) || c.includes(SPLIT_BLEED) || c.includes('bleed') || attrs['data-background-image']) return 'beeld';
  if (hasDiagramSvg((slide && slide.body) || '')) return 'beeld';
  return 'licht';
}

/**
 * Lopende reeksen opeenvolgende 'licht'-slides van meer dan `MONOTONY_RUN`.
 * @returns {Array<{ from:number, to:number }>} 0-gebaseerd, inclusief
 */
export function monotonousRuns(slides) {
  const runs = [];
  let start = -1;
  (slides || []).forEach((s, i) => {
    const light = rhythmKind(s) === 'licht';
    if (light && start < 0) start = i;
    if ((!light || i === slides.length - 1) && start >= 0) {
      const to = light ? i : i - 1;
      if (to - start + 1 > MONOTONY_RUN) runs.push({ from: start, to });
      start = -1;
    }
  });
  return runs;
}
