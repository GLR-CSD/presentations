#!/usr/bin/env node
/**
 * Bouwt de centrale portaalpagina (dist/index.html).
 *
 * Scant recursief alle mappen onder `presentations/` en beschouwt elke map
 * met een `index.html` en/of `slides.md` als een presentatie. Titel, cohort,
 * leerjaar, periode en tags komen uit de YAML-frontmatter van `slides.md`,
 * anders uit de <title> van index.html, anders uit de mapnaam.
 *
 * Presentaties worden gegroepeerd in platte secties (leerjaar › vak) met
 * zoekfunctie, filters en een mobielvriendelijke, compacte kop.
 *
 * Gebruik:  npm run build:index
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildHtmlShell, shellNameFor } from './lib/html-shell.js';
import { scanMedia } from './lib/media-manifest.js';
import { pdfUrl, computeDeckHash, listPdfAssets, pdfStatus } from './lib/pdf-assets.js';
import { parseModule, periodeForModule, prettifySegment, entrySubject } from '../admin/src/ui/util.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const presentationsRoot = path.join(root, 'presentations');
const distDir = path.join(root, 'dist');

// dist/index.html staat in de deploy naast `presentations/` en `shared/`;
// de links beginnen daarom met `presentations/`.
const WEB_PREFIX = 'presentations';

/** Escapecode voor veilige HTML-interpolatie. */
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

/**
 * Leest eenvoudige `key: value`-frontmatter uit een markdownbestand.
 * Ondersteunt zowel het nieuwe `<!-- frontmatter … -->`-formaat (dat het CMS
 * schrijft en dat de `---` slide-scheidingstekens van Reveal.js ongemoeid laat)
 * als het oudere `--- … ---`-formaat (backwards-compatibility).
 */
function readFrontmatter(file) {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const match = content.match(
      /^(?:<!--\s*frontmatter\r?\n([\s\S]*?)\r?\n-->|---\r?\n([\s\S]*?)\r?\n---)/
    );
    if (!match) return {};
    const block = match[1] ?? match[2] ?? '';
    const data = {};
    for (const line of block.split(/\r?\n/)) {
      const kv = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
      if (!kv) continue;
      let value = kv[2].trim().replace(/^["']|["']$/g, '');
      if (/^\[.*\]$/.test(value)) {
        value = value.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
      }
      data[kv[1]] = value;
    }
    return data;
  } catch {
    return {};
  }
}

/** Leest de <title> uit index.html als nette titel (zonder GLR-suffix). */
function readHtmlTitle(file) {
  try {
    const match = fs.readFileSync(file, 'utf8').match(/<title>([\s\S]*?)<\/title>/i);
    if (!match) return '';
    return match[1].replace(/\s+/g, ' ').trim().replace(/\s*[—–|-]\s*GLR\b.*$/i, '').trim();
  } catch {
    return '';
  }
}

/** Van `p1-html-css-basics` naar "Html css basics". */
function prettifyName(slug) {
  const cleaned = slug.replace(/^[0-9]+[-_]/, '').replace(/[-_]+/g, ' ').trim();
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

/**
 * Is dit .md-bestand een reveal-deck? `slides.md` is dat altijd; andere
 * bestanden alleen als ze met frontmatter beginnen. Zo voorkomen we dat losse
 * notitie-/README-bestanden onterecht een slide-shell krijgen.
 */
function isDeckMarkdown(file) {
  if (path.basename(file) === 'slides.md') return true;
  // VISUAL_PROMPTS.md (Gemini-beeldprompts) staat naast slides.md maar is nooit een presentatie.
  if (/^VISUAL_PROMPTS\.md$/i.test(path.basename(file))) return false;
  try {
    return /^(---|<!--\s*frontmatter)/.test(fs.readFileSync(file, 'utf8'));
  } catch {
    return false;
  }
}

/**
 * Genereert voor elk deck-`.md` zonder bijbehorende `.html`-shell automatisch
 * de standaard GLR-shell (naast het .md-bestand). Geeft de paden van de nieuw
 * gegenereerde shells terug, zodat de aanroeper ze naar `dist/` kan spiegelen.
 */
function generateMissingShells(dir, created) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      generateMissingShells(full, created);
      continue;
    }
    if (!entry.isFile() || !/\.md$/i.test(entry.name) || !isDeckMarkdown(full)) continue;

    const shellPath = path.join(dir, shellNameFor(entry.name));
    if (fs.existsSync(shellPath)) continue;

    const depth = path.relative(root, dir).split(path.sep).length;
    const prefix = '../'.repeat(depth);
    const fm = readFrontmatter(full);
    const title = fm.title || prettifyName(path.basename(dir));
    fs.writeFileSync(shellPath, buildHtmlShell({ prefix, mdFile: entry.name, title }));
    created.push(shellPath);
    console.log(`  ✚ shell gegenereerd: ${path.relative(root, shellPath)}`);
  }
}

