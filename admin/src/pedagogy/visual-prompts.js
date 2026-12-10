/**
 * Gemini-beeldprompts voor de Studio (zonder betaalde API): de docent kopieert de prompt naar
 * zijn eigen Gemini Chat, plakt het resultaat terug met Ctrl/Cmd+V en het beeld komt op
 * `assets/NN-<rol>-<onderwerp>.png`.
 *
 * Puur (geen DOM). Bron van de regels: skill `educational-presentation-nl`,
 * `references/afbeeldingen.md` §8 (presets, promptformule, safe zones, naamgeving) en het sjabloon
 * `reveal-slide-builder/templates/VISUAL_PROMPTS.md`.
 *
 * Promptformule (§8.3):
 *   [Preset-stijl] + [Onderwerp en handeling] + [Compositie en safe zone] +
 *   [Licht en lens of vormtaal] + [Kleur] + [Anti-cliché] + [Anti-tekst-slotzin]
 */
import { classifySlide, headingOf } from './phases.js';
import { hasVisualEvidence, layoutKind } from './visuals.js';

/** De harde slotzin: elke prompt eindigt hier woordelijk op. */
export const ANTI_TEXT = 'Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.';
/** Voorkomt dat Gemini kleurstroken of hexcodes in het beeld tekent; staat vóór `ANTI_TEXT`. */
export const SWATCH_GUARD = 'No color-palette swatches or hex codes rendered in the image.';
export const PALETTE = 'Strict three-color palette: pitch black (#000000), crisp off-white (#F0F2F4), and vivid electric lime green (#8FE507), where the lime green is used only once, as the single focal signal on the one element that matters.';

export const ROLES = ['hook', 'split', 'context', 'invert', 'transfer', 'illustratie'];
export const RATIOS = ['16:9', '4:5', '1:1'];
const RATIO_WORDS = { '16:9': '16:9 widescreen', '4:5': '4:5 portrait', '1:1': '1:1 square' };

/** Veilige zone per layout (§8.2): Engelse zin voor de prompt, Nederlandse uitleg voor de docent. */
export const SAFE_ZONES = {
  'scrim-left': {
    ratio: '16:9', role: 'hook',
    en: 'Compose the main focal subject in the right third of the 16:9 frame; keep the left 45% darker, uncluttered, low-frequency negative space for headline overlay.',
    nl: 'onderwerp in het rechter derde van het kader; de linker 45% donkerder, rustig en zonder detail, voor de kop en de lede.',
  },
  'scrim-bottom': {
    ratio: '16:9', role: 'transfer',
    en: 'Place the subject in the upper 55% of the frame; keep the lower 40% darker, uncluttered negative space for headline overlay.',
    nl: 'onderwerp in de bovenste 55% van het kader; de onderste 40% donker, rustig en zonder detail, voor de kop en de vraag.',
  },
  'scrim-card': {
    ratio: '16:9', role: 'context',
    en: 'Keep the right 45% of the frame calm and uncluttered; the photo stays visible on the left.',
    nl: 'houd de rechter 45% van het kader rustig en zonder detail; de foto blijft links zichtbaar (bij `at-bottom`: de onderste 40%).',
  },
  split: {
    ratio: '4:5', role: 'split',
    en: 'Weight the main subject center-right; no overlay is needed.',
    nl: 'geen scrim; het beeld staat naast de tekst. Houd het belangrijkste vlak midden-rechts en de linkerrand rustig, zodat bijsnijden niets verliest.',
  },
  invert: {
    ratio: '16:9', role: 'invert',
    en: 'Keep the composition centered with generous calm negative space around the subject.',
    nl: 'gecentreerd onderwerp met veel rustige ruimte eromheen.',
  },
  standard: {
    ratio: '16:9', role: 'illustratie',
    en: 'Keep the composition centered with generous calm negative space around the subject.',
    nl: 'gecentreerd onderwerp met veel rustige ruimte eromheen.',
  },
};

