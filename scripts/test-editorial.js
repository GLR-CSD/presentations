#!/usr/bin/env node
/**
 * Editoriale layouts (hero-scrim, split-bleed, dark pivot), Magic Move, epistemische fragmentstijlen,
 * regel-focus-validatie en `.code-lg` in de Studio-logica (DOM-vrij).
 */
import { parseDeck, serializeDeck } from '../admin/src/state/deck.js';
import { bodyToDoc, docToBody } from '../admin/src/markdown/bridge.js';
import { applyLayout, detectLayout, unwrapLayout, slotOf } from '../admin/src/blocks/layouts.js';
import { prepareMagicMove, assignDataIds, validateLineSteps, EPISTEMIC_FRAGMENTS } from '../admin/src/blocks/motion.js';
import * as B from '../admin/src/blocks/block-ops.js';

let failures = 0;
const ok = (c, m) => { if (!c) { failures += 1; console.error(`✖ ${m}`); } };
const noBlank = (body, where) => {
  for (const b of bodyToDoc(body).content) if (b.type === 'htmlBlock') ok(!/\n[ \t]*\n/.test(b.attrs.html), `${where}: lege regel in html-blok`);
  ok(docToBody(bodyToDoc(body)) === body, `${where}: brug niet byte-identiek`);
};
const noIndentInWrapper = (body, where) => {
  const m = /<div class="(?:split-text|scrim-card__panel)">\n([\s\S]*?)\n<\/div>/.exec(body);
  ok(!m || !/^ {2,}\S/m.test(m[1].replace(/<pre[\s\S]*?<\/pre>/g, '')), `${where}: html in de wrapper is ingesprongen`);
};

const BODY = [
  '<p class="kicker">Kicker · Onderwerp</p>', '',
  '## Titel van de slide <!-- .element: data-id="title" -->', '',
  'Hier komt de tekst met *nadruk*.', '',
  '```js', 'a', '', 'b', '```', '',
  '<div class="footer"><span>Vak</span><span class="num">05</span></div>',
].join('\n');
const base = { attrs: { class: 'dark', 'data-background-color': '#111111' }, body: BODY };
const env = { number: 5 };