function collect(dir, found) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const fileNames = entries.filter((e) => e.isFile()).map((e) => e.name);
  const rel = path.relative(presentationsRoot, dir).split(path.sep).join('/');
  const hasIndex = fileNames.includes('index.html');
  const deckMd = entries.find(
    (e) => e.isFile() && /\.md$/i.test(e.name) && isDeckMarkdown(path.join(dir, e.name))
  );

  if (hasIndex || deckMd) {
    // Primaire markdown: `slides.md` heeft voorkeur, anders het deck-.md-bestand.
    const mdName = fileNames.includes('slides.md') ? 'slides.md' : (deckMd ? deckMd.name : null);
    const mdPath = mdName ? path.join(dir, mdName) : null;
    const fm = mdPath && fs.existsSync(mdPath) ? readFrontmatter(mdPath) : {};
    const shell = mdName ? shellNameFor(mdName) : 'index.html';
    // Module: frontmatter, anders `module-<n>` in het pad. Periode volgt uit de module
    // (module 1–2 = periode 1, 3–4 = periode 2); zonder module geldt de frontmatter.
    const module = parseModule(fm.module) ?? parseModule((rel.match(/(?:^|\/)module-(\d)(?:\/|$)/) || [])[1]);
    found.push({
      path: rel,
      name: fm.title || readHtmlTitle(path.join(dir, 'index.html')) || prettifyName(path.basename(dir)),
      cohort: fm.cohort || '',
      leerjaar: fm.leerjaar ?? '',
      module: module ?? '',
      periode: module != null ? periodeForModule(module) : (fm.periode ?? ''),
      vak: entrySubject({ md: `presentations/${rel}/x` }),
      auteur: fm.auteur || '',
      tags: Array.isArray(fm.tags) ? fm.tags : [],
      // Standaard decks hebben een index.html (map-link); gegenereerde shells
      // voor losse `<naam>.md`-decks linken direct naar `<naam>.html`.
      href: hasIndex ? `./${WEB_PREFIX}/${rel}/` : `./${WEB_PREFIX}/${rel}/${shell}`,
      hasPdf: hasIndex,
      // Voor het statische deck-manifest van de GLR Slide Studio:
      mdFile: mdName || null,
      htmlFile: hasIndex ? 'index.html' : (mdName ? shell : null),
      family: mdName ? 'markdown' : 'html',
    });
    return;
  }

  for (const entry of entries.filter((e) => e.isDirectory())) {
    collect(path.join(dir, entry.name), found);
  }
}

// --- Groepering: leerjaar/spoor › vak › les ----------------------------------
const TRACK_LABELS = { 'jaar-1': 'Jaar 1', 'jaar-2': 'Jaar 2', orientatieklas: 'Oriëntatieklas', vmbo: 'VMBO' };
const TRACK_ORDER = Object.keys(TRACK_LABELS);
const VAK_LABELS = { 'keuzevak-mvi-k09': 'Keuzevak MVI', csd: 'CSD', 'minor-immersive-design': 'Minor Immersive Design' };
const COHORT_RE = /^\d{4}\s*[–-]\s*\d{4}$/;

/** Haalt cohort, spoor (`jaar-1`) en vakmap uit `cohort/spoor/vak/module-n/deck`. */
function pathParts(item) {
  const seg = item.path.split('/');
  const cohort = COHORT_RE.test(seg[0]) ? seg[0] : '';
  const rest = cohort ? seg.slice(1) : seg;
  const structured = rest.length >= 3;
  return { cohortSeg: cohort, track: structured ? rest[0] : '', vakFolder: structured ? rest[1] : '' };
}

const trackLabel = (track) => (track ? (TRACK_LABELS[track] || prettifySegment(track)) : 'Overig');
const vakLabel = (folder) => (folder ? (VAK_LABELS[folder] || prettifySegment(folder)) : '');

function trackRank(track) {
  const i = TRACK_ORDER.indexOf(track);
  return i === -1 ? TRACK_ORDER.length : i;
}

/** Groepeert lessen in gesorteerde spoor- en vakgroepen. */
function groupItems(items) {
  const tracks = new Map();
  for (const item of items) {
    if (!tracks.has(item.track)) tracks.set(item.track, new Map());
    const vaks = tracks.get(item.track);
    if (!vaks.has(item.vakFolder)) vaks.set(item.vakFolder, []);
    vaks.get(item.vakFolder).push(item);
  }
  const byModuleThenName = (a, b) => (Number(a.module) || 99) - (Number(b.module) || 99)
    || a.name.localeCompare(b.name, 'nl', { numeric: true });
  return [...tracks.entries()]
    .sort(([a], [b]) => trackRank(a) - trackRank(b) || trackLabel(a).localeCompare(trackLabel(b), 'nl'))
    .map(([track, vaks]) => ({
      track,
      label: trackLabel(track),
      vaks: [...vaks.entries()]
        .sort(([a], [b]) => vakLabel(a).localeCompare(vakLabel(b), 'nl'))
        .map(([folder, list]) => ({ label: vakLabel(folder), items: list.sort(byModuleThenName) })),
    }));
}