export const PRESETS = {
  1: {
    id: 1, short: '1 · Editorial', label: 'Editorial / documentaire fotografie',
    style: (subject) => `Editorial documentary photograph of ${subject}.`,
    lens: 'Shot on a 35mm lens at f/2.0, shallow depth of field, available window light, natural skin and material textures, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic.',
    color: '',
    cliche: 'Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no light bulbs, no staged smiling teams.',
  },
  2: {
    id: 2, short: '2 · Brutalistisch', label: 'GLR Brutalist Conceptual Illustration',
    style: (subject) => `Bold Swiss-brutalist editorial illustration of ${subject}.`,
    lens: 'Flat geometric forms, thick crisp edges, strict grid, generous negative space, subtle paper grain.',
    color: PALETTE,
    cliche: `No gradients, no 3D render, no generic clipart, no icon sets, no drop shadows. ${SWATCH_GUARD}`,
  },
  3: {
    id: 3, short: '3 · Studio-object', label: 'Studio-object / UI-metafoor',
    style: (subject) => `Crisp studio photograph of ${subject}.`,
    lens: 'Softbox key light from the left with a soft fill, hard clean shadow, 50mm macro lens at f/8, tactile materials such as paper, aluminium and matte plastic, sharp focus across the object.',
    color: 'Seamless off-white backdrop.',
    cliche: 'Any screen is switched off or shows only an abstract blank glow, with no readable interface.',
  },
};

/* --------------------------------------------------------------- naamgeving --- */

const STOP = new Set(['de', 'het', 'een', 'en', 'of', 'van', 'voor', 'op', 'in', 'is', 'zijn', 'dat', 'die', 'dit', 'te', 'met', 'je', 'jij', 'we', 'wij', 'als', 'om', 'er', 'aan', 'bij', 'naar', 'uit', 'ook', 'maar', 'dan', 'niet', 'wat', 'hoe', 'waarom', 'the', 'a', 'an', 'of', 'to', 'and']);

/** Tekst → ASCII-kebab-case (zonder accenten of stopwoorden, maximaal 4 woorden). */
export function assetSlug(text) {
  const words = String(text || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ').filter(Boolean);
  const keep = words.filter((w) => !STOP.has(w));
  return (keep.length ? keep : words).slice(0, 4).join('-') || 'beeld';
}

export const pad2 = (n) => String(n).padStart(2, '0');

/** `assets/NN-<rol>-<onderwerp>.png`; `nn` is het 1-gebaseerde slidenummer. */
export function assetTarget(nn, role, subject) {
  const num = typeof nn === 'number' ? pad2(nn) : String(nn).padStart(2, '0');
  return `assets/${num}-${ROLES.includes(role) ? role : 'illustratie'}-${assetSlug(subject)}.png`;
}

/** Rol die bij een layout hoort (voor de bestandsnaam), bijv. `scrim-card` → `context`. */
export const roleForLayout = (layout) => (SAFE_ZONES[layout] || SAFE_ZONES.standard).role;

/* ------------------------------------------------------------- slide inspectie --- */

/**
 * Wat weten we over deze slide: nummer, titel, notities, layout, aanbevolen rol, verhouding,
 * veilige zone en standaard-preset.
 * @param {{ body?:string, attrsData?:object, noteText?:string }} slide
 * @param {number} index 0-gebaseerd
 */
export function inspectSlide(slide, index) {
  const layout = layoutKind(slide && slide.attrsData);
  const zone = SAFE_ZONES[layout] || SAFE_ZONES.standard;
  const role = zone.role;
  return {
    nn: pad2(index + 1),
    index,
    heading: headingOf((slide && slide.body) || ''),
    notes: (slide && slide.noteText) || '',
    layout,
    role,
    ratio: zone.ratio,
    safeZone: layout,
    presetDefault: role === 'split' || role === 'illustratie' ? 2 : 1,
  };
}

/* ------------------------------------------------------------------- prompt --- */

/**
 * Bouwt de Engelse Gemini-prompt in de volgorde van de promptformule. De prompt eindigt altijd
 * woordelijk op `ANTI_TEXT`; preset 2 bevat altijd het palet met hexwaarden én de swatch-regel.
 * @param {{ preset?:1|2|3, subject?:string, heading?:string, ratio?:string, layout?:string, safeZone?:string }} o
 *   `layout` kiest de veilige zone; `safeZone` (vrije zin) overschrijft die.
 */
export function buildGeminiPrompt({ preset = 1, subject = '', heading = '', ratio, layout = 'standard', safeZone } = {}) {
  const p = PRESETS[preset] || PRESETS[1];
  const zone = SAFE_ZONES[layout] || SAFE_ZONES.standard;
  const r = RATIOS.includes(ratio) ? ratio : zone.ratio;
  const what = String(subject || '').trim()
    || (heading ? `a concrete scene or single visual metaphor that expresses the idea: ${String(heading).trim()}` : 'a concrete, specific scene');
  const parts = [
    p.style(what.replace(/\.+$/, '')),
    `Composition: ${RATIO_WORDS[r]} frame. ${safeZone || zone.en}`,
    p.lens,
    p.color,
    p.cliche,
    ANTI_TEXT,
  ].filter(Boolean);
  return parts.join(' ');
}

/* ------------------------------------------------------- behoefte in het deck --- */

const REMOTE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/|#)/i;
const normPath = (p) => String(p || '').trim().replace(/^(?:\.\/)+/, '');
const isLocalAsset = (p) => p && !REMOTE.test(p) && normPath(p).startsWith('assets/');

/** Alle `assets/…`-verwijzingen van een slide (achtergrond en `<img src>`), ontdubbeld. */
export function assetRefs(slide) {
  const refs = [];
  const bg = slide && slide.attrsData && slide.attrsData['data-background-image'];
  if (isLocalAsset(bg)) refs.push({ path: normPath(bg), via: 'background' });
  for (const m of String((slide && slide.body) || '').matchAll(/\s(?:src|data-src)="([^"]+)"/g)) {
    if (isLocalAsset(m[1])) refs.push({ path: normPath(m[1]), via: 'img' });
  }
  const seen = new Set();
  return refs.filter((r) => (seen.has(r.path) ? false : seen.add(r.path)));
}

