#!/usr/bin/env node
/**
 * Bouwt de centrale portaalpagina (dist/index.html).
 *
 * Scant recursief alle mappen onder `presentations/` en beschouwt elke map
 * met een `index.html` en/of `slides.md` als een presentatie. Titel, cohort,
 * leerjaar, periode en tags komen uit de YAML-frontmatter van `slides.md`,
 * anders uit de <title> van index.html, anders uit de mapnaam.
 *
 * Presentaties worden gegroepeerd in een opvouwbare directory-tree
 * (cohort / jaar / vak / presentatie) met zoekfunctie en uitvouwbediening.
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

/** Bouwt een geneste boom (mappen + presentaties) uit de relatieve paden. */
function buildTree(items) {
  const rootNode = { type: 'folder', segment: '', label: '', children: [] };
  for (const item of items) {
    const segments = item.path.split('/');
    let node = rootNode;
    for (let i = 0; i < segments.length - 1; i += 1) {
      const segment = segments[i];
      let child = node.children.find((c) => c.type === 'folder' && c.segment === segment);
      if (!child) {
        child = { type: 'folder', segment, label: prettifySegment(segment), children: [] };
        node.children.push(child);
      }
      node = child;
    }
    node.children.push({ type: 'presentation', item });
  }
  sortTree(rootNode);
  return rootNode;
}

function nodeLabel(node) {
  return node.type === 'folder' ? node.label : node.item.name;
}

/** Sorteert mappen eerst, daarna presentaties; beide alfabetisch (nl). */
function sortTree(node) {
  node.children.sort((a, b) => {
    if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
    return nodeLabel(a).localeCompare(nodeLabel(b), 'nl', { numeric: true });
  });
  for (const child of node.children) {
    if (child.type === 'folder') sortTree(child);
  }
}

function countLeaves(node) {
  if (node.type === 'presentation') return 1;
  return node.children.reduce((sum, child) => sum + countLeaves(child), 0);
}

function countFolders(node) {
  let total = 0;
  for (const child of node.children) {
    if (child.type === 'folder') total += 1 + countFolders(child);
  }
  return total;
}

const FOLDER_ICON = '<svg class="folder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h3.6l1.8 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
const CHEVRON = '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 6 15 12 9 18"/></svg>';

function renderLeaf(item) {
  const meta = [item.cohort, item.leerjaar && `leerjaar ${item.leerjaar}`, item.periode && `periode ${item.periode}`, item.module && `module ${item.module}`, item.auteur]
    .filter(Boolean)
    .map((part) => `<span class="meta-item">${escapeHtml(part)}</span>`)
    .join('');
  const tags = item.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('');
  const search = [item.name, item.path, item.cohort, item.auteur, item.leerjaar, item.periode, item.module && `module ${item.module}`, ...item.tags]
    .filter(Boolean).join(' ').toLowerCase();
  const metaBlock = meta || tags ? `\n            <div class="meta">${meta}${tags}</div>` : '';
  let pdfLink = '';
  if (item.hasPdf) {
    const href = pdfUrl(item.path);
    if (item.pdfStatus === 'missing') {
      pdfLink = '\n            <span class="pdf-pending" title="De PDF wordt nog gegenereerd">PDF volgt</span>';
    } else {
      const badge = item.pdfStatus === 'outdated'
        ? '<span class="pdf-badge" title="Deze PDF is van een eerdere versie; de nieuwe wordt gegenereerd.">oude versie — wordt bijgewerkt</span>'
        : '';
      pdfLink = `\n            <a class="btn btn-secondary" href="${href}" download>PDF</a>${badge}`;
    }
  }
  const editLink = item.mdFile
    ? `\n            <a class="btn btn-secondary" href="./admin/?deck=${encodeURIComponent(`presentations/${item.path}/${item.mdFile}`)}">Bewerken</a>`
    : '';
  return `
        <div class="leaf" data-search="${escapeHtml(search)}" data-module="${escapeHtml(item.module)}" data-periode="${escapeHtml(item.periode)}" data-vak="${escapeHtml(item.vak)}">
          <div class="leaf-main">
            <span class="leaf-title" data-title="${escapeHtml(item.name)}">${escapeHtml(item.name)}</span>${metaBlock}
          </div>
          <div class="links">
            <a class="btn" href="${item.href}" target="_blank" rel="noopener noreferrer">Presentatie</a>${editLink}${pdfLink}
          </div>
        </div>`;
}