function renderLeaf(item) {
  const metaParts = [item.module && `Module ${item.module}`, item.periode && `Periode ${item.periode}`]
    .filter(Boolean)
    .map((part) => `<span class="meta-item">${escapeHtml(part)}</span>`)
    .join('');
  const tags = item.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('');
  const search = [item.name, item.path, item.cohort, item.auteur, item.leerjaar, item.periode, item.module && `module ${item.module}`, ...item.tags]
    .filter(Boolean).join(' ').toLowerCase();
  const metaBlock = metaParts || tags ? `\n            <div class="meta">${metaParts}${tags}</div>` : '';

  let pdfLink = '';
  if (item.hasPdf) {
    if (item.pdfStatus === 'missing') {
      pdfLink = '<span class="pdf-note" title="De PDF wordt nog gegenereerd">PDF volgt</span>';
    } else {
      const note = item.pdfStatus === 'outdated'
        ? '<span class="pdf-note" title="Deze PDF is van een eerdere versie; de nieuwe wordt gegenereerd.">oude versie</span>'
        : '';
      pdfLink = `<a class="btn" href="${pdfUrl(item.path)}" download>PDF</a>${note}`;
    }
  }
  const editHref = item.mdFile
    ? `./admin/?deck=${encodeURIComponent(`presentations/${item.path}/${item.mdFile}`)}`
    : '';
  const menu = editHref
    ? `<details class="more teacher-only"><summary aria-label="Meer acties voor ${escapeHtml(item.name)}"><span aria-hidden="true">⋯</span></summary><div class="more-pop"><a href="${editHref}">Bewerken in Studio</a></div></details>`
    : '';
  const links = pdfLink || menu ? `\n          <div class="links">${pdfLink}${menu}</div>` : '';

  return `
        <li class="leaf" data-search="${escapeHtml(search)}" data-module="${escapeHtml(item.module)}" data-periode="${escapeHtml(item.periode)}" data-vak="${escapeHtml(item.vak)}" data-jaar="${escapeHtml(item.track)}" data-cohort="${escapeHtml(item.cohortSeg)}">
          <div class="leaf-main">
            <a class="leaf-link" href="${item.href}" target="_blank" rel="noopener noreferrer"><span class="leaf-title" data-title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span></a>${metaBlock}
          </div>${links}
        </li>`;
}

function renderGroups(groups) {
  return groups.map((g) => {
    const vaks = g.vaks.map((v) => `
      <div class="vak-group">${v.label ? `
        <h3 class="vak-h">${escapeHtml(v.label)} <span class="count">${v.items.length}</span></h3>` : ''}
        <ul class="cards">${v.items.map(renderLeaf).join('')}
        </ul>
      </div>`).join('');
    const total = g.vaks.reduce((sum, v) => sum + v.items.length, 0);
    return `
    <section class="track" data-track="${escapeHtml(g.track)}">
      <h2 class="track-h">${escapeHtml(g.label)} <span class="count">${total}</span></h2>${vaks}
    </section>`;
  }).join('\n');
}