/**
 * Welke beelden heeft dit deck nodig? (1) elke `assets/…`-verwijzing die (nog) niet bestaat en
 * (2) elke `theorie`-slide met inhoud maar zonder visueel bewijs.
 * @param {{ slides: object[] }} deck
 * @param {{ existingAssets?: Set<string> }} opts  paden t.o.v. de deckmap (`assets/…`); aanwezig = niet missend.
 *   Zonder set tellen alle verwijzingen mee.
 */
export function collectVisualNeeds(deck, { existingAssets = null } = {}) {
  const needs = [];
  const seen = new Set();
  (deck.slides || []).forEach((slide, i) => {
    const info = inspectSlide(slide, i);
    for (const ref of assetRefs(slide)) {
      if (existingAssets && existingAssets.has(ref.path)) continue;
      if (seen.has(ref.path)) continue;
      seen.add(ref.path);
      needs.push({ ...info, path: ref.path, wired: true, preset: info.presetDefault });
    }
    if (classifySlide(slide).id === 'theorie' && !hasVisualEvidence(slide) && hasBodyContent(slide)) {
      const path = assetTarget(i + 1, 'illustratie', info.heading);
      if (!seen.has(path)) {
        seen.add(path);
        needs.push({ ...info, role: 'illustratie', layout: 'standard', ratio: '16:9', safeZone: 'standard', path, wired: false, preset: 2 });
      }
    }
  });
  return needs;
}

function hasBodyContent(slide) {
  const text = String((slide && slide.body) || '').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]*>/g, ' ').replace(/^#+.*$/gm, '').trim();
  return text.length > 0;
}

/* ------------------------------------------------------------- VISUAL_PROMPTS.md --- */

export const VISUAL_PROMPTS_FILE = 'VISUAL_PROMPTS.md';
export const isVisualPromptsFile = (name) => String(name || '').split('/').pop().toLowerCase() === VISUAL_PROMPTS_FILE.toLowerCase();

const LAYOUT_LABEL = {
  'scrim-left': 'slide-hero-scrim scrim-left',
  'scrim-bottom': 'slide-hero-scrim scrim-bottom',
  'scrim-card': 'slide-hero-scrim scrim-card at-right',
  split: 'slide-split-bleed split-image-right split-60',
  invert: 'slide-invert',
  standard: 'standaard slide (gebruik het beeld als figuur)',
};
const ROLE_LABEL = { hook: 'Hook', split: 'Bewijs', context: 'Context', invert: 'Concepttest', transfer: 'Transfer', illustratie: 'Illustratie' };
const ALT_SEARCH = { 1: 'documentary photo', 2: 'abstract diagram', 3: 'prototype object' };
const DONE = /[☑✅]|\[x\]/i;