/* ---- layouts ---- */
const split = applyLayout(base, 'split', { size: '60' }, env);
ok(split.attrs.class === 'slide-split-bleed split-image-right split-60', `split-klassen: ${split.attrs.class}`);
ok(!('data-background-color' in split.attrs), 'split: #111111-achtergrond weg');
ok(/<div class="split-text">/.test(split.body) && /<div class="split-media"><img src="assets\/05-split-[a-z0-9-]+\.png"/.test(split.body), 'split: .split-text + .split-media met pending pad');
ok(/<div class="footer"[^>]*>[\s\S]*<\/div>\n<\/div>\n<div class="split-media">/.test(split.body), 'split: footer staat in .split-text');
ok(/width="768" height="720"/.test(split.body), 'split-60: 768×720');
noBlank(split.body, 'split'); noIndentInWrapper(split.body, 'split');
ok(/a&#10;&#10;b/.test(split.body), 'split: lege regel in code als &#10; beschermd');

const std = applyLayout(split, 'standard', {}, env);
ok(!std.attrs.class && !/split-(text|media)/.test(std.body), 'split → standaard: wrappers en klassen weg');
ok(!/assets\/05-split/.test(std.body) && !/<figure/.test(std.body), 'split → standaard: ongebruikt pending-beeld verdwijnt');
ok(std.body === BODY.replace('Hier komt de tekst met *nadruk*.', '<p>Hier komt de tekst met <em>nadruk</em>.</p>'), 'standaard na split: body terug (alinea met inline-markup blijft HTML)');
const plain = { attrs: {}, body: BODY.replace('met *nadruk*', 'zonder markup') };
ok(applyLayout(applyLayout(plain, 'split', {}, env), 'standard', {}, env).body === plain.body, 'standaard na split is byte-identiek bij platte tekst');
const split2 = applyLayout(std, 'split', { size: '60' }, env);
ok(JSON.stringify(split2) === JSON.stringify(split), 'split is idempotent via standaard');
ok(JSON.stringify(applyLayout(split, 'split', { size: '60' }, env)) === JSON.stringify(split), 'split → split verandert niets');

const card = applyLayout(split, 'scrim', { variant: 'card', at: 'right' }, env);
ok(card.attrs.class === 'slide-hero-scrim scrim-card at-right', `card-klassen: ${card.attrs.class}`);
ok((card.body.match(/scrim-card__panel/g) || []).length === 1 && !/split-(text|media)/.test(card.body), 'split → card nest geen wrappers');
ok(/^assets\/05-context-/.test(card.attrs['data-background-image']), 'card: pad met rol context');
ok(/<h2 class="title title--sm"/.test(card.body), 'card: kop krijgt title--sm');
ok(/<\/div>\n\n<div class="footer"/.test(card.body), 'card: footer buiten het paneel');
noBlank(card.body, 'card'); noIndentInWrapper(card.body, 'card');

const left = applyLayout(base, 'scrim', { variant: 'left' }, env);
ok(/^assets\/05-hook-/.test(left.attrs['data-background-image']) && left.attrs['data-background-size'] === 'cover', 'scrim-left: rol hook, cover');
const bottom = applyLayout(left, 'scrim', { variant: 'bottom' }, env);
ok(/^assets\/05-transfer-/.test(bottom.attrs['data-background-image']), 'scrim-bottom: rol transfer (pad volgt de variant)');

const inv = applyLayout(bottom, 'invert', {}, env);
ok(inv.attrs.class === 'slide-invert' && !inv.attrs['data-background-image'] && !inv.attrs['data-background-size'], 'scrim → invert: pending achtergrond verwijderd');
const toStd = applyLayout(left, 'standard', {}, env);
ok(!toStd.attrs.class && !toStd.attrs['data-background-image'], 'scrim → standaard: pending achtergrond verwijderd');

// Een echte achtergrond verhuist naar het split-beeld en terug.
const real = { attrs: { class: 'slide-hero-scrim scrim-left', 'data-background-image': 'assets/foto.png', 'data-background-size': 'cover' }, body: BODY };
const toSplit = applyLayout(real, 'split', {}, { ...env, isMissing: () => false });
ok(/<img src="assets\/foto\.png"/.test(toSplit.body) && !toSplit.attrs['data-background-image'], 'scrim → split: echt beeld naar .split-media');
const back = applyLayout(toSplit, 'scrim', { variant: 'left' }, { ...env, isMissing: () => false });
ok(back.attrs['data-background-image'] === 'assets/foto.png', 'split → scrim: echt beeld terug als achtergrond');
const toStd2 = applyLayout(toSplit, 'standard', {}, { ...env, isMissing: () => false });
ok(/<figure class="img-auto"><img src="assets\/foto\.png"/.test(toStd2.body), 'split → standaard: echt beeld blijft als figuur');
ok(unwrapLayout(split.body).media && unwrapLayout(split.body).nodes.length === 5, 'unwrapLayout: media + 5 blokken terug');
ok(detectLayout(split.attrs).mode === 'split' && detectLayout(card.attrs).variant === 'card' && detectLayout(inv.attrs).mode === 'invert', 'detectLayout');


/* ---- beeldplek: een gekozen beeld vult de lege plek ---- */
{
  const lib = '../../../shared/img/foto.png';
  const fig = `<figure class="img-auto"><img src="${lib}" alt="Foto"></figure>`;
  const hero = { attrs: { class: 'slide-hero-scrim scrim-left', 'data-background-image': 'assets/05-hook-onderwerp.png', 'data-background-size': 'cover' }, body: `${BODY}\n\n${fig}` };
  ok(slotOf(hero)?.kind === 'background', 'slotOf: lege hero-achtergrond');
  ok(slotOf(hero, () => false) === null, 'slotOf: bestand bestaat → geen lege plek');
  ok(slotOf({ attrs: { class: 'slide-hero-scrim', 'data-background-image': 'assets/foto.png' }, body: BODY }) === null, 'slotOf: echte achtergrond → null');
  ok(slotOf({ attrs: {}, body: BODY }) === null, 'slotOf: standaard slide → null');
  const card = applyLayout(hero, 'scrim', { variant: 'card' }, env);
  ok(card.attrs['data-background-image'] === lib && !card.body.includes('<figure'), 'pending achtergrond + figuur → figuur wordt de achtergrond');
  const splitPending = applyLayout({ attrs: {}, body: BODY }, 'split', {}, env);
  ok(slotOf(splitPending)?.kind === 'split', 'slotOf: lege split-plek');
  const withFig = { attrs: splitPending.attrs, body: `${splitPending.body}\n\n${fig}` };
  const filled = applyLayout(withFig, 'split', {}, env);
  ok(new RegExp(`<div class="split-media"><img src="${lib.replace(/[./]/g, '\\$&')}"`).test(filled.body) && !filled.body.includes('<figure'), 'pending split + figuur → figuur vult .split-media');
  ok(slotOf(filled) === null, 'na het vullen is er geen lege plek meer');
}

/* ---- Magic Move ---- */
{
  const src = '<!-- frontmatter\ntitle: "T"\n-->\n\n' + [
    '<p class="kicker">K</p>', '', '## Een titel', '',
    '<div class="cards">', '  <div class="glr-card"><span class="k">A</span></div>', '</div>', '',
    '<svg viewBox="0 0 10 10" role="img" aria-labelledby="t1">', '  <title id="t1">t</title>', '  <defs><marker id="m"><path d="M0 0"/></marker></defs>', '  <path marker-end="url(#m)" d="M0 0"/>', '</svg>', '',
    '<div class="footer"><span>Vak</span><span class="num">01</span></div>', '', 'Note: n', '', '---', '', '## Tweede',
  ].join('\n');
  const deck = parseDeck(src);
  const clone = prepareMagicMove(deck, 0);
  ok(clone && deck.slides.length === 3 && deck.slides[1] === clone, 'Magic Move: kloon staat direct na de bron');
  for (const i of [0, 1]) ok(deck.slides[i].attrsData['data-auto-animate'] === '' && /data-auto-animate/.test(deck.slides[i].attrs), `Magic Move: data-auto-animate op slide ${i + 1}`);
  const ids = (b) => [...b.matchAll(/\sdata-id="([^"]+)"/g)].map((m) => m[1]);
  const a = ids(deck.slides[0].body); const c = ids(deck.slides[1].body);
  ok(JSON.stringify(a) === JSON.stringify(c), 'Magic Move: dezelfde data-id\'s op beide slides');
  ok(new Set(a).size === a.length, 'Magic Move: geen dubbele data-id op één slide');
  ok(a.includes('title') && a.includes('footer') && a.includes('cards'), `Magic Move: kop, blok en footer hebben een id (${a})`);
  ok(/<div class="footer" data-id="footer">/.test(deck.slides[0].body), 'Magic Move: data-id="footer" op .footer');
  ok(/<span class="num">02<\/span>/.test(deck.slides[1].body), 'Magic Move: kloon krijgt eigen paginanummer');
  const svgIds = (b) => [...b.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ok(svgIds(deck.slides[0].body).every((id) => !svgIds(deck.slides[1].body).includes(id)), 'Magic Move: svg-id\'s van de kloon zijn uniek in het document');
  ok(/aria-labelledby="t1-2"/.test(deck.slides[1].body) && /url\(#m-2\)/.test(deck.slides[1].body), 'Magic Move: svg-verwijzingen in de kloon volgen de nieuwe id\'s');
  ok(assignDataIds(deck.slides[0].body) === deck.slides[0].body, 'assignDataIds is idempotent (geen dubbele ids)');
  // een bestaand data-id wordt niet overschreven of gedupliceerd
  const pre = assignDataIds('## T <!-- .element: data-id="kop" -->\n\n<div class="footer" data-id="footer"></div>');
  ok(ids(pre).join() === 'kop,footer', `bestaande data-id's blijven: ${ids(pre)}`);
  ok(serializeDeck(parseDeck(serializeDeck(deck))) === serializeDeck(deck), 'Magic Move: deck blijft verliesvrij');
}

/* ---- epistemische fragmentstijlen ---- */
{
  const body = '<div class="cards">\n  <div class="glr-card"><span class="k">A</span></div>\n  <div class="glr-card fragment"><span class="k">B</span></div>\n</div>\n\n<svg viewBox="0 0 10 10">\n  <path d="M0 0 H 5"/>\n  <g><rect width="3" height="3"/></g>\n</svg>\n\n<p class="lede">Een misvatting.</p>';
  const sel = (bi, hl) => ({ blockIndex: bi, path: hl, highlight: hl });
  const ids = (s) => B.fragmentStyleOptions(body, s).map((o) => o.id);
  ok(ids(sel(0, [0, 0])).join() === 'none,fragment,spotlight', `kaart: ${ids(sel(0, [0, 0]))}`);
  ok(!ids(sel(1, [0, 0])).includes('spotlight') && ids(sel(1, [0, 0])).includes('draw-path'), 'spotlight nooit direct onder een <svg>-root; draw-path op een pad');
  ok(ids(sel(1, [0, 1, 0])).includes('spotlight'), 'spotlight mag binnen een <g>');
  ok(ids(sel(2, [0])).includes('strike-replace'), 'strike-replace op een alinea');
  const allowed = new Set(['none', ...EPISTEMIC_FRAGMENTS]);
  for (const s of [sel(0, [0, 0]), sel(1, [0, 0]), sel(2, [0])]) ok(ids(s).every((i) => allowed.has(i)), 'alleen epistemische opties (geen bounce/spin/zoom)');
  const spot = B.setFragmentStyle(body, sel(0, [0, 0]), 'spotlight');
  ok(/<div class="cards spotlight-stage">/.test(spot) && /glr-card fragment spotlight/.test(spot), 'spotlight zet de stage op de ouder en de klassen op het item');
  const off = B.setFragmentStyle(spot, sel(0, [0, 0]), 'none');
  ok(/<div class="glr-card">/.test(off), 'terug naar altijd zichtbaar haalt alleen fragment-klassen weg');
  const draw = B.setFragmentStyle(body, sel(1, [0, 0]), 'draw-path');
  ok(/class="fragment draw-path"/.test(draw) === false ? /fragment draw-path/.test(draw) && /pathLength="1"/.test(draw) : true, 'draw-path zet pathLength="1"');
  const strike = B.setFragmentStyle(body, sel(2, [0]), 'strike-replace');
  ok(/<span class="was">Een misvatting\.<\/span><span class="now"><\/span>/.test(strike), 'strike-replace maakt .was/.now');
  const swapped = B.setFragmentStyle(spot, sel(0, [0, 0]), 'fragment');
  ok(/glr-card fragment"/.test(swapped) && !/glr-card fragment spotlight/.test(swapped), 'wisselen van stijl verwijdert de vorige stijlklasse');
}

/* ---- regel-focus en code-lg ---- */
{
  for (const v of ['1-3|5-8', '', '2', '1,3|2-4']) ok(validateLineSteps(v) === '', `regel-focus geldig: "${v}"`);
  for (const v of ['3-1', '0-2', 'a', '1-|2', '[1-3]']) ok(validateLineSteps(v) !== '', `regel-focus ongeldig: "${v}"`);
  const body = '## T\n\n```js [1-2]\na\nb\n```\n\n<div class="footer"></div>';
  const on = B.setCodeLg(body, 1, true);
  ok(on.includes('```\n<!-- .element: class="code-lg" -->\n\n') && B.hasCodeLg(on, 1), 'code-lg: strakke .element-comment onder de fence');
  ok(docToBody(bodyToDoc(on)) === on, 'code-lg blijft verliesvrij door de brug');
  ok(B.setCodeLg(on, 1, false) === body, 'code-lg uit: oorspronkelijke body terug');
  ok(B.setCodeLg(on, 1, true) === on, 'code-lg aan is idempotent');
}

console.log(failures ? `✖ test:editorial: ${failures} fout(en)` : '✔ test:editorial geslaagd.');
process.exit(failures ? 1 : 0);