// Client-side: live zoeken, filters (selects + leerjaar-chips), actieve filter-chips,
// filterpaneel op mobiel en het ⋯-menu per kaart.
const clientJs = `
(function () {
  var main = document.getElementById('tree');
  if (!main) return;
  function $(id) { return document.getElementById(id); }
  function qsa(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }

  var input = $('q');
  var clearBtn = $('clear');
  var stats = $('stats');
  var searchBox = input.closest('.search');
  var totalLabel = stats.getAttribute('data-total') || '';
  var leaves = qsa(main, '.leaf');
  var groups = qsa(main, '.vak-group');
  var tracks = qsa(main, '.track');
  var selects = qsa(document, 'select[data-filter]');
  var chips = qsa(document, '.chip[data-jaar]');
  var activeBox = $('active');
  var toggle = $('f-toggle');
  var panel = $('f-panel');
  var badge = $('f-badge');
  var nomatch = $('nomatch');
  var nomatchQ = $('nomatch-q');
  var menus = qsa(main, 'details.more');
  var state = { jaar: '' };
  var keys = ['jaar'].concat(selects.map(function (s) { return s.getAttribute('data-filter'); }));

  function selectFor(key) {
    return selects.filter(function (s) { return s.getAttribute('data-filter') === key; })[0];
  }
  function val(key) {
    if (key === 'jaar') return state.jaar;
    var sel = selectFor(key);
    return sel ? sel.value : '';
  }
  function setVal(key, v) {
    if (key === 'jaar') state.jaar = v;
    else { var sel = selectFor(key); if (sel) sel.value = v; }
  }
  function labelFor(key) {
    if (key === 'jaar') {
      var chip = chips.filter(function (c) { return c.getAttribute('data-jaar') === state.jaar; })[0];
      return chip ? chip.textContent : state.jaar;
    }
    var sel = selectFor(key);
    return sel.options[sel.selectedIndex].text;
  }
  function activeKeys() { return keys.filter(function (k) { return val(k) !== ''; }); }

  function highlight(el, text, term) {
    if (!term) { el.textContent = text; return; }
    var idx = text.toLowerCase().indexOf(term);
    if (idx < 0) { el.textContent = text; return; }
    el.textContent = '';
    el.appendChild(document.createTextNode(text.slice(0, idx)));
    var mark = document.createElement('mark');
    mark.textContent = text.slice(idx, idx + term.length);
    el.appendChild(mark);
    el.appendChild(document.createTextNode(text.slice(idx + term.length)));
  }

  function passesFilters(leaf) {
    return keys.every(function (k) {
      return val(k) === '' || leaf.getAttribute('data-' + k) === val(k);
    });
  }

  function visibleCount(el) { return el.querySelectorAll('.leaf:not([hidden])').length; }

  function renderActive(active) {
    activeBox.textContent = '';
    active.forEach(function (key) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'active-chip';
      b.setAttribute('aria-label', 'Filter ' + labelFor(key) + ' verwijderen');
      b.textContent = labelFor(key) + ' \\u00d7';
      b.addEventListener('click', function () { setVal(key, ''); apply(); syncUrl(); });
      activeBox.appendChild(b);
    });
    if (active.length > 1) {
      var all = document.createElement('button');
      all.type = 'button';
      all.className = 'active-clear';
      all.textContent = 'Wis filters';
      all.addEventListener('click', function () { resetAll(false); });
      activeBox.appendChild(all);
    }
  }

  function apply() {
    var value = input.value;
    searchBox.classList.toggle('has-value', value.length > 0);
    var term = value.trim().toLowerCase();
    var active = activeKeys();
    var narrowed = !!term || active.length > 0;
    var matches = 0;
    leaves.forEach(function (leaf) {
      var hit = passesFilters(leaf) && (!term || (leaf.getAttribute('data-search') || '').indexOf(term) !== -1);
      leaf.hidden = !hit;
      var t = leaf.querySelector('.leaf-title');
      highlight(t, t.getAttribute('data-title'), hit ? term : '');
      if (hit) matches += 1;
    });
    groups.forEach(function (g) {
      var n = visibleCount(g);
      g.hidden = n === 0;
      var c = g.querySelector('.vak-h .count');
      if (c) c.textContent = n;
    });
    tracks.forEach(function (t) {
      var n = visibleCount(t);
      t.hidden = n === 0;
      t.querySelector('.track-h .count').textContent = n;
    });
    chips.forEach(function (c) {
      c.setAttribute('aria-pressed', c.getAttribute('data-jaar') === state.jaar ? 'true' : 'false');
    });
    var panelCount = active.filter(function (k) { return k !== 'jaar'; }).length;
    badge.textContent = panelCount;
    badge.hidden = panelCount === 0;
    renderActive(active);
    stats.textContent = narrowed ? (matches === 1 ? '1 resultaat' : matches + ' resultaten') : totalLabel;
    nomatch.hidden = matches > 0 || leaves.length === 0;
    nomatchQ.textContent = term ? ' voor \\u2018' + value.trim() + '\\u2019' : '';
  }

  // Zoekterm en filters in de URL (?q=…&jaar=jaar-1&module=2&periode=1&vak=Beroeps)
  // zodat een gefilterd overzicht deelbaar en herlaadbaar is.
  var canSync = !!(window.history && history.replaceState && window.URL && window.URLSearchParams);

  function syncUrl() {
    if (!canSync) return;
    var url = new URL(location.href);
    var term = input.value.trim();
    if (term) url.searchParams.set('q', term); else url.searchParams.delete('q');
    keys.forEach(function (k) {
      if (val(k)) url.searchParams.set(k, val(k)); else url.searchParams.delete(k);
    });
    if (url.href !== location.href) history.replaceState(history.state, '', url.href);
  }

  function loadFromUrl() {
    if (!canSync) return;
    var params = new URLSearchParams(location.search);
    input.value = params.get('q') || '';
    var wantedJaar = params.get('jaar') || '';
    state.jaar = chips.some(function (c) { return c.getAttribute('data-jaar') === wantedJaar; }) ? wantedJaar : '';
    selects.forEach(function (sel) {
      var wanted = params.get(sel.getAttribute('data-filter')) || '';
      sel.value = Array.prototype.some.call(sel.options, function (o) { return o.value === wanted; }) ? wanted : '';
    });
    apply();
    if (activeKeys().some(function (k) { return k !== 'jaar'; })) setPanel(true);
  }

  function resetAll(withSearch) {
    keys.forEach(function (k) { setVal(k, ''); });
    if (withSearch) input.value = '';
    apply();
    syncUrl();
  }

  function setPanel(open) {
    panel.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  selects.forEach(function (sel) {
    sel.addEventListener('change', function () { apply(); syncUrl(); });
  });
  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      state.jaar = c.getAttribute('data-jaar');
      apply();
      syncUrl();
    });
  });
  toggle.addEventListener('click', function () { setPanel(!panel.classList.contains('open')); });
  input.addEventListener('input', function () { apply(); syncUrl(); });
  clearBtn.addEventListener('click', function () { input.value = ''; apply(); syncUrl(); input.focus(); });
  $('nomatch-reset').addEventListener('click', function () { resetAll(true); input.focus(); });
  window.addEventListener('popstate', loadFromUrl);

  // ⋯-menu: één tegelijk open; sluit bij klik buiten het menu of met Esc.
  menus.forEach(function (m) {
    m.addEventListener('toggle', function () {
      if (m.open) menus.forEach(function (o) { if (o !== m) o.open = false; });
    });
  });
  document.addEventListener('click', function (e) {
    menus.forEach(function (m) { if (m.open && !m.contains(e.target)) m.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openMenu = menus.filter(function (m) { return m.open; })[0];
    if (openMenu) { openMenu.open = false; openMenu.querySelector('summary').focus(); return; }
    if (panel.classList.contains('open') && panel.contains(document.activeElement)) {
      setPanel(false);
      toggle.focus();
    }
  });

  loadFromUrl();
})();
`;