const quote = (s) => String(s || '').replace(/"/g, '”');

/** Zoek-URL's voor gratis stockfoto's; zonder term vallen ze terug op de lege zoekpagina. */
export function stockSearchUrls(term) {
  const q = encodeURIComponent(String(term || '').replace(/\s+/g, ' ').trim());
  return {
    unsplash: `https://unsplash.com/s/photos/${q}`,
    pexels: q ? `https://www.pexels.com/search/${q}/` : 'https://www.pexels.com/search/',
    openverse: `https://openverse.org/search/image?q=${q}`,
  };
}

function entryMd(need, prompt) {
  const zone = SAFE_ZONES[need.safeZone] || SAFE_ZONES.standard;
  const p = PRESETS[need.preset] || PRESETS[1];
  const search = `${assetSlug(need.heading).replace(/-/g, ' ')} ${ALT_SEARCH[p.id]}`.trim();
  const url = stockSearchUrls(search);
  return [
    `## ${need.nn} · ${ROLE_LABEL[need.role] || 'Beeld'}: "${quote(need.heading) || 'zonder titel'}"`,
    '',
    `- **Layout**: \`${LAYOUT_LABEL[need.layout] || LAYOUT_LABEL.standard}\``,
    `- **Save Target**: \`${need.path}\` · **${need.ratio}**`,
    `- **Preset**: ${p.id} · ${p.label}`,
    `- **Compositie & safe scrim zone**: ${zone.nl}`,
    `- **Alt-tekst voor de slide**: ${need.heading ? `Beschrijf wat het beeld bij "${quote(need.heading)}" laat zien.` : 'Beschrijf wat het beeld laat zien.'}`,
    '',
    '```text',
    prompt,
    '```',
    '',
    `**Optioneel · gratis alternatief**: zoek op *${search}*: [Unsplash](${url.unsplash}) · [Pexels](${url.pexels}) · [Openverse](${url.openverse}). Noteer **T**itle, **A**uthor, **S**ource en **L**icense (TASL) op de bronnenslide.`,
  ].join('\n');
}

const rowMd = (need) => `| ${need.nn} | ${ROLE_LABEL[need.role] || 'Beeld'} · ${quote(need.heading) || 'zonder titel'} | \`${need.path}\` | ${need.ratio} | ${(PRESETS[need.preset] || PRESETS[1]).short} | ☐ |`;

/**
 * Bouwt het volledige `VISUAL_PROMPTS.md`. De eerste regel is altijd `# Beeldprompts · <titel>`
 * (nooit `---` of `<!-- frontmatter`: de build zou het voor een deck aanzien).
 * @param {{ title?:string, needs:object[], existing?:string|null, subjects?:Record<string,string> }} o
 *   `subjects`: optionele onderwerp-hints per Save Target; `existing`: bestaande inhoud om af te vinken te behouden.
 */
export function buildVisualPromptsMd({ title = 'Presentatie', needs = [], existing = null, subjects = {} } = {}) {
  const used = needs.map((n) => (PRESETS[n.preset] || PRESETS[1]).id);
  const main = [1, 2, 3].sort((a, b) => used.filter((x) => x === b).length - used.filter((x) => x === a).length)[0];
  const head = [
    `# Beeldprompts · ${String(title).replace(/\s+/g, ' ').trim() || 'Presentatie'}`,
    '',
    '> Dit bestand staat naast `slides.md`. **Begin het nooit met `---` of `<!-- frontmatter`**: het zou dan voor een',
    '> deck worden aangezien. Specificatie: `educational-presentation-nl/references/afbeeldingen.md` §8.',
    '',
    `Er zijn **${needs.length} prompts klaar** voor Gemini Chat (vaste prijs, geen API-kosten).`,
    '',
    '## Zo werk je ermee',
    '',
    '1. Open een nieuwe Gemini Chat voor dit deck. Plak eerst de **deckstijl** (zie onder) zodat alle beelden bij elkaar passen.',
    '2. Plak per slide de prompt uit het codeblok. Vraag zo nodig om een variant; kies er één.',
    '3. Kopieer het beeld en druk in de Studio (Afbeelding › Gemini-prompt) op Ctrl/Cmd+V, of sla het op onder de **Save Target** in `assets/`. Zolang het bestand ontbreekt, toont de slide een blueprint-vlak met de bestandsnaam.',
    '4. Zet het vinkje in de tabel (☑). Controleer of er geen tekst, cijfers of logo\'s in het beeld staan; genereer anders opnieuw.',
    '',
    '## Status',
    '',
    '| # | Slide | Bestand | Verhouding | Preset | Klaar |',
    '|---|---|---|---|---|---|',
    ...needs.map(rowMd),
    '',
    '## Deckstijl',
    '',
    `Gekozen preset voor het hele deck: **${PRESETS[main].short} · ${PRESETS[main].label}**. Meng binnen één slide nooit twee presets.`,
    '',
    '> Plak dit aan het begin van de chat: *We are making a consistent set of images for one slide deck. Keep the same visual language throughout: authentic, high-contrast, restrained, no stock-photo clichés. I will give you one image brief at a time. Never render text, letters, numbers or logos inside any image.*',
    '',
  ].join('\n');
  const entries = needs.map((n) => entryMd(n, buildGeminiPrompt({
    preset: n.preset, subject: subjects[n.path] || '', heading: n.heading, ratio: n.ratio, layout: n.safeZone,
  })));
  const generated = `${head}\n---\n\n${entries.join('\n\n---\n\n')}${entries.length ? '\n' : ''}`;
  return existing ? mergeVisualPrompts(existing, generated) : generated;
}

/* --------------------------------------------------------------------- samenvoegen --- */

/** Splitst een `VISUAL_PROMPTS.md` in kop, tabelrijen en entries (per Save Target). */
export function parseVisualPrompts(md) {
  const text = String(md || '');
  const first = text.search(/^## \d{2,} · /m);
  const head = (first < 0 ? text : text.slice(0, first)).replace(/\n*---\s*$/, '\n');
  const rest = first < 0 ? '' : text.slice(first);
  const rows = new Map();
  for (const line of head.split('\n')) {
    const m = /^\|.*`([^`]+)`.*\|\s*$/.exec(line);
    if (m && /^\|\s*\d/.test(line)) rows.set(normPath(m[1]), line);
  }
  const entries = [];
  for (const piece of rest.split(/\n+---\n+(?=## )/)) {
    if (!/^## \d{2,} · /.test(piece)) continue;
    const key = /\*\*Save Target\*\*:\s*`([^`]+)`/.exec(piece);
    const headline = piece.split('\n', 1)[0];
    entries.push({ path: key ? normPath(key[1]) : '', slug: assetSlug(headline), text: piece.replace(/\s+$/, ''), headline });
  }
  return { head, rows, entries };
}

const isDone = (parsed, entry) => {
  const row = parsed.rows.get(entry.path);
  if (row) return DONE.test(row.split('|').filter((c) => c.trim()).pop() || '');
  return DONE.test(entry.headline);
};

/**
 * Voegt een nieuw gegenereerd bestand samen met een bestaand: afgevinkte entries (☑ ✅ [x]) blijven
 * woordelijk staan. De sleutel is het Save Target-pad (valt terug op de kop), zodat slides invoegen
 * of herordenen niets verkeerd afvinkt of overschrijft. Afgevinkte entries zonder plek in het nieuwe
 * bestand blijven achteraan behouden.
 */
export function mergeVisualPrompts(existing, generated) {
  const old = parseVisualPrompts(existing);
  const next = parseVisualPrompts(generated);
  const doneByPath = new Map();
  const doneBySlug = new Map();
  for (const e of old.entries) {
    if (!isDone(old, e)) continue;
    if (e.path) doneByPath.set(e.path, e);
    doneBySlug.set(e.slug, e);
  }
  const keptOld = new Set();
  let head = next.head;
  const entries = next.entries.map((e) => {
    const hit = (e.path && doneByPath.get(e.path)) || doneBySlug.get(e.slug);
    if (!hit) return e.text;
    keptOld.add(hit);
    const newRow = next.rows.get(e.path);
    const oldRow = old.rows.get(hit.path);
    if (newRow && oldRow) head = head.replace(newRow, oldRow);
    return hit.text;
  });
  const orphans = [...doneByPath.values(), ...doneBySlug.values()].filter((e, i, a) => !keptOld.has(e) && a.indexOf(e) === i);
  for (const o of orphans) {
    entries.push(o.text);
    const row = old.rows.get(o.path);
    if (row) head = head.replace(/\n\n## Deckstijl/, `\n${row}\n\n## Deckstijl`);
  }
  const open = entries.filter((t) => {
    const path = (/\*\*Save Target\*\*:\s*`([^`]+)`/.exec(t) || [])[1];
    return !(path && doneByPath.has(normPath(path))) && !DONE.test(t.split('\n', 1)[0]);
  }).length;
  head = head.replace(/Er zijn \*\*\d+ prompts? klaar\*\*/, `Er zijn **${open} ${open === 1 ? 'prompt' : 'prompts'} klaar**`);
  return `${head}\n---\n\n${entries.join('\n\n---\n\n')}\n`;
}
