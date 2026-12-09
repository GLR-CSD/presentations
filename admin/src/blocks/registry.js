/**
 * Blokken-registry: de 1-klik Blokken-toolbar + de Schema-Registry die de
 * pop-over-inspectors aanstuurt voor bekende GLR-componenten.
 *
 * Alleen blokken die écht in shared/css/glr-theme.css en
 * shared/js/glr-plugins.js bestaan worden aangeboden. HTML-componenten worden
 * als beschermd `htmlBlock` ingevoegd (Optie A).
 */
import { htmlBlock, commentBlock } from './snippets.js';
import { EVIDENCE_PLACEHOLDER } from './templates.js';
import { BLUEPRINTS, blueprintSvg } from './blueprints.js';

const para = (text) => ({ type: 'paragraph', content: [{ type: 'text', text }] });
const heading = (level) => () => ({ type: 'heading', attrs: { level }, content: [{ type: 'text', text: 'Nieuwe kop' }] });
const listOf = (type) => () => ({ type, content: [{ type: 'listItem', content: [para('Eerste punt')] }, { type: 'listItem', content: [para('Tweede punt')] }] });

/* ------------------------------------------------------------- categorieën -- */

/** De vier visueel gescheiden categorieën boven het canvas (in volgorde). */
export const BLOCK_CATEGORIES = [
  { id: 'typography', label: 'Typografie' },
  { id: 'layout', label: 'Layout & Kaarten' },
  { id: 'code', label: 'Code & Media' },
  { id: 'interact', label: 'Interactie & Slide-onderdelen' },
];

const CARDS_STD = '<div class="cards">\n  <div class="glr-card"><span class="k">01</span><h3>Titel</h3><p>Omschrijving.</p></div>\n  <div class="glr-card"><span class="k">02</span><h3>Titel</h3><p>Omschrijving.</p></div>\n</div>';
const CARDS_ACCENT = '<div class="cards">\n  <div class="glr-card glr-card--accent"><span class="k">01</span><h3>Titel</h3><p>Omschrijving.</p></div>\n  <div class="glr-card glr-card--accent"><span class="k">02</span><h3>Titel</h3><p>Omschrijving.</p></div>\n</div>';

/* ------------------------------------------------------------------ blokken -- */

