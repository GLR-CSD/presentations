#!/usr/bin/env node
/** Coach-deckchecks: visuele monotonie, ontbrekend visueel bewijs en decoratieve transities. */
import { parseDeck } from '../admin/src/state/deck.js';
import { analyzeDeck } from '../admin/src/pedagogy/coach.js';

let failures = 0;
const ok = (c, m) => { if (!c) { failures += 1; console.error(`✖ ${m}`); } };

const card = (n) => `## Kaartenslide ${n}\n\n<div class="cards">\n  <div class="glr-card"><span class="k">A</span><p>tekst</p></div>\n</div>`;
const mk = (parts, fm = 'title: "T"') => parseDeck(`<!-- frontmatter\n${fm}\n-->\n\n${parts.join('\n\n---\n\n')}\n`);
const ids = (deck, i) => analyzeDeck(deck, i).map((t) => t.id);
const has = (deck, i, prefix) => ids(deck, i).some((id) => id.startsWith(prefix));

// Monotonie
const four = mk([1, 2, 3, 4].map(card));
ok(has(four, 1, 'deck:monotony'), '4 lichte slides → monotonie-tip');
ok(!has(mk([1, 2, 3].map(card)), 1, 'deck:monotony'), '3 lichte slides → geen tip');
const svgSlide = '## Diagram\n\n<svg viewBox="0 0 10 10" role="img">\n  <title>t</title>\n  <path d="M0 0 H 5"/>\n</svg>';
ok(!has(mk([card(1), card(2), svgSlide, card(4), card(5)]), 1, 'deck:monotony'), 'een diagram-svg doorbreekt de reeks');
const timer = '## Timer\n\n<div class="timer"><svg viewBox="0 0 10 10"><circle r="3"/></svg></div>\n\n<div class="footer"><svg viewBox="0 0 4 4"></svg></div>';
ok(has(mk([card(1), card(2), timer, card(4)]), 1, 'deck:monotony'), 'timer-/footer-svg doorbreekt de reeks niet');
const dark = '<!-- .slide: class="slide-invert" -->\n## Donker\n\n- a';
ok(!has(mk([card(1), card(2), dark, card(4), card(5)]), 1, 'deck:monotony'), 'slide-invert doorbreekt de reeks');
const mono = analyzeDeck(four, 1).find((t) => t.id.startsWith('deck:monotony'));
ok(mono && mono.actions.length >= 2 && /Sparkline/.test(mono.principle), 'monotonie-tip heeft acties en noemt Sparkline-ritme');
const r = mono.actions[0].run(four.slides[1].body, '');
ok(r.attrs && /slide-invert/.test(r.attrs.class || ''), 'actie "Dark Pivot" levert attrs met slide-invert');

// Visueel bewijs
const theory = '## Cognitieve belasting\n\nCognitieve belasting is de mentale inspanning die nodig is om nieuwe informatie te verwerken.\n\n- intrinsiek\n- extraneus\n- germane';
const noEv = mk([theory]);
ok(has(noEv, 0, 'deck:evidence'), 'theorie-slide met tekst zonder bewijs → evidence-tip');
const t = analyzeDeck(noEv, 0).find((x) => x.id === 'deck:evidence');
ok(t && t.actions.some((a) => a.ui === 'gemini') && t.actions.some((a) => a.ui === 'blueprints'), 'evidence-tip biedt Gemini en blueprints');
ok(!has(mk([`${theory}\n\n<figure class="img-auto"><img src="assets/x.png" alt=""></figure>`]), 0, 'deck:evidence'), 'img wist de evidence-tip');
ok(!has(mk([`<!-- .slide: data-background-image="assets/x.png" -->\n${theory}`]), 0, 'deck:evidence'), 'achtergrondafbeelding wist de evidence-tip');
ok(!has(mk([`${theory}\n\n${svgSlide}`]), 0, 'deck:evidence'), 'diagram-svg wist de evidence-tip');
ok(has(mk([`${theory}\n\n<div class="footer"><svg viewBox="0 0 4 4"></svg></div>`]), 0, 'deck:evidence'), 'footer-svg telt niet als bewijs');

// Transities
const withTr = (a, fm) => mk([`${a}\n## Slide\n\n- a`], fm);
for (const v of ['zoom', 'convex', 'cube', 'concave']) {
  ok(has(withTr(`<!-- .slide: data-transition="${v}" -->`), 0, 'deck:transition-slide'), `data-transition="${v}" wordt geflagd`);
  ok(has(withTr('', `title: "T"\ntransition: ${v}`), 0, 'deck:transition-deck'), `frontmatter transition: ${v} wordt geflagd`);
}
for (const v of ['slide', 'fade', 'none']) {
  ok(!has(withTr(`<!-- .slide: data-transition="${v}" -->`), 0, 'deck:transition'), `data-transition="${v}" niet geflagd`);
  ok(!has(withTr('', `title: "T"\ntransition: ${v}`), 0, 'deck:transition'), `frontmatter transition: ${v} niet geflagd`);
}
ok(!has(withTr('<!-- .slide: data-auto-animate -->'), 0, 'deck:transition'), 'data-auto-animate niet geflagd');
const fix = analyzeDeck(withTr('<!-- .slide: data-transition="zoom" -->'), 0).find((x) => x.id === 'deck:transition-slide');
const fr = fix.actions[0].run('## Slide', '');
ok(fr.attrs && !('data-transition' in fr.attrs), 'slide-actie verwijdert data-transition');

// Een live formulier-demo is visueel bewijs; platte tekst niet.
const demoSlide = '<p class="kicker">Concept</p>\n\n## Een formulier verstuurt de velden\n\n<div class="browser"><form><input type="text" aria-label="Naam"></form></div>\n\nEen alinea met uitleg.';
const textSlide = '<p class="kicker">Concept</p>\n\n## Een formulier verstuurt de velden\n\nEen alinea met uitleg.';
ok(!has(mk([demoSlide]), 0, 'deck:evidence'), 'live formulier-demo telt als visueel bewijs');
ok(has(mk([textSlide]), 0, 'deck:evidence'), 'platte tekst heeft nog steeds geen visueel bewijs');

console.log(failures ? `✖ test:coach: ${failures} fout(en)` : '✔ test:coach geslaagd.');
process.exit(failures ? 1 : 0);