// Genereer eerst ontbrekende .html-shells voor deck-`.md`-bestanden, zodat
// een nieuw in het CMS aangemaakt `.md` automatisch een werkende Reveal.js-
// presentatie wordt (en op de portaalpagina verschijnt).
const createdShells = [];
if (fs.existsSync(presentationsRoot)) generateMissingShells(presentationsRoot, createdShells);

const presentations = [];
if (fs.existsSync(presentationsRoot)) collect(presentationsRoot, presentations);
presentations.sort((a, b) => a.path.localeCompare(b.path, 'nl'));

// PDF-status per deck (release-assets vs. huidige content-hash). Zonder token
// of bij een API-fout is de status 'unknown' en tonen we gewoon de link.
const pdfAssets = await listPdfAssets();
if (!pdfAssets) console.warn('⚠️  PDF-status onbekend (geen GITHUB_TOKEN of API-fout); PDF-links worden ongecontroleerd getoond.');
for (const p of presentations) {
  if (p.hasPdf) p.pdfStatus = pdfStatus(pdfAssets, p.path, pdfAssets ? computeDeckHash(p.path) : '');
}

for (const p of presentations) Object.assign(p, pathParts(p));
const groups = groupItems(presentations);
const groupsHtml = renderGroups(groups);
const totalPresentations = presentations.length;
const summary = `${totalPresentations} ${totalPresentations === 1 ? 'les' : 'lessen'}`;
const cohorts = [...new Set(presentations.map((p) => p.cohortSeg).filter(Boolean))].sort();

