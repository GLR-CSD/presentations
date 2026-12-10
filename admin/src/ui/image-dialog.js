/**
 * Media-kiezer van de GLR Slide Studio: één modal met 3 tabbladen.
 *
 *  1. GLR Bibliotheek   — alle afbeeldingen uit de repo (media-manifest.json)
 *  2. Tech-logo's       — ingebakken, offline vector-iconen (tech-icons.js)
 *  3. Uploaden / pad    — upload naar shared/img/uploads/, of eigen pad/URL + bijschrift
 *
 * Een 4e tabblad "Gemini-prompt" bouwt een Engelse beeldprompt voor je eigen Gemini Chat (vaste prijs, geen
 * API-sleutel): kopieer de prompt, genereer het beeld, kopieer het en druk Ctrl/Cmd+V in dit venster. Het beeld
 * gaat dan naar `assets/NN-<rol>-<onderwerp>.png` van het deck. "Koppel pad alvast" zet het pad nu al in de slide
 * (de slide toont een blueprint-vlak tot het bestand er is). Plakken en slepen werken op elk tabblad.
 *
 * `mode: 'insert'` plaatst een nieuwe <figure>; `mode: 'replace'` vervangt de
 * `src` van de geselecteerde afbeelding (Properties Panel).
 */
import { openModal } from './modal.js';
import { icon } from './icons.js';
import { escapeHtml, relativeAssetPath, copyText } from './util.js';
import { ICON_VARIANTS, TECH_CATEGORIES, searchTechIcons, techIconDataUri } from './tech-icons.js';
import { PRESETS, ROLES, RATIOS, SAFE_ZONES, buildGeminiPrompt, assetTarget, stockSearchUrls, ANTI_TEXT } from '../pedagogy/visual-prompts.js';
import { segmented } from './form-kit.js';

const LIB_CATEGORIES = ['Gedeeld', 'Design', 'Interface', 'Beroeps', 'MVI', 'WebXR', 'Uploads', 'Overig'];

/** "kleuren-palet.jpg" → "Kleuren palet" (voor alt-tekst). */
function prettyName(file) {
  const base = String(file).replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
  return base ? base.charAt(0).toUpperCase() + base.slice(1) : '';
}

/**
 * @param {{
 *   mode?: 'insert'|'replace', current?: string, deckPath?: string,
 *   loadMedia?: () => Promise<object[]>, upload?: (file: File) => Promise<string>,
 *   slideContext?: object|null,            // uit `inspectSlide()`: nummer, titel, layout, rol, verhouding
 *   saveAsset?: ((blob: Blob, relPath: string) => Promise<string>)|null,  // slaat op in assets/ en geeft het pad terug
 *   startTab?: 'library'|'tech'|'upload'|'gemini',
 *   onPick: (data: { src: string, alt?: string, caption?: string }) => void,
 *   onCancel?: () => void,
 * }} ctx
 */