function renderNode(node) {
  if (node.type === 'presentation') return renderLeaf(node.item);
  const children = node.children.map((child) => renderNode(child)).join('\n');
  return `
      <details class="node" open>
        <summary class="folder-summary">
          ${CHEVRON}
          ${FOLDER_ICON}
          <span class="folder-label">${escapeHtml(node.label)}</span>
          <span class="folder-count">${countLeaves(node)}</span>
        </summary>
        <div class="children">
${children}
        </div>
      </details>`;
}

// Client-side: live zoeken/filteren, highlights, uitvouwen/inklappen.
const clientJs = `
(function () {
  var tree = document.getElementById('tree');
  if (!tree) return;
  var input = document.getElementById('q');
  var clearBtn = document.getElementById('clear');
  var stats = document.getElementById('stats');
  var searchBox = input.closest('.search');
  var totalLabel = stats.getAttribute('data-total') || '';
  var leaves = Array.prototype.slice.call(tree.querySelectorAll('.leaf'));
  var folders = Array.prototype.slice.call(tree.querySelectorAll('details.node'));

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

  var selects = Array.prototype.slice.call(document.querySelectorAll('select[data-filter]'));
  var resetBtn = document.getElementById('f-reset');

  function filtersActive() {
    return selects.some(function (sel) { return sel.value !== ''; });
  }

  function passesFilters(leaf) {
    return selects.every(function (sel) {
      return sel.value === '' || leaf.getAttribute('data-' + sel.getAttribute('data-filter')) === sel.value;
    });
  }

  function apply() {
    var value = input.value;
    searchBox.classList.toggle('has-value', value.length > 0);
    var term = value.trim().toLowerCase();
    var filtered = filtersActive();
    resetBtn.hidden = !filtered;
    var matches = 0;
    leaves.forEach(function (leaf) {
      var hit = passesFilters(leaf) && (!term || (leaf.getAttribute('data-search') || '').indexOf(term) !== -1);
      leaf.hidden = !hit;
      var t = leaf.querySelector('.leaf-title');
      highlight(t, t.getAttribute('data-title'), hit ? term : '');
      if (!hit) return;
      matches += 1;
      if (!term && !filtered) return;
      var parent = leaf.parentElement;
      while (parent && parent !== tree) {
        if (parent.tagName === 'DETAILS') { parent.hidden = false; parent.open = true; }
        parent = parent.parentElement;
      }
    });
    folders.forEach(function (folder) {
      folder.hidden = (term || filtered) ? !folder.querySelector('.leaf:not([hidden])') : false;
    });
    stats.textContent = (term || filtered) ? (matches === 1 ? '1 resultaat' : matches + ' resultaten') : totalLabel;
  }

  // Zoekterm en filters in de URL (?q=…&module=2&periode=1&vak=Beroeps) zodat een
  // gefilterd overzicht deelbaar en herlaadbaar is.
  var canSync = !!(window.history && history.replaceState && window.URL && window.URLSearchParams);

  function syncUrl() {
    if (!canSync) return;
    var url = new URL(location.href);
    var term = input.value.trim();
    if (term) url.searchParams.set('q', term);
    else url.searchParams.delete('q');
    selects.forEach(function (sel) {
      var key = sel.getAttribute('data-filter');
      if (sel.value) url.searchParams.set(key, sel.value);
      else url.searchParams.delete(key);
    });
    if (url.href !== location.href) history.replaceState(history.state, '', url.href);
  }

  function loadFromUrl() {
    if (!canSync) return;
    var params = new URLSearchParams(location.search);
    input.value = params.get('q') || '';
    selects.forEach(function (sel) {
      var wanted = params.get(sel.getAttribute('data-filter')) || '';
      sel.value = Array.prototype.some.call(sel.options, function (o) { return o.value === wanted; }) ? wanted : '';
    });
    apply();
  }

  selects.forEach(function (sel) {
    sel.addEventListener('change', function () { apply(); syncUrl(); });
  });
  resetBtn.addEventListener('click', function () {
    selects.forEach(function (sel) { sel.value = ''; });
    apply();
    syncUrl();
  });

  input.addEventListener('input', function () {
    apply();
    syncUrl();
  });
  clearBtn.addEventListener('click', function () {
    input.value = '';
    apply();
    syncUrl();
    input.focus();
  });
  window.addEventListener('popstate', loadFromUrl);
  loadFromUrl();
  Array.prototype.forEach.call(document.querySelectorAll('[data-action]'), function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('data-action') === 'expand';
      folders.forEach(function (folder) { folder.open = open; });
    });
  });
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

const tree = buildTree(presentations);
const treeHtml = tree.children.map((child) => renderNode(child)).join('\n');
const totalPresentations = presentations.length;
const totalFolders = countFolders(tree);
const summary = `${totalPresentations} presentatie${totalPresentations === 1 ? '' : 's'} · ${totalFolders} map${totalFolders === 1 ? '' : 'pen'}`;

/** `<option>`-lijst voor een filter: "Alle" + de unieke, gesorteerde waarden. */
function filterOptions(values, label) {
  const unique = [...new Set(values.filter((v) => v !== '' && v != null).map(String))].sort((a, b) => a.localeCompare(b, 'nl', { numeric: true }));
  return ['<option value="">Alle</option>', ...unique.map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(label(v))}</option>`)].join('');
}

