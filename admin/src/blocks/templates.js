/**
 * De 9 visuele slide-templates onder "+ Nieuwe Slide" (3x3-raster).
 *
 * Elk template is Markdown + één (of meer) HTML-blokken zonder lege regels, zodat
 * elk onderdeel meteen via het Properties Panel te bewerken is. De opbouw volgt
 * de bestaande decks (.row/.col, .cards, .rows, .opcard, .timer) en de skills
 * `reveal-slide-builder` en `educational-presentation-nl` (Assertion-Evidence,
 * uitgewerkt voorbeeld, concepttoets / Peer Instruction).
 *
 * De bouwstenen (timer, footer, bewijs-rij, worked example, quizkaarten) worden
 * ook gebruikt door de les-flows in `pedagogy/frameworks.js`.
 */
import { terminalHtml } from './md-forms.js';
import { assetTarget } from '../pedagogy/visual-prompts.js';

export const SLIDE_TEMPLATES = [
  { kind: 'standard', label: 'Standaard Slide', hint: 'Kicker + Titel + Tekst', icon: 'file-text' },
  { kind: 'hero', label: 'Hoofdstuk / Hero Slide', hint: 'Grote titel op donkere achtergrond', icon: 'hero' },
  { kind: 'columns', label: 'Twee Kolommen', hint: 'Titel + twee kolommen naast elkaar', icon: 'columns' },
  { kind: 'cards', label: '3 Kernkaarten', hint: 'Titel + drie GLR-kaarten', icon: 'layout-grid' },
  { kind: 'steps', label: 'Stappenplan / Agenda', hint: 'Titel + drie genummerde stappen', icon: 'steps' },
  { kind: 'assignment', label: 'Opdracht & Timer', hint: 'Opdrachtkaart + timer van 15:00', icon: 'assignment' },
  { kind: 'assertion', label: 'Assertion-Evidence', hint: 'Stelling als titel + visueel bewijs', icon: 'lede' },
  { kind: 'worked', label: 'Worked Example', hint: 'Aanpak + code stap-voor-stap', icon: 'terminal' },
  { kind: 'quiz', label: 'Begripscheck / Quiz', hint: '3 opties, juiste licht op na klik', icon: 'circle-help' },
  { kind: 'imagetext', label: 'Afbeelding + tekst', hint: 'Afbeelding naast een korte toelichting', icon: 'image' },
  { kind: 'imagebig', label: 'Grote afbeelding', hint: 'Titel + afbeelding die de ruimte vult', icon: 'image' },
  { kind: 'imagegrid', label: 'Afbeeldingenraster', hint: 'Vier afbeeldingen in een 2×2-raster', icon: 'layout-grid' },
  { kind: 'bgimage', label: 'Achtergrondafbeelding', hint: 'Beeldvullende achtergrond met titel', icon: 'hero' },
  { kind: 'lesplanning', label: 'Lesplanning-slide', hint: 'Eyebrow + kop + lead + twee zones (lesplanning-stijl)', icon: 'file-text' },
  { kind: 'herohook', label: 'Hero-scrim Hook', hint: 'Fullscreen beeld met scrim links, voor de hook', icon: 'hero' },
  { kind: 'splitae', label: 'Split-bleed AE-slide', hint: 'Stelling als kop, beeld tot de rand als bewijs', icon: 'columns' },
  { kind: 'invertcheck', label: 'Dark Concept Test', hint: 'Donkere slide (.slide-invert) met drie opties', icon: 'circle-help' },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pad2 = (n) => String(n).padStart(2, '0');
const indentLines = (html, pad) => html.split('\n').map((l) => `${pad}${l}`).join('\n');

/** Werkvorm-timer (zelfde opbouw als de bestaande decks). De eerste regel is niet ingesprongen. */
export function timerHtml(minutes = 15, label = 'Opdracht', indent = '    ') {
  const t = `${pad2(minutes)}:00`;
  return [
    `<div class="timer" data-timer="${t}" role="group" aria-label="Timer ${minutes} minuten">`,
    `${indent}  <div class="t-dial">`,
    `${indent}    <svg viewBox="0 0 120 120" aria-hidden="true">`,
    `${indent}      <circle class="t-track" cx="60" cy="60" r="54"></circle>`,
    `${indent}      <circle class="t-prog" cx="60" cy="60" r="54"></circle>`,
    `${indent}    </svg>`,
    `${indent}    <div class="t-face"><span class="t-time">${t}</span><span class="t-label">${esc(label)}</span></div>`,
    `${indent}  </div>`,
    `${indent}  <div class="t-btns"><button class="t-btn t-start" type="button">Start</button><button class="t-btn t-reset" type="button">Reset</button></div>`,
    `${indent}</div>`,
  ].join('\n');
}

/** GLR-footer met paginanummer. */
export function footerHtml(text, number) {
  return `<div class="footer"><span>${esc(text)}</span><span class="num">${pad2(number)}</span></div>`;
}

/** Neutrale placeholder (inline SVG) voor visueel bewijs; vervang hem via het Afbeelding-formulier. */
export const EVIDENCE_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 400'%3E%3Crect width='640' height='400' fill='%23F4F4F6'/%3E%3Crect x='10' y='10' width='620' height='380' fill='none' stroke='%23111111' stroke-width='3' stroke-dasharray='14 10'/%3E%3Ctext x='320' y='210' text-anchor='middle' font-family='sans-serif' font-size='26' fill='%23444444'%3EVisueel bewijs: diagram, grafiek of screenshot%3C/text%3E%3C/svg%3E";

/** `.row` met links een korte kern en rechts een figuur als visueel bewijs (Assertion-Evidence, geen bullets). */
export function evidenceRowHtml({
  kicker = 'Kern',
  core = 'Eén of twee zinnen die de stelling ondersteunen. De rest vertel je.',
  alt = 'Beschrijf hier wat het diagram of de afbeelding laat zien.',
  caption = 'Bron: …',
} = {}) {
  return [
    '<div class="row">',
    '  <div class="col vcenter">',
    `    <p class="kicker">${esc(kicker)}</p>`,
    `    <p class="lede">${esc(core)}</p>`,
    '  </div>',
    '  <div class="col">',
    '    <figure class="fig-fill" data-placeholder>',
    `      <img src="${EVIDENCE_PLACEHOLDER}" alt="${esc(alt)}">`,
    `      <figcaption>${esc(caption)}</figcaption>`,
    '    </figure>',
    '  </div>',
    '</div>',
  ].join('\n');
}

/** Voorbeeldcode zonder lege regels (een lege regel zou het HTML-blok breken). */
export const WORKED_CODE = [
  'const studenten = await haalStudentenOp();',
  'const actief = studenten.filter((s) => s.actief);',
  '// Stap 2: maak er een herbruikbare functie van',
  'function toonNamen(lijst) {',
  "  return lijst.map((s) => s.naam).join(', ');",
  '}',
].join('\n');

/** `.row` met links de aanpak in stappen en rechts het codevoorbeeld met stapsgewijze regel-focus. */
export function workedRowHtml({ highlight = '1-2|4-6', code = WORKED_CODE, lang = 'javascript' } = {}) {
  return [
    '<div class="row">',
    '  <div class="col">',
    '    <p class="kicker">Aanpak</p>',
    '    <div class="rows rows--tight">',
    '      <div class="listrow"><span class="n">01</span><div><h3>Data ophalen</h3><p>Regel 1–2: haal de gegevens op en filter ze.</p></div></div>',
    '      <div class="listrow"><span class="n">02</span><div><h3>Functie schrijven</h3><p>Regel 4–6: maak er herbruikbare code van.</p></div></div>',
    '    </div>',
    '  </div>',
    '  <div class="col code-sm">',
    indentLines(terminalHtml({ lang, highlight, text: code, title: lang }), '    '),
    '  </div>',
    '</div>',
  ].join('\n');
}

/**
 * `.cards` met antwoordopties. Alle opties zijn direct zichtbaar; de juiste
 * kaart krijgt `glr-card--accent fragment custom` en licht pas na een klik
 * lime op (zie `.glr-card--accent.fragment.custom` in glr-theme.css).
 */
export function quizCardsHtml({
  options = ['Antwoord A', 'Antwoord B', 'Antwoord C'],
  correct = 1,
  explain = ['Waarom klopt dit (niet)?', 'Dit is het juiste antwoord, omdat …', 'Waarom klopt dit (niet)?'],
} = {}) {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  return [
    '<div class="cards">',
    ...options.map((o, i) => `  <div class="glr-card${i === correct ? ' glr-card--accent fragment custom' : ''}"><span class="k">${letters[i]}</span><h3>${esc(o)}</h3><p>${esc(explain[i] || '')}</p></div>`),
    '</div>',
  ].join('\n');
}

/**
 * @param {string} kind
 * @param {{ number?: number, footerText?: string }} opts
 * @returns {string} slide-body (kan een `<!-- .slide: … -->`-regel bevatten)
 */
export function slideTemplateBody(kind, { number = 1, footerText = 'Vak · Onderwerp' } = {}) {
  const footer = footerHtml(footerText, number);
  switch (kind) {
    case 'hero':
      return [
        '<!-- .slide: class="bleed dark" data-background-color="#111111" -->',
        '',
        '<div class="bar" style="margin-top:150px"></div>',
        '<p class="kicker kicker--lime">Hoofdstuk · Onderwerp</p>',
        '<h1 class="title title--xl" style="color:#fff">Titel van het hoofdstuk</h1>',
        '<p class="lede" style="color:#EDEDED;font-size:30px">Korte inleidende regel.</p>',
        footer,
      ].join('\n');
    case 'columns':
      return [
        '## Titel van de slide',
        '',
        '<div class="row">',
        '  <div class="col">',
        '    <p class="kicker">Links</p>',
        '    <p class="body">Tekst voor de linkerkolom.</p>',
        '  </div>',
        '  <div class="col">',
        '    <p class="kicker">Rechts</p>',
        '    <p class="body">Tekst voor de rechterkolom.</p>',
        '  </div>',
        '</div>',
        '',
        footer,
      ].join('\n');
    case 'cards':
      return [
        '## Drie kernpunten',
        '',
        '<div class="cards">',
        '  <div class="glr-card"><span class="k">01</span><h3>Kernpunt</h3><p>Korte uitleg.</p></div>',
        '  <div class="glr-card glr-card--accent"><span class="k">02</span><h3>Kernpunt</h3><p>Korte uitleg.</p></div>',
        '  <div class="glr-card"><span class="k">03</span><h3>Kernpunt</h3><p>Korte uitleg.</p></div>',
        '</div>',
        '',
        footer,
      ].join('\n');
    case 'steps':
      return [
        '## Stappenplan',
        '',
        '<div class="rows">',
        '  <div class="listrow"><span class="n">01</span><div><h3>Eerste stap</h3><p>Wat gaan we doen?</p></div></div>',
        '  <div class="listrow"><span class="n">02</span><div><h3>Tweede stap</h3><p>Wat gaan we doen?</p></div></div>',
        '  <div class="listrow"><span class="n">03</span><div><h3>Derde stap</h3><p>Wat gaan we doen?</p></div></div>',
        '</div>',
        '',
        footer,
      ].join('\n');
    case 'assignment':
      return [
        '## Aan de slag',
        '',
        '<div class="row">',
        '  <div class="col">',
        '    <div class="opcard"><span class="k">Opdracht</span><h3>Titel van de opdracht</h3><p>Beschrijf wat de studenten gaan doen.</p></div>',
        '  </div>',
        '  <div class="col col--narrow">',
        `    ${timerHtml(15, 'Opdracht')}`,
        '  </div>',
        '</div>',
        '',
        footer,
      ].join('\n');
    case 'assertion':
      return [
        '<p class="kicker">Theorie · Assertion-Evidence</p>',
        '',
        '## Schrijf hier je kernboodschap als één volledige stelling',
        '',
        evidenceRowHtml(),
        '',
        footer,
      ].join('\n');
    case 'worked':
      return [
        '<p class="kicker">Worked Example · Stap voor stap</p>',
        '',
        '## Zo pak je het aan: loop stap voor stap door de code',
        '',
        workedRowHtml(),
        '',
        footer,
      ].join('\n');
    case 'herohook':
      // Het beeld bestaat nog niet: de slide toont een blueprint-vlak met de bestandsnaam tot het beeld er is.
      return [
        `<!-- .slide: class="slide-hero-scrim scrim-left" data-background-image="${assetTarget(number, 'hook', 'onderwerp')}" data-background-size="cover" -->`,
        '',
        '<p class="kicker">Hook · Waarom dit ertoe doet</p>',
        '',
        '## Eén stelling die de les opent',
        '',
        '<p class="lede">Eén korte zin die de spanning zet.</p>',
        '',
        footer,
      ].join('\n');
    case 'splitae':
      return [
        '<!-- .slide: class="slide-split-bleed split-image-right split-60" -->',
        '',
        '<div class="split-text">',
        '<p class="kicker">Bewijs</p>',
        '<h2 class="title">De kop is de bewering, het beeld is het bewijs</h2>',
        '<p class="lede">Eén zin die het beeld duidt.</p>',
        footer,
        '</div>',
        `<div class="split-media"><img src="${assetTarget(number, 'split', 'bewijs')}" alt="Beschrijf wat het beeld laat zien" width="768" height="720" style="--img-pos:50% 50%"></div>`,
      ].join('\n');
    case 'invertcheck':
      return [
        '<!-- .slide: class="slide-invert" -->',
        '',
        '<p class="kicker">Concept Test · Peer Instruction</p>',
        '',
        '## Welke uitspraak klopt?',
        '',
        '<div class="cards">',
        '  <div class="glr-card"><span class="k">A</span><p>Eerste mogelijke uitspraak.</p></div>',
        '  <div class="glr-card"><span class="k">B</span><p>Tweede mogelijke uitspraak.</p></div>',
        '  <div class="glr-card glr-card--accent fragment custom"><span class="k">C</span><p>Derde mogelijke uitspraak.</p></div>',
        '</div>',
        '',
        footer,
      ].join('\n');
    case 'lesplanning':
      return [
        '<!-- .slide: class="lp" -->',
        '',
        '<div class="lp-eyebrow">Vak · Onderwerp</div>',
        '',
        '## Kop van de slide',
        '',
        '<p class="lp-lead">Korte inleidende zin met <strong>nadruk</strong> op wat telt.</p>',
        '',
        '<div class="lp-grid-2 lp-mt-m">',
        '  <div class="lp-zone"><div class="lp-zt">Al gedaan</div><p class="lp-zb">Wat is er al klaar?</p></div>',
        '  <div class="lp-zone lp-zone--blue"><div class="lp-zt">Vandaag</div><p class="lp-zb">Wat gaan we nu doen?</p></div>',
        '</div>',
      ].join('\n');
    case 'quiz':
      return [
        '<p class="kicker">Begripscheck · Denk – stem – overleg</p>',
        '',
        '## Welke uitspraak klopt?',
        '',
        quizCardsHtml(),
        '',
        footer,
      ].join('\n');
    case 'imagetext':
      return [
        '## Titel van de slide',
        '',
        '<div class="row">',
        '  <div class="col vcenter">',
        '    <p class="kicker">Toelichting</p>',
        '    <p class="body">Leg kort uit wat de afbeelding laat zien. De rest vertel je.</p>',
        '  </div>',
        '  <div class="col">',
        '    <figure class="fig-fill img-cover" data-placeholder>',
        `      <img src="${EVIDENCE_PLACEHOLDER}" alt="Beschrijf hier wat de afbeelding laat zien.">`,
        '    </figure>',
        '  </div>',
        '</div>',
        '',
        footer,
      ].join('\n');
    case 'imagebig':
      return [
        '## Titel van de slide',
        '',
        '<figure class="fig-fill" data-placeholder>',
        `  <img src="${EVIDENCE_PLACEHOLDER}" alt="Beschrijf hier wat de afbeelding laat zien.">`,
        '  <figcaption>Bron: …</figcaption>',
        '</figure>',
        '',
        footer,
      ].join('\n');
    case 'imagegrid': {
      const cell = `<figure class="img-cover img-r4x3 img-full" data-placeholder><img src="${EVIDENCE_PLACEHOLDER}" alt="Beschrijf de afbeelding."></figure>`;
      return [
        '## Titel van de slide',
        '',
        '<div class="grid2">',
        ...[1, 2, 3, 4].map(() => `  ${cell}`),
        '</div>',
        '',
        footer,
      ].join('\n');
    }
    case 'bgimage':
      return [
        '<!-- .slide: class="dark" data-background-color="#111111" data-background-size="cover" data-background-opacity="0.5" -->',
        '',
        '<p class="kicker kicker--lime">Onderwerp</p>',
        '',
        '# Titel boven een achtergrondafbeelding',
        '',
        'Kies de afbeelding bij Slide-eigenschappen › Achtergrondafbeelding.',
        '',
        footer,
      ].join('\n');
    case 'sub':
      return ['## Sub-slide', '', 'Inhoud van deze sub-slide.', '', footer].join('\n');
    case 'standard':
    default:
      return [
        '<p class="kicker">Kicker · Onderwerp</p>',
        '',
        '## Titel van de slide',
        '',
        'Hier komt de tekst van je slide.',
        '',
        footer,
      ].join('\n');
  }
}

/** Footer-tekst ("Vak · Onderwerp") van het eerste slide in het deck dat er een heeft. */
export function deckFooterText(deck) {
  for (const s of deck ? deck.slides : []) {
    const m = /<div class="footer"><span>([^<]*)<\/span>/.exec(s.body);
    if (m) return String(m[1]).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  }
  return 'Vak · Onderwerp';
}