export function openImageDialog({ mode = 'insert', current = '', deckPath = '', loadMedia, upload, slideContext = null, saveAsset = null, slotHint = '', startTab, onPick, onCancel }) {
  let picked = false;
  const removers = [];
  const modal = openModal({
    title: mode === 'replace' ? 'Afbeelding wijzigen' : 'Afbeelding toevoegen',
    subtitle: (slotHint ? `${slotHint} ` : '') + 'Kies uit de GLR-bibliotheek, de tech-logo\'s, maak een Gemini-prompt of upload zelf een bestand. Plakken met Ctrl/Cmd+V werkt overal.',
    size: 'xl',
    onClose: () => { removers.forEach((r) => r()); if (!picked && onCancel) onCancel(); },
  });
  const done = (data) => { picked = true; modal.close(); onPick(data); };

  const ctxInfo = slideContext || { nn: '01', heading: '', layout: 'standard', role: 'illustratie', ratio: '16:9', presetDefault: 2 };
  const state = {
    tab: startTab && (startTab !== 'gemini' || slideContext) ? startTab : 'library', query: '', libCat: '', techCat: '', variant: 'brand', media: null,
    preset: ctxInfo.presetDefault, role: ctxInfo.role, ratio: ctxInfo.ratio, zone: ctxInfo.layout, subject: '', target: '', targetEdited: false,
  };
  const deriveTarget = () => assetTarget(parseInt(ctxInfo.nn, 10) || 1, state.role, state.subject || ctxInfo.heading);
  const currentTarget = () => (state.targetEdited && state.target ? state.target : deriveTarget());
  let gemStatus = null; // wordt door het Gemini-tabblad gezet voor meldingen na plakken

  /* ---- zoekbalk + tabs ---- */
  const bar = document.createElement('div');
  bar.className = 'media-bar';
  const tabs = document.createElement('div');
  tabs.className = 'media-tabs';
  tabs.setAttribute('role', 'tablist');
  const TABS = [
    ...(slideContext ? [['gemini', 'Gemini-prompt', 'sparkles']] : []),
    ['library', 'GLR Bibliotheek', 'image'],
    ['tech', 'Tech-logo\'s & Iconen', 'code'],
    ['upload', 'Uploaden / Eigen pad', 'upload'],
  ];
  const tabBtns = {};
  for (const [id, label, ic] of TABS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'media-tab';
    b.setAttribute('role', 'tab');
    b.innerHTML = `${icon(ic, 15)}<span>${label}</span>`;
    b.addEventListener('click', () => { state.tab = id; render(); });
    tabs.appendChild(b);
    tabBtns[id] = b;
  }
  const search = document.createElement('label');
  search.className = 'media-search';
  search.innerHTML = icon('search', 15);
  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.setAttribute('aria-label', 'Zoeken');
  searchInput.addEventListener('input', () => { state.query = searchInput.value; renderPanel(); });
  search.appendChild(searchInput);
  bar.append(tabs, search);

  const panel = document.createElement('div');
  panel.className = 'media-panel';
  modal.body.append(bar, panel);

  /* ---- hulpjes ---- */
  const chip = (label, active, onClick, disabled = false, count) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `media-chip${active ? ' is-active' : ''}`;
    b.disabled = disabled;
    b.textContent = count == null ? label : `${label} · ${count}`;
    b.addEventListener('click', onClick);
    return b;
  };
  const chipRow = () => { const r = document.createElement('div'); r.className = 'media-chips'; return r; };
  const empty = (msg) => { const p = document.createElement('p'); p.className = 'media-empty'; p.textContent = msg; return p; };

  /* ---- tab 1: bibliotheek ---- */
  function renderLibrary() {
    panel.innerHTML = '';
    if (state.media == null) {
      panel.appendChild(empty('Bibliotheek laden…'));
      Promise.resolve(loadMedia ? loadMedia() : []).then((m) => { state.media = Array.isArray(m) ? m : []; if (state.tab === 'library') renderLibrary(); })
        .catch(() => { state.media = []; if (state.tab === 'library') renderLibrary(); });
      return;
    }
    const counts = {};
    for (const m of state.media) counts[m.category] = (counts[m.category] || 0) + 1;
    const chips = chipRow();
    chips.appendChild(chip('Alles', !state.libCat, () => { state.libCat = ''; renderLibrary(); }, false, state.media.length));
    for (const c of LIB_CATEGORIES) {
      if (c === 'Overig' && !counts.Overig) continue;
      chips.appendChild(chip(c, state.libCat === c, () => { state.libCat = c; renderLibrary(); }, !counts[c], counts[c] || 0));
    }
    panel.appendChild(chips);

    const q = state.query.trim().toLowerCase();
    const items = state.media.filter((m) => (!state.libCat || m.category === state.libCat)
      && (!q || `${m.name} ${m.folder} ${m.deck || ''}`.toLowerCase().includes(q)));
    if (!items.length) {
      panel.appendChild(empty(state.media.length ? 'Geen afbeeldingen gevonden.' : 'Geen media-bibliotheek beschikbaar. Draai `npm run build` of open de Studio via de gepubliceerde site.'));
      return;
    }
    const grid = document.createElement('div');
    grid.className = 'media-grid';
    for (const m of items) {
      const tileEl = document.createElement('button');
      tileEl.type = 'button';
      tileEl.className = 'media-tile';
      tileEl.title = m.path;
      const thumb = document.createElement('span');
      thumb.className = 'media-tile__thumb';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.alt = '';
      img.src = `../${m.path}`;
      thumb.appendChild(img);
      const name = document.createElement('span');
      name.className = 'media-tile__name';
      name.textContent = m.name;
      const sub = document.createElement('span');
      sub.className = 'media-tile__sub';
      sub.textContent = m.category;
      tileEl.append(thumb, name, sub);
      tileEl.addEventListener('click', () => done({ src: relativeAssetPath(deckPath, m.path), alt: prettyName(m.name) }));
      grid.appendChild(tileEl);
    }
    panel.appendChild(grid);
  }

  /* ---- tab 2: tech-logo's ---- */
  function renderTech() {
    panel.innerHTML = '';
    const top = document.createElement('div');
    top.className = 'media-techbar';
    const chips = chipRow();
    chips.appendChild(chip('Alles', !state.techCat, () => { state.techCat = ''; renderTech(); }));
    for (const c of TECH_CATEGORIES) chips.appendChild(chip(c, state.techCat === c, () => { state.techCat = c; renderTech(); }));
    const seg = document.createElement('div');
    seg.className = 'pp-seg media-variants';
    seg.setAttribute('aria-label', 'Kleur');
    for (const v of ICON_VARIANTS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `pp-seg__btn${state.variant === v.id ? ' is-active' : ''}`;
      b.textContent = v.label;
      b.addEventListener('click', () => { state.variant = v.id; renderTech(); });
      seg.appendChild(b);
    }
    top.append(chips, seg);
    panel.appendChild(top);

    const list = searchTechIcons(state.query, state.techCat);
    if (!list.length) { panel.appendChild(empty('Geen logo\'s gevonden.')); return; }
    const grid = document.createElement('div');
    grid.className = 'media-grid media-grid--icons';
    // Wit en lime zijn onzichtbaar op licht: toon die varianten op een donkere tegel.
    const darkBg = state.variant === 'white' || state.variant === 'lime';
    for (const it of list) {
      const uri = techIconDataUri(it.id, state.variant);
      const t = document.createElement('button');
      t.type = 'button';
      t.className = 'media-tile';
      t.title = `${it.label} (${it.category})`;
      t.innerHTML = `<span class="media-tile__thumb media-tile__thumb--icon${darkBg ? ' is-dark' : ''}"><img alt="" src="${escapeHtml(uri)}"></span>`
        + `<span class="media-tile__name">${escapeHtml(it.label)}</span>`
        + `<span class="media-tile__sub">${escapeHtml(it.category)}</span>`;
      t.addEventListener('click', () => done({ src: uri, alt: `${it.label} logo` }));
      grid.appendChild(t);
    }
    panel.appendChild(grid);
  }


  /* ---- plakken & slepen: elk tabblad slaat het beeld op in assets/ ---- */
  const say = (html, ok = false) => {
    const el = gemStatus || modal.body.querySelector('.deck-form__status');
    if (el) el.innerHTML = `<span class="${ok ? 'deck-form__ok' : 'deck-form__warn'}">${html}</span>`;
  };

  async function takeImage(blob) {
    if (typeof saveAsset !== 'function') {
      say(`${icon('alert', 14)} Log in met GitHub of koppel een map (en sla het deck op in een map) om beelden te kunnen plakken.`);
      return;
    }
    try {
      say(`${icon('circle-check', 14)} Beeld opslaan…`, true);
      const rel = await saveAsset(blob, currentTarget());
      done({ src: rel, alt: ctxInfo.heading ? `Beeld bij: ${ctxInfo.heading}` : '', caption: '' });
    } catch (err) {
      say(`${icon('alert', 14)} ${escapeHtml(err.message)}`);
    }
  }

  const imageFrom = (list) => [...(list || [])].find((x) => x && x.type && x.type.startsWith('image/'));

  const onPaste = (event) => {
    const items = [...((event.clipboardData && event.clipboardData.items) || [])];
    const item = items.find((it) => it.kind === 'file' && it.type.startsWith('image/'));
    const file = item && item.getAsFile();
    if (!file) return; // gewone tekst blijft gewoon in invoervelden plakken
    event.preventDefault();
    takeImage(file);
  };
  document.addEventListener('paste', onPaste);
  removers.push(() => document.removeEventListener('paste', onPaste));

  /** Maakt van `el` een dropzone; `onFile(file)` krijgt het eerste afbeeldingsbestand. */
  function dropzone(el, onFile) {
    el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('is-over'); });
    el.addEventListener('dragleave', () => el.classList.remove('is-over'));
    el.addEventListener('drop', (e) => {
      e.preventDefault();
      el.classList.remove('is-over');
      const f = imageFrom(e.dataTransfer && e.dataTransfer.files);
      if (f) onFile(f);
    });
  }

  /* ---- tab 0: Gemini-prompt ---- */
  function renderGemini() {
    panel.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'deck-form gemini';
    const row = (label, ...nodes) => {
      const r = document.createElement('div');
      r.className = 'form-row';
      const lab = document.createElement('span');
      lab.className = 'form-row__label';
      lab.textContent = label;
      r.append(lab, ...nodes);
      return r;
    };
    const input = (cls, value, placeholder = '') => {
      const i = document.createElement('input');
      i.type = 'text';
      i.className = cls;
      i.value = value;
      i.placeholder = placeholder;
      return i;
    };

    const intro = document.createElement('p');
    intro.className = 'insp-help';
    const zone = SAFE_ZONES[state.zone] || SAFE_ZONES.standard;
    intro.innerHTML = `Slide <strong>${escapeHtml(ctxInfo.nn)}</strong>${ctxInfo.heading ? ` · “${escapeHtml(ctxInfo.heading)}”` : ''} · layout <code>${escapeHtml(ctxInfo.layout)}</code>. `
      + `Veilige zone: ${escapeHtml(zone.nl)}`;

    const presetSeg = segmented(Object.values(PRESETS).map((p) => [String(p.id), p.short]), String(state.preset), (v) => { state.preset = Number(v); renderGemini(); });
    const ratioSeg = segmented(RATIOS.map((r) => [r, r]), state.ratio, (v) => { state.ratio = v; renderGemini(); });
    const roleSel = document.createElement('select');
    for (const r of ROLES) { const o = document.createElement('option'); o.value = r; o.textContent = r; o.selected = r === state.role; roleSel.append(o); }
    const zoneSel = document.createElement('select');
    for (const k of Object.keys(SAFE_ZONES)) { const o = document.createElement('option'); o.value = k; o.textContent = k; o.selected = k === state.zone; zoneSel.append(o); }
    const subjectEl = input('', state.subject, 'Optioneel: één regel, bijv. "een trechter die steeds smaller wordt"');
    const targetEl = input('is-mono', currentTarget());
    const preview = document.createElement('textarea');
    preview.className = 'ai-code';
    preview.readOnly = true;
    preview.rows = 8;
    preview.setAttribute('aria-label', 'Gemini-prompt (Engels)');
    let updateStock = () => {};
    const refresh = () => {
      updateStock();
      preview.value = buildGeminiPrompt({ preset: state.preset, subject: state.subject, heading: ctxInfo.heading, ratio: state.ratio, layout: state.zone });
      if (!state.targetEdited) targetEl.value = deriveTarget();
      const shown = panel.querySelector('.gemini-target');
      if (shown) shown.textContent = currentTarget();
    };
    roleSel.addEventListener('change', () => { state.role = roleSel.value; refresh(); });
    zoneSel.addEventListener('change', () => { state.zone = zoneSel.value; renderGemini(); });
    subjectEl.addEventListener('input', () => { state.subject = subjectEl.value; refresh(); });
    targetEl.addEventListener('input', () => { state.targetEdited = true; state.target = targetEl.value.trim(); refresh(); });

    const status = document.createElement('p');
    status.className = 'deck-form__status';
    gemStatus = status;

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'studio-btn studio-btn--primary';
    copyBtn.innerHTML = `${icon('copy', 15)}<span>Kopieer Gemini-prompt</span>`;
    copyBtn.addEventListener('click', async () => {
      const ok = await copyText(preview.value);
      status.innerHTML = ok
        ? `<span class="deck-form__ok">${icon('circle-check', 14)} Prompt gekopieerd. Plak hem in Gemini Chat, kopieer het beeld en druk hier op Ctrl/Cmd+V.</span>`
        : `<span class="deck-form__warn">${icon('alert', 14)} Kopiëren mislukt: selecteer de prompt hierboven en kopieer hem zelf.</span>`;
    });
    const wireBtn = document.createElement('button');
    wireBtn.type = 'button';
    wireBtn.className = 'studio-btn';
    wireBtn.innerHTML = `${icon('link', 15)}<span>Koppel pad alvast (BEELD ONTBREEKT)</span>`;
    wireBtn.title = 'Zet het pad nu al in de slide: tot het bestand bestaat toont de slide een blueprint-vlak met de bestandsnaam.';
    wireBtn.addEventListener('click', () => {
      const path = currentTarget().replace(/^(?:\.\/)+/, '');
      if (!/^assets\/[A-Za-z0-9._-]+$/.test(path)) { say(`${icon('alert', 14)} Gebruik een pad als assets/03-hook-onderwerp.png (geen spaties of accenten).`); return; }
      done({ src: path, alt: ctxInfo.heading ? `Beeld bij: ${ctxInfo.heading}` : '', caption: '' });
    });
    const actions = document.createElement('div');
    actions.className = 'deck-form__actions';
    actions.append(wireBtn, copyBtn);

    const drop = document.createElement('div');
    drop.className = 'image-dropzone';
    drop.tabIndex = 0;
    drop.innerHTML = `${icon('upload', 18)}<span><strong>Ctrl/Cmd+V</strong> om het gekopieerde beeld te plakken, of sleep een afbeelding hierheen. Opslaan als <code class="gemini-target">${escapeHtml(currentTarget())}</code>.</span>`;
    dropzone(drop, takeImage);

    const stock = document.createElement('div');
    stock.className = 'image-stock';
    const stockHint = document.createElement('span');
    stockHint.className = 'form-row__hint';
    const stockA = {};
    stock.append(stockHint, ' ');
    [['unsplash', 'Unsplash'], ['pexels', 'Pexels'], ['openverse', 'Openverse']].forEach(([key, label], i) => {
      const a = document.createElement('a');
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = label;
      stockA[key] = a;
      if (i) stock.append(' · ');
      stock.append(a);
    });
    updateStock = () => {
      const term = state.subject.trim() || ctxInfo.heading || '';
      const urls = stockSearchUrls(term);
      for (const key of Object.keys(stockA)) stockA[key].href = urls[key];
      stockHint.textContent = term ? `Liever een echte foto? Zoek gratis op “${term}”:` : 'Liever een echte foto? Zoek gratis:';
    };
    updateStock();
    const tasl = document.createElement('details');
    tasl.className = 'image-tasl';
    tasl.innerHTML = '<summary>TASL-bronvermelding (stockfoto)</summary>';
    const taslIn = {};
    const taslRow = document.createElement('div');
    taslRow.className = 'image-tasl__row';
    for (const [key, label] of [['t', 'Titel'], ['a', 'Auteur'], ['s', 'Bron (URL)'], ['l', 'Licentie']]) {
      taslIn[key] = input('', '', label);
      taslIn[key].setAttribute('aria-label', label);
      taslRow.append(taslIn[key]);
    }
    const taslBtn = document.createElement('button');
    taslBtn.type = 'button';
    taslBtn.className = 'studio-btn';
    taslBtn.textContent = 'Kopieer TASL-regel';
    taslBtn.addEventListener('click', async () => {
      const line = `“${taslIn.t.value.trim() || 'Titel'}” door ${taslIn.a.value.trim() || 'Auteur'} · ${taslIn.s.value.trim() || 'Bron'} · ${taslIn.l.value.trim() || 'Licentie'}`;
      const ok = await copyText(line);
      status.innerHTML = ok ? `<span class="deck-form__ok">${icon('circle-check', 14)} TASL-regel gekopieerd: zet hem op de bronnenslide of in de notitie.</span>` : '';
    });
    tasl.append(taslRow, taslBtn);

    wrap.append(
      intro,
      row('Preset', presetSeg), row('Rol', roleSel), row('Verhouding', ratioSeg), row('Veilige zone', zoneSel),
      row('Onderwerp', subjectEl), row('Bestand', targetEl),
      row('Prompt', preview), status, actions, drop, stock, tasl,
    );
    const note = document.createElement('p');
    note.className = 'form-row__hint';
    note.textContent = `De prompt eindigt altijd met: “${ANTI_TEXT}”`;
    wrap.append(note);
    panel.appendChild(wrap);
    refresh();
  }

  /* ---- tab 3: upload / eigen pad ---- */
  function renderUpload() {
    panel.innerHTML = '';
    const form = document.createElement('form');
    form.className = 'deck-form media-upload';

    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.hidden = true;
    const pickBtn = document.createElement('button');
    pickBtn.type = 'button';
    pickBtn.className = 'studio-btn';
    pickBtn.innerHTML = `${icon('upload', 15)}<span>Afbeelding kiezen vanaf computer</span>`;
    const fileLabel = document.createElement('span');
    fileLabel.className = 'image-dialog__file';
    fileLabel.textContent = 'Geen bestand gekozen';

    const urlEl = document.createElement('input');
    urlEl.type = 'text';
    urlEl.placeholder = '/presentations/shared/img/uploads/… of https://…';
    urlEl.classList.add('is-mono');
    urlEl.value = current && !current.startsWith('data:') ? current : '';
    const captionEl = document.createElement('input');
    captionEl.type = 'text';
    captionEl.placeholder = mode === 'replace' ? 'Alt-tekst (optioneel)' : 'Bijschrift (optioneel)';

    const row = (label, ...nodes) => {
      const wrap = document.createElement('div');
      wrap.className = 'form-row';
      const lab = document.createElement('span');
      lab.className = 'form-row__label';
      lab.textContent = label;
      wrap.append(lab, ...nodes);
      return wrap;
    };
    const status = document.createElement('p');
    status.className = 'deck-form__status';
    const updateStatus = () => {
      const file = fileInput.files && fileInput.files[0];
      if (file && typeof upload !== 'function') status.innerHTML = `<span class="deck-form__warn">${icon('alert', 14)} Log in met GitHub of koppel een map om te kunnen uploaden.</span>`;
      else if (file) status.innerHTML = `<span class="deck-form__ok">${icon('circle-check', 14)} Wordt geüpload naar shared/img/uploads/.</span>`;
      else if (urlEl.value.trim()) status.innerHTML = `<span class="deck-form__ok">${icon('circle-check', 14)} Gebruikt het opgegeven pad.</span>`;
      else status.textContent = '';
    };
    pickBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      fileLabel.textContent = file ? file.name : 'Geen bestand gekozen';
      updateStatus();
    });
    urlEl.addEventListener('input', updateStatus);

    const actions = document.createElement('div');
    actions.className = 'deck-form__actions';
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'studio-btn';
    cancel.textContent = 'Annuleren';
    cancel.addEventListener('click', () => modal.close());
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'studio-btn studio-btn--primary';
    submit.innerHTML = `${icon('image', 15)}<span>${mode === 'replace' ? 'Gebruiken' : 'Invoegen'}</span>`;
    actions.append(cancel, submit);

    form.append(row('Bestand', pickBtn, fileInput), row('', fileLabel), row('URL / pad', urlEl), row(mode === 'replace' ? 'Alt-tekst' : 'Bijschrift', captionEl), status, actions);
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const file = fileInput.files && fileInput.files[0];
      const text = captionEl.value.trim();
      submit.disabled = true;
      try {
        let src = urlEl.value.trim();
        if (file) {
          if (typeof upload !== 'function') throw new Error('Uploaden niet beschikbaar in deze modus.');
          src = await upload(file);
        }
        if (!src) throw new Error('Kies een bestand of vul een URL/pad in.');
        done(mode === 'replace' ? { src, alt: text || undefined } : { src, caption: text, alt: text });
      } catch (err) {
        submit.disabled = false;
        status.innerHTML = `<span class="deck-form__warn">${icon('alert', 14)} ${escapeHtml(err.message)}</span>`;
      }
    });
    dropzone(form, (file) => {
      const dt = new DataTransfer();
      dt.items.add(file);
      fileInput.files = dt.files;
      fileInput.dispatchEvent(new Event('change'));
    });
    panel.appendChild(form);
  }

  function renderPanel() {
    if (state.tab === 'gemini') renderGemini();
    else if (state.tab === 'library') renderLibrary();
    else if (state.tab === 'tech') renderTech();
    else renderUpload();
  }

  function render() {
    for (const [id] of TABS) {
      tabBtns[id].classList.toggle('is-active', state.tab === id);
      tabBtns[id].setAttribute('aria-selected', state.tab === id ? 'true' : 'false');
    }
    search.hidden = state.tab === 'upload' || state.tab === 'gemini';
    searchInput.placeholder = state.tab === 'tech' ? 'Zoek een logo (bijv. react, git, database)…' : 'Zoek op bestandsnaam of map…';
    renderPanel();
    if (state.tab !== 'upload' && state.tab !== 'gemini') searchInput.focus();
  }

  render();
  return modal;
}