/** @type {Array<{id:string,label:string,category:string,icon:string,tooltip:string,html?:string,action?:Function,variants?:Array,upload?:boolean}>} */
export const BLOCKS = [
  /* ------------------------------------------------------------- Typografie */
  { id: 'bold', inlineOnly: true, label: 'Vet', category: 'typography', icon: 'bold', tooltip: 'Maak de geselecteerde tekst vet (B).', action: (c) => c.toggleBold() },
  { id: 'italic', inlineOnly: true, label: 'Cursief', category: 'typography', icon: 'italic', tooltip: 'Maak de geselecteerde tekst cursief (I).', action: (c) => c.toggleItalic() },
  { id: 'heading', label: 'Kop', category: 'typography', icon: 'heading', tooltip: 'Voeg een kop toe (H1, H2 of H3).', variants: [
    { label: 'Kop 1 (H1)', icon: 'heading', action: (c) => c.toggleHeading({ level: 1 }), node: heading(1) },
    { label: 'Kop 2 (H2)', icon: 'heading', action: (c) => c.toggleHeading({ level: 2 }), node: heading(2) },
    { label: 'Kop 3 (H3)', icon: 'heading', action: (c) => c.toggleHeading({ level: 3 }), node: heading(3) },
  ] },
  { id: 'paragraph', label: 'Tekst', category: 'typography', icon: 'type', tooltip: 'Gewone alinea / lopende tekst.', action: (c) => c.setParagraph(), node: () => para('Nieuwe tekst') },
  { id: 'kicker', label: 'Kicker', category: 'typography', icon: 'kicker', tooltip: 'Kleine bovenregel die het onderwerp inleidt.', html: '<p class="kicker">Label</p>' },
  { id: 'lede', label: 'Lede', category: 'typography', icon: 'lede', tooltip: 'Korte inleidende regel onder een titel.', html: '<p class="lede">Korte inleidende regel.</p>' },
  { id: 'bullet', label: 'Bullet-lijst', category: 'typography', icon: 'list', tooltip: 'Opsomming met bullets.', action: (c) => c.toggleBulletList(), node: listOf('bulletList') },
  { id: 'ordered', label: 'Genummerde lijst', category: 'typography', icon: 'list-ordered', tooltip: 'Genummerde opsomming.', action: (c) => c.toggleOrderedList(), node: listOf('orderedList') },
  { id: 'highlight', inlineOnly: true, label: 'Highlight', category: 'typography', icon: 'highlight', tooltip: 'Markeer een kernbegrip met de lime-highlight.', html: '<span class="highlight">kernbegrip</span>' },

  /* -------------------------------------------------------- Layout & Kaarten */
  { id: 'columns', label: '2 Kolommen', category: 'layout', icon: 'columns', tooltip: 'Twee kolommen naast elkaar (.row met .col).', html: '<div class="row">\n  <div class="col">\n    <p class="body">Linkerkolom</p>\n  </div>\n  <div class="col">\n    <p class="body">Rechterkolom</p>\n  </div>\n</div>' },
  { id: 'cards', label: 'GLR Kaarten', category: 'layout', icon: 'layout-grid', tooltip: 'Kaarten-rij in GLR-huisstijl (standaard of accent).', variants: [
    { label: 'Kaarten (standaard)', icon: 'layout-grid', html: CARDS_STD },
    { label: 'Kaarten (accent)', icon: 'layout-grid', html: CARDS_ACCENT },
  ] },
  { id: 'rows', label: 'Stappenrij', category: 'layout', icon: 'rows', tooltip: 'Genummerde stappenrij (.listrow).', html: '<div class="rows">\n  <div class="listrow"><span class="n">01</span><div><h3>Stap</h3><p>Uitleg.</p></div></div>\n  <div class="listrow"><span class="n">02</span><div><h3>Stap</h3><p>Uitleg.</p></div></div>\n</div>' },
  { id: 'defbox', label: 'Definitiebox', category: 'layout', icon: 'book', tooltip: 'Kader met een begrip en de definitie (.defbox).', html: '<div class="defbox"><span class="k">Begrip</span><p>De <strong>definitie</strong> van het begrip.</p></div>' },
  { id: 'callout', label: 'Callout', category: 'layout', icon: 'info', tooltip: 'Uitgelichte waarschuwing of aanwijzing (.callout).', html: '<div class="callout"><span class="dot"></span><div><h3>Let op</h3><p>Belangrijke aanwijzing.</p></div></div>' },
  { id: 'opcard', label: 'Opdrachtkaart', category: 'layout', icon: 'clipboard', tooltip: 'Opdrachtkader voor de student (.opcard).', html: '<div class="opcard"><span class="k">Opdracht</span><h3>Titel</h3><p>Wat ga je doen?</p></div>' },
  { id: 'check', label: 'Checklist', category: 'layout', icon: 'list-checks', tooltip: 'Afvinkbare checklist (.check).', html: '<ul class="check">\n  <li>Eerste punt</li>\n  <li>Tweede punt</li>\n</ul>' },
  { id: 'lp-eyebrow', label: 'Lesplanning: eyebrow', category: 'layout', icon: 'heading', tooltip: 'Label met lime vierkantje boven een kop (.lp-eyebrow; slide met class "lp").', html: '<div class="lp-eyebrow">Vak · Onderwerp</div>' },
  { id: 'lp-zones', label: 'Lesplanning: zones', category: 'layout', icon: 'layout-grid', tooltip: 'Twee zones naast elkaar (.lp-zone; slide met class "lp").', html: '<div class="lp-grid-2 lp-mt-m">\n  <div class="lp-zone"><div class="lp-zt">Al gedaan</div><p class="lp-zb">Tekst.</p></div>\n  <div class="lp-zone lp-zone--blue"><div class="lp-zt">Vandaag</div><p class="lp-zb">Tekst.</p></div>\n</div>' },
  { id: 'lp-flow', label: 'Lesplanning: flow', category: 'layout', icon: 'steps', tooltip: 'Chips met pijlen (.lp-flow; slide met class "lp").', html: '<div class="lp-flow lp-mt-m">\n  <span class="lp-chip">Stap 1</span><span class="lp-arrow" aria-hidden="true">→</span>\n  <span class="lp-chip lp-chip--primary">Stap 2</span><span class="lp-arrow" aria-hidden="true">→</span>\n  <span class="lp-chip">Stap 3</span>\n</div>' },
  { id: 'lp-checklist', label: 'Lesplanning: checklist', category: 'layout', icon: 'list-checks', tooltip: 'Opdrachtchecklist met vierkante vinkjes (.lp-checklist; slide met class "lp").', html: '<ul class="lp-checklist lp-mt-m">\n  <li>Eerste punt</li>\n  <li>Tweede punt</li>\n</ul>' },
  { id: 'lp-timeline', label: 'Lesplanning: tijdlijn', category: 'layout', icon: 'steps', tooltip: 'Tijdlijn per week (.lp-timeline; slide met class "lp").', html: '<div class="lp-timeline lp-mt-m">\n  <div class="lp-tl-item lp-done"><span class="lp-tl-week">wk 1</span><span class="lp-tl-label">Kick-off</span></div>\n  <div class="lp-tl-item lp-now"><span class="lp-tl-week">wk 2</span><span class="lp-tl-label">Nu</span></div>\n  <div class="lp-tl-item lp-deadline"><span class="lp-tl-week">wk 3</span><span class="lp-tl-label">Deadline</span></div>\n</div>' },
  { id: 'lp-go', label: 'Lesplanning: aan de slag', category: 'layout', icon: 'clipboard', tooltip: 'Lime banner "Aan de slag!" (.lp-go-banner; slide met class "lp").', html: '<div class="lp-go-banner lp-mt-m">\n  <span class="lp-go-label">Aan de slag!</span>\n  <span class="lp-go-sub">Lukt het niet? Vraag je buur of de docent.</span>\n</div>' },
  { id: 'hr', label: 'Scheidingslijn', category: 'layout', icon: 'minus', tooltip: 'Horizontale scheidingslijn.', action: (c) => c.insertContent({ type: 'hr' }), node: () => ({ type: 'hr' }) },

  /* ----------------------------------------------------------- Code & Media */
  { id: 'code', label: 'Codeblok', category: 'code', icon: 'code', tooltip: 'Codeblok met syntaxmarkering en line-highlighting.', action: (c) => c.insertContent({ type: 'codeBlock', attrs: { lang: 'javascript', highlight: '' }, content: [{ type: 'text', text: 'const antwoord = 42;' }] }), node: () => ({ type: 'codeBlock', attrs: { lang: 'javascript', highlight: '' }, content: [{ type: 'text', text: 'const antwoord = 42;' }] }) },
  { id: 'terminal', label: 'Terminalvenster', category: 'code', icon: 'terminal', tooltip: 'Terminalvenster met een commando (.terminal-window).', html: '<div class="terminal-window">\n  <div class="terminal-window__bar"><span class="dot"></span><span class="dot"></span><span class="dot dot--lime"></span><span class="title">bash</span></div>\n  <pre><code>npm run serve</code></pre>\n</div>' },
  { id: 'image', label: 'Afbeelding', category: 'code', icon: 'image', tooltip: 'Afbeelding toevoegen (uploaden vanaf computer of via URL).', upload: true,
    html: `<figure class="img-auto" data-placeholder>\n  <img src="${EVIDENCE_PLACEHOLDER}" alt="Beschrijf hier wat de afbeelding laat zien.">\n</figure>` },
  { id: 'video', label: 'Video', category: 'code', icon: 'play', tooltip: 'Video toevoegen: een videobestand (mp4/webm) of een YouTube-embed.', variants: [
    { label: 'Videobestand (mp4/webm)', icon: 'play', html: '<figure class="video-wrap">\n  <video controls preload="metadata" src="assets/video.mp4" title="Beschrijf hier wat de video laat zien"></video>\n</figure>' },
    { label: 'YouTube / embed', icon: 'play', html: '<figure class="embed">\n  <iframe data-src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Titel van de video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>\n</figure>' },
  ] },
  { id: 'diagram', label: 'Diagram', category: 'code', icon: 'layout-grid', tooltip: 'GLR SVG-blueprint als visueel bewijs: proces, afwegingsmatrix, gelaagde architectuur, misvatting of tijdlijn.',
    variants: BLUEPRINTS.map((bp) => ({ label: bp.label, icon: bp.icon, blueprint: bp.id, html: blueprintSvg(bp.id) })) },
  { id: 'bar', label: 'Accentbalk', category: 'code', icon: 'bar', tooltip: 'Lime accentbalk als visueel anker (.bar).', html: '<div class="bar"></div>' },
  { id: 'pill', label: 'Pill', category: 'code', icon: 'pill', tooltip: 'Klein label in een pill-vorm.', html: '<p><span class="pill">Label</span></p>' },

  /* --------------------------------------------- Interactie & Slide-onderdelen */
  { id: 'timer', label: 'Timer', category: 'interact', icon: 'timer', tooltip: 'Interactieve afteltimer (.timer).', html: '<div class="timer" data-timer="05:00" role="group" aria-label="Timer 5 minuten">\n  <div class="t-dial">\n    <svg viewBox="0 0 120 120" aria-hidden="true">\n      <circle class="t-track" cx="60" cy="60" r="54"></circle>\n      <circle class="t-prog" cx="60" cy="60" r="54"></circle>\n    </svg>\n    <div class="t-face"><span class="t-time">05:00</span><span class="t-label">Overleg</span></div>\n  </div>\n  <div class="t-btns"><button class="t-btn t-start" type="button">Start</button><button class="t-btn t-reset" type="button">Reset</button></div>\n</div>' },
  { id: 'wheel', label: 'Kleurenwiel', category: 'interact', icon: 'palette', tooltip: 'Kleurenwiel met harmonie-uitleg (.harm-wheel).', html: '<div class="harm"><span class="harm-wheel" data-hues="0,6"></span><div class="harm-txt"><h3>Complementair</h3><p>Tegenover elkaar — veel contrast.</p></div></div>' },
  { id: 'footer', label: 'Footer', category: 'interact', icon: 'footer', tooltip: 'Vaste slide-footer met vak en paginanummer (.footer).', html: '<div class="footer"><span>Vak · Onderwerp</span><span class="num">01</span></div>' },
  { id: 'rawhtml', label: 'Custom HTML', category: 'interact', icon: 'braces', tooltip: 'Vrij HTML-blok voor maatwerk (blijft beschermd).', action: (c) => c.insertContent(htmlBlock('<div class="grid2">\n  <div>Kolom A</div>\n  <div>Kolom B</div>\n</div>')), node: () => htmlBlock('<div class="grid2">\n  <div>Kolom A</div>\n  <div>Kolom B</div>\n</div>') },
];

/**
 * Doc-node voor een blok (voor invoegen zonder Tiptap, in de Visuele modus).
 * Retourneert null voor inline-opmaak (vet/cursief/highlight).
 */
export function nodeFor(def) {
  if (def.node) return def.node();
  if (def.html && !def.inlineOnly) return htmlBlock(def.html);
  return null;
}

/** Voegt een blok in op de cursorpositie. */
export function insertBlock(editor, def) {
  if (def.action) editor.run(def.action);
  else if (def.html) editor.run((c) => c.insertContent(htmlBlock(def.html)));
}

/** Voegt een variant (uit een dropdown) in — werkt exact als een blok. */
export function insertVariant(editor, variant) {
  insertBlock(editor, variant);
}

export { commentBlock };