/** `<option>`-lijst voor een filter: "Alle" + de unieke, gesorteerde waarden. */
function filterOptions(values, label) {
  const unique = [...new Set(values.filter((v) => v !== '' && v != null).map(String))].sort((a, b) => a.localeCompare(b, 'nl', { numeric: true }));
  return ['<option value="">Alle</option>', ...unique.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(label(v))}</option>`)].join('');
}

const filterSelects = [
  ...(cohorts.length > 1 ? [{ key: 'cohort', label: 'Cohort', values: presentations.map((p) => p.cohortSeg), text: (v) => v }] : []),
  { key: 'periode', label: 'Periode', values: presentations.map((p) => p.periode), text: (v) => `Periode ${v}` },
  { key: 'module', label: 'Module', values: presentations.map((p) => p.module), text: (v) => `Module ${v}` },
  { key: 'vak', label: 'Vak', values: presentations.map((p) => p.vak), text: (v) => v },
].map((f) => `<label class="f-field"><span>${f.label}</span><select id="f-${f.key}" data-filter="${f.key}">${filterOptions(f.values, f.text)}</select></label>`).join('\n          ');

const trackChips = ['<button type="button" class="chip" data-jaar="" aria-pressed="true">Alle</button>',
  ...groups.filter((g) => g.track).map((g) => `<button type="button" class="chip" data-jaar="${escapeHtml(g.track)}" aria-pressed="false">${escapeHtml(g.label)}</button>`)].join('\n          ');

const empty = '<p class="empty">Nog geen presentaties gevonden onder <code>presentations/</code>.</p>';

const css = `
    *{box-sizing:border-box}
    :root{--pad:16px}
    @media (min-width:600px){:root{--pad:24px}}
    html{-webkit-text-size-adjust:100%}
    body{margin:0;background:var(--stock);color:var(--key);font-family:var(--font-body);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}
    a{color:var(--key)}
    a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:4px solid var(--mark);outline-offset:2px;box-shadow:0 0 0 2px #000}
    .wrap{max-width:1040px;margin:0 auto;padding:0 var(--pad) 48px}
    html:not(.is-teacher) .teacher-only{display:none}
    .is-teacher .guest-only{display:none}

    /* masthead: scrollt gewoon weg */
    .mast{display:flex;align-items:center;gap:10px;padding:14px 0 6px}
    .mast img{height:32px;width:32px;display:block}
    .mast .imprint{font:600 12px var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--key-mute)}
    .mast .cohort{margin-left:auto;font:600 12px var(--font-mono);letter-spacing:.06em;color:var(--key-mute)}
    h1{font-family:var(--font-display);font-weight:800;font-stretch:100%;letter-spacing:-.01em;font-size:clamp(28px,6vw,40px);line-height:1.1;margin:6px 0 10px;color:#000}
    h1 span{background:var(--mark);padding:0 .2em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
    .subtitle{display:none;margin:0 0 14px;color:var(--key-soft);max-width:60ch}

    /* zoekbalk + leerjaar-chips + filters: het enige plakkerige deel */
    .finder{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 calc(var(--pad) * -1);padding:10px var(--pad);background:var(--stock);border-bottom:1px solid var(--key)}
    .search{position:relative;flex:1 1 0;min-width:0;display:flex;align-items:center}
    .search>svg{position:absolute;left:14px;width:18px;height:18px;color:var(--key);pointer-events:none}
    .search input{width:100%;min-height:46px;padding:10px 44px;border:2px solid var(--key);border-radius:0;font:inherit;font-size:16px;background:var(--sheet);color:var(--key);appearance:none;-webkit-appearance:none}
    .search input:focus{outline:4px solid var(--mark);outline-offset:0}
    .search input::-webkit-search-cancel-button{display:none}
    .search .clear{position:absolute;right:4px;width:38px;height:38px;display:none;align-items:center;justify-content:center;border:0;border-radius:0;background:transparent;color:var(--key);font-size:24px;line-height:1;cursor:pointer}
    .search.has-value .clear{display:flex}
    .f-toggle{flex:0 0 auto;display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 14px;border:2px solid var(--key);border-radius:0;background:var(--sheet);color:var(--key);font:600 15px var(--font-body);cursor:pointer}
    .f-toggle[aria-expanded="true"]{background:var(--key);color:#fff}
    .badge{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 6px;background:var(--mark);color:#000;font:700 12px var(--font-mono)}
    .chips{flex:1 1 100%;display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:2px}
    .chips::-webkit-scrollbar{display:none}
    .chip{flex:0 0 auto;scroll-snap-align:start;min-height:40px;padding:0 16px;border:1px solid var(--key);border-radius:0;background:var(--sheet);color:var(--key);font:600 15px var(--font-body);cursor:pointer;white-space:nowrap}
    .chip:hover{background:var(--mark-wash)}
    .chip[aria-pressed="true"]{background:var(--mark);color:#000;box-shadow:inset 0 0 0 2px #000;font-weight:700}
    .f-panel{flex:1 1 100%;display:none;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
    .f-panel.open{display:grid}
    .f-field{display:flex;flex-direction:column;gap:2px;min-width:0;font:600 11px var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--key-soft)}
    .f-field select{width:100%;min-height:44px;font:600 16px var(--font-body);letter-spacing:0;text-transform:none;padding:8px 6px;border:1px solid var(--key);border-radius:0;background:var(--sheet);color:var(--key);text-overflow:ellipsis}

    /* status + actieve filters */
    .status{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:14px 0 6px;min-height:28px}
    .stats{margin:0;font:600 12px var(--font-mono);letter-spacing:.06em;color:var(--key-mute)}
    .active{display:flex;flex-wrap:wrap;gap:6px}
    .active-chip,.active-clear{min-height:32px;padding:0 10px;border:1px solid var(--key);border-radius:0;font:600 13px var(--font-body);cursor:pointer}
    .active-chip{background:var(--sheet);color:var(--key)}
    .active-clear{background:var(--key);color:#fff}

    .resume{margin:12px 0 4px;padding:12px 14px;background:var(--sheet);border:1px solid var(--key);border-left:12px solid var(--mark);display:flex;gap:6px 14px;align-items:center;flex-wrap:wrap}
    .resume .rk{font:600 12px var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:#000;background:var(--mark);padding:2px 8px}
    .resume a{font:700 18px var(--font-display);text-decoration:none;border-bottom:3px solid var(--mark)}
    .resume .rp{flex:1 1 100%;font:600 13px var(--font-mono);color:var(--key-mute)}

    /* secties en kaarten */
    .track{margin-top:26px}
    .track-h{display:flex;align-items:baseline;gap:10px;margin:0 0 4px;padding-bottom:6px;border-bottom:3px solid var(--key);font:800 clamp(22px,5vw,28px)/1.15 var(--font-display);letter-spacing:-.01em;color:#000}
    .vak-group{margin-top:18px}
    .vak-h{display:flex;align-items:baseline;gap:8px;margin:0 0 10px;font:700 14px var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--key-soft)}
    .count{font:600 12px var(--font-mono);letter-spacing:.04em;color:var(--key);background:var(--sheet);border:1px solid var(--key);padding:0 7px}
    .cards{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px}
    .leaf{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:12px;padding:14px 16px;background:var(--sheet);border:1px solid var(--rule);border-left:10px solid var(--key)}
    .leaf:hover,.leaf:focus-within{border-color:#000;border-left-color:var(--mark)}
    .leaf-main{min-width:0}
    .leaf-link{text-decoration:none}
    .leaf-link::after{content:"";position:absolute;inset:0}
    .leaf-link:focus-visible{outline-offset:4px}
    .leaf-title{display:block;font:700 18px/1.25 var(--font-display);letter-spacing:-.005em;overflow-wrap:anywhere}
    .leaf-title mark{background:var(--mark);color:#000;padding:0 2px}
    .meta{margin-top:6px;display:flex;flex-wrap:wrap;gap:2px 12px;font:400 12.5px var(--font-mono);color:var(--key-mute)}
    .meta-item+.meta-item::before{content:"·";margin-right:12px}
    .tag{font:600 12.5px var(--font-mono);color:var(--key-soft)}
    .tag::before{content:"#"}
    .links{display:flex;flex-wrap:wrap;gap:8px;align-items:center;min-height:44px}
    .links>*{position:relative;z-index:1}
    .btn{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid var(--key);border-radius:0;background:var(--sheet);color:var(--key);font:600 14px var(--font-body);text-decoration:none;white-space:nowrap}
    .btn:hover{background:var(--mark);color:#000}
    .pdf-note{font:400 12px var(--font-mono);color:var(--key-mute);white-space:nowrap}
    .more{margin-left:auto}
    .more>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border:1px solid var(--rule);background:var(--sheet);color:var(--key);font:700 22px/1 var(--font-body);user-select:none;-webkit-user-select:none}
    .more>summary::-webkit-details-marker{display:none}
    .more>summary:hover,.more[open]>summary{background:var(--key);color:#fff;border-color:var(--key)}
    .more-pop{position:absolute;right:0;top:calc(100% + 4px);z-index:5;min-width:200px;background:var(--sheet);border:2px solid var(--key);box-shadow:4px 4px 0 var(--key)}
    .more-pop a{display:flex;align-items:center;min-height:44px;padding:0 14px;font:600 15px var(--font-body);text-decoration:none}
    .more-pop a:hover{background:var(--mark);color:#000}

    .nomatch{margin:32px 0;padding:24px 18px;background:var(--sheet);border:1px solid var(--key);text-align:center}
    .nomatch p{margin:0 0 14px;font:700 18px var(--font-display)}
    .nomatch button{min-height:44px;padding:0 18px;border:1px solid var(--key);border-radius:0;background:var(--key);color:#fff;font:600 15px var(--font-body);cursor:pointer}
    .empty{padding:28px 4px;color:var(--key-soft)}

    /* voet: uitleg + docentenlink */
    .foot{margin-top:48px;padding-top:20px;border-top:1px solid var(--key)}
    .help{border:1px solid var(--key);background:var(--sheet)}
    .help>summary{cursor:pointer;min-height:44px;padding:0 16px;font:600 15px var(--font-body);list-style:none;display:flex;align-items:center;gap:9px}
    .help>summary::-webkit-details-marker{display:none}
    .help>summary::before{content:'?';display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;background:var(--key);color:#fff;font:700 12px var(--font-mono)}
    .help[open]>summary{border-bottom:1px solid var(--key)}
    .help ul{margin:12px 16px;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:15px;color:var(--key-soft)}
    .help code{background:var(--subtle);border:1px solid var(--rule-soft);padding:1px 5px;font:13px var(--font-mono)}
    .help-link{margin:12px 16px 14px;font-size:14px;color:var(--key-mute)}
    .foot-links{display:flex;flex-wrap:wrap;gap:6px 20px;margin:16px 0 0;font-size:15px}
    .foot-links a{display:inline-flex;align-items:center;min-height:44px}
    [hidden]{display:none !important}

    @media (min-width:600px){
      .mast{padding-top:20px}
      .mast img{height:40px;width:40px}
      .subtitle{display:block}
    }
    @media (min-width:900px){
      .finder{flex-wrap:wrap}
      .search{flex:1 1 320px}
      .f-toggle{display:none}
      .f-panel{display:grid;flex:0 1 auto;grid-template-columns:repeat(3,minmax(120px,1fr));order:2}
      .chips{order:3}
    }
    @media (prefers-reduced-motion:reduce){*{transition:none !important;animation:none !important}}
`;

const html = `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GLR CSD — Lespresentaties</title>
  <meta name="description" content="Centraal archief met lespresentaties van de opleiding Creative Software Developer (GLR).">
  <link rel="icon" type="image/svg+xml" href="shared/img/glr-logo-green.svg">
  <link rel="stylesheet" href="shared/css/glr-tokens.css">
  <script>try{if(localStorage.getItem('glr-teacher')==='1')document.documentElement.classList.add('is-teacher')}catch(e){}</script>
  <style>
${css}  </style>
</head>
<body>
  <div class="wrap">
    <header class="mast"><img src="shared/img/glr-logo-green.svg" alt="Grafisch Lyceum Rotterdam"><span class="imprint">GLR · Creative Software Developer</span>${cohorts.length === 1 ? `<span class="cohort">${escapeHtml(cohorts[0])}</span>` : ''}</header>
    <h1><span>Lessen</span></h1>
    <p class="subtitle">Alle lesslides van de opleiding, per leerjaar en vak. Zoek een les of kies een filter.</p>
    <div class="finder" role="search">
      <label class="search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input id="q" type="search" placeholder="Zoek een les…" aria-label="Zoek presentaties" autocomplete="off" enterkeyhint="search">
        <button type="button" id="clear" class="clear" aria-label="Zoekopdracht wissen">&times;</button>
      </label>
      <button type="button" id="f-toggle" class="f-toggle" aria-expanded="false" aria-controls="f-panel">Filters <span id="f-badge" class="badge" hidden>0</span></button>
      <div class="chips" role="group" aria-label="Leerjaar">
          ${trackChips}
      </div>
      <div id="f-panel" class="f-panel" role="group" aria-label="Filter presentaties">
          ${filterSelects}
      </div>
    </div>
    <div class="status">
      <p class="stats" id="stats" data-total="${summary}" aria-live="polite">${summary}</p>
      <div class="active" id="active"></div>
    </div>
    <aside id="resume" class="resume" hidden aria-label="Verder waar je was"></aside>
    <main id="tree" class="tree">
${groupsHtml || empty}
      <div id="nomatch" class="nomatch" hidden>
        <p>Geen lessen gevonden<span id="nomatch-q"></span>.</p>
        <button type="button" id="nomatch-reset">Wis zoekopdracht en filters</button>
      </div>
    </main>
    <footer class="foot">
      <details class="help">
        <summary>Hoe gebruik je deze presentaties?</summary>
        <ul>
          <li>Klik op een les om die te openen; de presentatie opent in een nieuw tabblad.</li>
          <li>Navigeer met de <strong>pijltoetsen</strong> of <strong>spatie</strong>. Met <strong>Esc</strong> krijg je een overzicht en met <strong>F</strong> volledig scherm.</li>
          <li>Druk op <strong>S</strong> voor de sprekersnotities in een apart venster.</li>
          <li>Druk op <strong>B</strong> om op de slides te tekenen (chalkboard), op <strong>C</strong> voor de notitie-canvas en op <strong>Del</strong> om het bord te wissen.</li>
          <li>Formules tussen <code>$…$</code> worden automatisch als wiskunde weergegeven.</li>
          <li>Met <strong>PDF</strong> download je een statische versie van de presentatie, met alle klik-inhoud zichtbaar.</li>
        </ul>
        <p class="help-link">Nieuw met reveal.js? De <a href="https://revealjs.com/" target="_blank" rel="noopener noreferrer">officiële reveal.js-documentatie</a> legt alle sneltoetsen, plugins en het maken van slides uit.</p>
      </details>
      <p class="foot-links">
        <a class="teacher-only" href="./admin/">Slides bewerken (GLR Slide Studio)</a>
        <a class="guest-only" href="./admin/">Docent? Log in bij GLR Slide Studio</a>
      </p>
    </footer>
  </div>
  <script>
(function(){try{var best=null;for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('glr-resume:')!==0)continue;var v=JSON.parse(localStorage.getItem(k));if(v&&v.i>1&&v.i<v.n&&(!best||v.d>best.v.d))best={k:k,v:v};}
if(!best)return;var el=document.getElementById('resume');var a=document.createElement('a');a.href=best.k.slice(11);a.textContent=best.v.t||'Verder';
var k1=document.createElement('span');k1.className='rk';k1.textContent='Verder waar je was';var p=document.createElement('span');p.className='rp';p.textContent='dia '+best.v.i+' van '+best.v.n;
el.appendChild(k1);el.appendChild(a);el.appendChild(p);el.hidden=false;}catch(e){}})();
${clientJs}  </script>
</body>
</html>
`;

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'index.html'), html);

// Zet de CMS-map en de media-uploads klaar in dist/, en spiegel de zojuist
// gegenereerde shells (de deploy-workflow kopieert `presentations/` en
// `shared/` al vóór deze stap, dus we vullen alleen de nieuwe bestanden aan).
for (const shell of createdShells) {
  const dest = path.join(distDir, WEB_PREFIX, path.relative(presentationsRoot, shell));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(shell, dest);
}

const adminSrc = path.join(root, 'admin');
if (fs.existsSync(adminSrc)) {
  fs.cpSync(adminSrc, path.join(distDir, 'admin'), { recursive: true, force: true });
}

const uploadsSrc = path.join(root, 'shared', 'img', 'uploads');
if (fs.existsSync(uploadsSrc)) {
  fs.cpSync(uploadsSrc, path.join(distDir, 'shared', 'img', 'uploads'), { recursive: true, force: true });
}

// --- Statisch deck-manifest voor de GLR Slide Studio ------------------------
// Laat de Studio de "Deck openen"-lijst direct vullen (zonder GitHub-token of
// mapselectie) en elk deck via fetch() laden — offline, vanaf GitHub Pages of
// een lokale server.
const manifest = {
  generatedAt: new Date().toISOString(),
  presentations: presentations.map((p) => ({
    title: p.name,
    md: p.mdFile ? `presentations/${p.path}/${p.mdFile}` : null,
    html: p.htmlFile ? `presentations/${p.path}/${p.htmlFile}` : null,
    cohort: p.cohort,
    leerjaar: p.leerjaar,
    module: p.module,
    periode: p.periode,
    auteur: p.auteur,
    tags: p.tags,
    family: p.family,
    href: p.href,
  })),
};
const manifestJson = `${JSON.stringify(manifest, null, 2)}\n`;
for (const dir of [distDir, adminSrc, path.join(distDir, 'admin')]) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'presentations-manifest.json'), manifestJson);
}

// Media-bibliotheek: alle afbeeldingen in shared/img/** en presentations/**.
const media = scanMedia(root);
const mediaJson = `${JSON.stringify({ generatedAt: new Date().toISOString(), media }, null, 2)}\n`;
for (const dir of [adminSrc, path.join(distDir, 'admin')]) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'media-manifest.json'), mediaJson);
}

// Studio-config (build-time): de Worker-URL voor "Inloggen met GitHub" komt uit
// env GLR_OAUTH_URL, zodat hij niet in de code hoeft te staan. Geen geheim.
const studioConfigJson = `${JSON.stringify({ oauthUrl: (process.env.GLR_OAUTH_URL || '').trim().replace(/\/+$/, '') || null }, null, 2)}\n`;
for (const dir of [adminSrc, path.join(distDir, 'admin')]) {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'studio-config.json'), studioConfigJson);
}

console.log(`✔ Media-manifest: ${media.length} afbeelding(en)`);
console.log(`✔ Portaalpagina gebouwd: dist/index.html (${totalPresentations} presentatie(s), ${groups.length} spoor/sporen)`);
if (createdShells.length) console.log(`  ${createdShells.length} nieuwe shell(s) gegenereerd.`);