const empty = '<p class="empty">Nog geen presentaties gevonden onder <code>presentations/</code>.</p>';

const css = `
    *{box-sizing:border-box}
    body{margin:0;background:var(--stock);color:var(--key);font-family:var(--font-body);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}
    a{color:var(--key)}
    a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:4px solid var(--mark);outline-offset:2px;box-shadow:0 0 0 2px #000}
    .wrap{max-width:1040px;margin:0 auto;padding:0 24px 96px}
    .page-head{position:sticky;top:0;z-index:20;padding:22px 0 14px;margin-bottom:22px;background:var(--stock);border-bottom:1px solid var(--key)}
    .mast{display:flex;align-items:center;gap:14px;margin-bottom:10px}
    .mast img{height:56px;width:56px;display:block}
    .mast .imprint{font:600 12px var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--key-mute)}
    h1{font-family:var(--font-display);font-weight:800;font-stretch:100%;letter-spacing:-.01em;font-size:40px;line-height:1.1;margin:0 0 8px;color:#000}
    h1 span{background:var(--mark);padding:0 .2em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
    .subtitle{margin:0 0 16px;font-size:17px;color:var(--key-soft);max-width:60ch}
    .toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
    .search{position:relative;flex:1 1 300px;display:flex;align-items:center}
    .search>svg{position:absolute;left:14px;width:18px;height:18px;color:var(--key);pointer-events:none}
    .search input{width:100%;padding:14px 44px;border:2px solid var(--key);border-radius:0;font:inherit;font-size:18px;background:var(--sheet);color:var(--key);appearance:none;-webkit-appearance:none}
    .search input:focus{outline:4px solid var(--mark);outline-offset:0}
    .search input::-webkit-search-cancel-button{display:none}
    .search .clear{position:absolute;right:8px;width:30px;height:30px;display:none;align-items:center;justify-content:center;border:0;border-radius:0;background:var(--key);color:#fff;font-size:18px;line-height:1;cursor:pointer}
    .search.has-value .clear{display:flex}
    .filters{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin-top:12px;font:600 12px var(--font-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--key-soft)}
    .filters label{display:inline-flex;align-items:center;gap:8px}
    .filters select{font:600 14px var(--font-body);letter-spacing:0;text-transform:none;padding:8px 28px 8px 10px;border:1px solid var(--key);border-radius:0;background:var(--sheet);color:var(--key)}
    .filters .f-reset{font:600 13px var(--font-body);padding:8px 12px;border:1px solid var(--key);border-radius:0;background:var(--key);color:#fff;cursor:pointer}
    .actions{display:flex;gap:8px}
    .actions button,.actions .cms-link{font:600 14px var(--font-body);padding:12px 16px;border:1px solid var(--key);border-radius:0;background:var(--sheet);color:var(--key);cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}
    .actions button:hover,.actions .cms-link:hover{background:var(--mark);color:#000}
    .stats{margin:12px 0 0;font:600 12px var(--font-mono);letter-spacing:.06em;color:var(--key-mute)}
    .resume{margin:0 0 22px;padding:14px 18px;background:var(--sheet);border:1px solid var(--key);border-left:14px solid var(--mark);display:flex;gap:16px;align-items:center;flex-wrap:wrap}
    .resume .rk{font:600 12px var(--font-mono);letter-spacing:.1em;text-transform:uppercase;color:#000;background:var(--mark);padding:2px 8px}
    .resume a{font:700 18px var(--font-display);text-decoration:none;border-bottom:3px solid var(--mark)}
    .resume .rp{margin-left:auto;font:600 13px var(--font-mono);color:var(--key-mute)}
    .node{margin:0}
    .children{margin:2px 0 8px 12px;padding-left:16px;border-left:1px solid var(--key)}
    .folder-summary{list-style:none;display:flex;align-items:center;gap:10px;padding:10px 12px;cursor:pointer;user-select:none;-webkit-user-select:none}
    .folder-summary::-webkit-details-marker{display:none}
    .folder-summary:hover{background:var(--sheet)}
    .chevron{flex:0 0 auto;width:14px;height:14px;color:var(--key);transition:transform .15s ease}
    details[open]>.folder-summary .chevron{transform:rotate(90deg)}
    .folder-icon{display:none}
    .folder-label{font-family:var(--font-display);font-weight:800;font-size:20px;letter-spacing:-.01em}
    .folder-count{margin-left:auto;font:600 12px var(--font-mono);color:var(--key);background:var(--sheet);border:1px solid var(--key);padding:1px 8px}
    .leaf{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 16px;margin:6px 0;background:var(--sheet);border:1px solid var(--rule);border-left:8px solid var(--key)}
    .leaf:hover{border-color:#000;border-left-color:var(--mark)}
    .leaf{border-left-width:10px}
    .leaf-main{min-width:0}
    .leaf-title{display:block;font:700 18px var(--font-display);letter-spacing:-.005em}
    .leaf-title mark{background:var(--mark);color:#000;padding:0 2px}
    .meta{margin-top:6px;display:flex;flex-wrap:wrap;gap:4px 12px;font:400 12.5px var(--font-mono);color:var(--key-mute)}
    .meta-item+.meta-item::before{content:"·";margin-right:12px}
    .tag{font:600 12.5px var(--font-mono);color:var(--key-soft)}
    .tag::before{content:"#"}
    .links{flex:0 0 auto;display:flex;gap:8px;align-items:center}
    .links a{display:inline-block;text-decoration:none;padding:9px 16px;font:600 14px var(--font-body);border:1px solid var(--key);border-radius:0;white-space:nowrap}
    .btn{background:var(--key);color:#fff}
    .btn:hover{background:var(--mark);border-color:#000;color:#000}
    .btn-secondary{background:var(--sheet);color:var(--key)}
    .btn-secondary:hover{background:var(--mark);color:#000}
    .links a.btn-secondary[href*="admin"]{border-color:var(--rule);color:var(--key-soft)}
    .pdf-pending{font:400 12.5px var(--font-mono);color:var(--key-mute);white-space:nowrap}
    .pdf-badge{font:400 11.5px var(--font-mono);color:var(--key-mute);white-space:nowrap}
    .empty{padding:28px 4px;color:var(--key-soft)}
    .help{margin:16px 0 0;border:1px solid var(--key);background:var(--sheet)}
    .help>summary{cursor:pointer;padding:11px 16px;font:600 14px var(--font-body);list-style:none;display:flex;align-items:center;gap:9px}
    .help>summary::-webkit-details-marker{display:none}
    .help>summary::before{content:'?';display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;background:var(--key);color:#fff;font:700 12px var(--font-mono)}
    .help[open]>summary{border-bottom:1px solid var(--key)}
    .help ul{margin:12px 16px;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:15px;color:var(--key-soft)}
    .help code{background:var(--subtle);border:1px solid var(--rule-soft);padding:1px 5px;font:13px var(--font-mono)}
    .help-link{margin:12px 16px 14px;font-size:14px;color:var(--key-mute)}
    [hidden]{display:none !important}
    @media (max-width:700px){h1{font-size:30px}.leaf{flex-direction:column;align-items:stretch;gap:12px}.links{flex-wrap:wrap}.resume .rp{margin-left:0}.mast .imprint{display:none}}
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
  <style>
${css}  </style>
</head>
<body>
  <div class="wrap">
    <header class="page-head">
      <div class="mast"><img src="shared/img/glr-logo-green.svg" alt="Grafisch Lyceum Rotterdam"><span class="imprint">GLR · Creative Software Developer</span></div>
      <h1><span>Lessen</span></h1>
      <p class="subtitle">Alle lesslides van de opleiding, per leerjaar en vak. Zoek een les of kies een filter.</p>
      <div class="toolbar">
        <label class="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input id="q" type="search" placeholder="Zoek op titel, vak, tag of leerjaar…" aria-label="Zoek presentaties" autocomplete="off">
          <button type="button" id="clear" class="clear" aria-label="Zoekopdracht wissen">&times;</button>
        </label>
        <div class="actions">
          <a class="cms-link" href="./admin/">Slides bewerken</a>
          <button type="button" data-action="expand">Alles uitvouwen</button>
          <button type="button" data-action="collapse">Alles inklappen</button>
        </div>
      </div>
      <div class="filters" role="group" aria-label="Filter presentaties">
        <label>Periode <select id="f-periode" data-filter="periode">${filterOptions(presentations.map((p) => p.periode), (v) => `Periode ${v}`)}</select></label>
        <label>Module <select id="f-module" data-filter="module">${filterOptions(presentations.map((p) => p.module), (v) => `Module ${v}`)}</select></label>
        <label>Vak <select id="f-vak" data-filter="vak">${filterOptions(presentations.map((p) => p.vak), (v) => v)}</select></label>
        <button type="button" id="f-reset" class="f-reset" hidden>Filters wissen</button>
      </div>
      <p class="stats" id="stats" data-total="${summary}" aria-live="polite">${summary}</p>
      <details class="help">
        <summary>Hoe gebruik je deze presentaties?</summary>
        <ul>
          <li>Klik op <strong>Presentatie</strong> om een les te openen; die opent in een nieuw tabblad.</li>
          <li>Navigeer met de <strong>pijltoetsen</strong> of <strong>spatie</strong>. Met <strong>Esc</strong> krijg je een overzicht en met <strong>F</strong> volledig scherm.</li>
          <li>Druk op <strong>S</strong> voor de sprekersnotities in een apart venster.</li>
          <li>Druk op <strong>B</strong> om op de slides te tekenen (chalkboard), op <strong>C</strong> voor de notitie-canvas en op <strong>Del</strong> om het bord te wissen.</li>
          <li>Formules tussen <code>$…$</code> worden automatisch als wiskunde weergegeven.</li>
          <li>Met <strong>PDF</strong> download je een statische versie van de presentatie (inclusief sprekersnotities).</li>
        </ul>
        <p class="help-link">Nieuw met reveal.js? De <a href="https://revealjs.com/" target="_blank" rel="noopener noreferrer">officiële reveal.js-documentatie</a> legt alle sneltoetsen, plugins en het maken van slides uit.</p>
      </details>
    </header>
    <aside id="resume" class="resume" hidden aria-label="Verder waar je was"></aside>
    <main id="tree" class="tree">
${treeHtml || empty}
    </main>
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
console.log(`✔ Portaalpagina gebouwd: dist/index.html (${totalPresentations} presentatie(s), ${totalFolders} map(pen))`);
if (createdShells.length) console.log(`  ${createdShells.length} nieuwe shell(s) gegenereerd.`);
