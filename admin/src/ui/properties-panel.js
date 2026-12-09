/**
 * Properties Panel (rechterkolom) — contextgevoelig, Figma/Unity-stijl.
 *
 *  - Geen selectie  → Slide- & presentatie-eigenschappen
 *  - Wel selectie   → "Blok Eigenschappen" voor dat exacte onderdeel
 *
 * Elke wijziging werkt LIVE: formulier → bron-behoudende HTML-boom → body →
 * canvas. Er zijn geen Opslaan/OK-knoppen in het paneel.
 */
import * as T from '../blocks/html-tree.js';
import * as B from '../blocks/block-ops.js';
import { describe, crumbLabel } from '../blocks/parsers.js';
import { markdownForm } from '../blocks/md-forms.js';
import { blockToMarkdown, bodyToDoc } from '../markdown/bridge.js';
import { renderFields, segmented, simpleField, h } from './form-kit.js';
import { icon } from './icons.js';
import { escapeHtml } from './util.js';
import { renderCoach } from '../pedagogy/coach-panel.js';
import { titleTip } from '../pedagogy/coach.js';
import { NOTE_PROMPTS, appendNotePrompt } from '../pedagogy/note-prompts.js';
import { detectLayout } from '../blocks/layouts.js';
import { isAutoAnimate } from '../blocks/motion.js';

const shiftLast = (p, d) => (p.length ? [...p.slice(0, -1), p[p.length - 1] + d] : p);

export class PropertiesPanel {
  /**
   * @param {HTMLElement} host
   * @param {object} api  zie Studio.panelApi()
   */
  constructor(host, api) {
    this.host = host;
    this.api = api;
  }

  get state() { return this.api.state; }

  render() {
    const scroll = this.host.scrollTop;
    this.host.innerHTML = '';
    this.host.classList.add('pp');
    if (!this.state.deck) {
      this.host.appendChild(h('p', 'insp-help', 'Open een presentatie om te beginnen.'));
      return;
    }
    const sel = this.state.selection;
    if (!sel) this.renderSlide();
    else if (!this.renderBlock(sel)) { this.state.selection = null; this.renderSlide(); }
    renderCoach(this.host, this.coachApi());
    this.host.scrollTop = scroll;
    this.applyPendingFocus();
  }

  /** Vraag om na de volgende render een veld te focussen (bijv. door de Didactische Coach). */
  focusFieldAfterRender(labelPrefix, { select = true } = {}) {
    this.pendingFocus = labelPrefix;
    this.pendingSelect = select;
  }

  applyPendingFocus() {
    const want = this.pendingFocus;
    if (!want) return;
    this.pendingFocus = null;
    const wrap = [...this.host.querySelectorAll('[data-field-label]')].find((w) => w.dataset.fieldLabel.startsWith(want));
    const input = wrap && wrap.querySelector('input, textarea');
    if (!input) return;
    wrap.scrollIntoView({ block: 'center' });
    input.focus();
    if (this.pendingSelect === false && typeof input.setSelectionRange === 'function' && input.type !== 'color' && input.type !== 'number') {
      try { input.setSelectionRange(input.value.length, input.value.length); } catch { /* geen selectie-API */ }
    } else if (typeof input.select === 'function') input.select();
  }

  coachApi() {
    return {
      state: this.state,
      applyCoach: (r) => this.api.applyCoach(r),
      restoreCoach: (snap) => this.api.restoreCoach(snap),
      openUi: (kind) => this.api.openUi(kind),
      rerender: () => this.render(),
    };
  }

  /* ------------------------------------------------------ Blok Eigenschappen --- */

  renderBlock(sel) {
    const body = this.api.getBody();
    const blocks = B.blocksOf(body);
    const block = blocks[sel.blockIndex];
    if (!block) return false;

    const isHtml = block.type === 'htmlBlock';
    let info;
    let ctx;
    let crumbs = [];
    if (isHtml) {
      const src = block.attrs.html;
      const root = T.parse(src);
      const node = T.nodeAt(root, sel.path);
      if (!node) return false;
      const d = describe(src, node);
      info = { label: d.label, icon: d.icon, badge: node.tag, fields: d.fields };
      for (let n = node.parent; n && n.type === 'el'; n = n.parent) crumbs.unshift({ label: crumbLabel(src, n), path: T.pathOf(n) });
      ctx = this.htmlCtx({ blockIndex: sel.blockIndex, path: sel.path }, sel);
    } else {
      const form = markdownForm(block);
      if (!form) return false;
      info = { label: form.label, icon: form.icon, badge: block.type, fields: [...form.fields] };
      if (block.type === 'codeBlock') {
        info.fields.push({ kind: 'toggle', label: 'Grote letters voor de achterste rij', badge: '.code-lg', value: B.hasCodeLg(body, sel.blockIndex), applyBody: (b, i, v) => B.setCodeLg(b, i, v) });
      }
      ctx = this.mdCtx(sel.blockIndex);
    }

    // header
    const head = h('div', 'pp-head');
    const back = h('button', 'pp-back', `${icon('arrow-left', 14)}<span>← Terug naar Slide-eigenschappen</span>`);
    back.type = 'button';
    back.addEventListener('click', () => this.api.setSelection(null));
    head.appendChild(back);
    const title = h('div', 'pp-title');
    title.appendChild(h('span', 'pp-title__ic', icon(info.icon || 'braces', 18)));
    title.appendChild(h('h2', 'pp-title__name', escapeHtml(info.label)));
    title.appendChild(h('span', 'pp-badge', escapeHtml(info.badge)));
    head.appendChild(title);
    if (crumbs.length) {
      const c = h('div', 'pp-crumbs');
      c.appendChild(h('span', 'pp-crumbs__lead', 'in:'));
      crumbs.forEach((cr, i) => {
        const b = h('button', 'pp-crumb', escapeHtml(cr.label));
        b.type = 'button';
        b.addEventListener('click', () => this.api.selectExact(sel.blockIndex, cr.path));
        c.appendChild(b);
        if (i < crumbs.length - 1) c.appendChild(h('span', 'pp-crumbs__sep', '›'));
      });
      head.appendChild(c);
    }
    this.host.appendChild(head);

    // Zit de selectie in een kolom/kaart/rastercel? Dan kun je daar direct iets aan toevoegen.
    if (isHtml) {
      const html = block.attrs.html;
      const cpath = B.containerPathFor(html, sel.path);
      const node = T.nodeAt(T.parse(html), sel.path);
      if (cpath && !B.isContainer(node)) {
        const cnode = T.nodeAt(T.parse(html), cpath);
        const box = h('div', 'pp-container-add');
        renderFields(box, [{ kind: 'section', label: `Toevoegen aan ${crumbLabel(html, cnode)}`, path: cpath, first: true, actions: ['image', 'text'] }], this.htmlCtx({ blockIndex: sel.blockIndex, path: sel.path }, sel));
        this.host.appendChild(box);
      }
    }

    // "Verschijnen": alleen epistemische stijlen (stapsgewijs, spotlight, teken pad, doorstrepen, callout); geen bounce of spin.
    if (B.canFragment(body, sel)) {
      const options = B.fragmentStyleOptions(body, sel);
      const current = B.fragmentStyle(body, sel);
      const box = h('div', 'pp-fragment');
      box.dataset.fieldLabel = 'Verschijnen';
      box.appendChild(h('div', 'pp-field__head', '<label class="pp-label">Verschijnen tijdens presentatie</label><span class="pp-badge">.fragment</span>'));
      if (options.length > 2) {
        const sel2 = h('select', 'pp-input');
        for (const o of options) {
          const opt = h('option', '', escapeHtml(o.label));
          opt.value = o.id;
          opt.selected = o.id === current;
          sel2.appendChild(opt);
        }
        sel2.addEventListener('change', () => { this.api.setFragmentStyle(sel2.value); this.render(); });
        box.appendChild(sel2);
      } else {
        const f = { kind: 'toggle', label: 'Toon pas na klik tijdens presentatie (Animatiestap / Fragment)', badge: '.fragment', value: current !== 'none' };
        renderFields(box, [f], { apply: () => this.api.toggleFragment(), select() {}, repeater() {}, openItem: -1 });
      }
      this.host.appendChild(box);
    }

    const form = h('div', 'pp-form');
    renderFields(form, info.fields, ctx);
    if (!info.fields.length) form.appendChild(h('p', 'insp-help', 'Dit onderdeel heeft geen instellingen.'));
    this.host.appendChild(form);

    // Assertion-Evidence: subtiele tip direct onder het titelveld (alleen een suggestie).
    const tt = titleTip(this.state.currentSlide);
    if (tt && tt.title.blockIndex === sel.blockIndex && (tt.title.path === null || tt.title.path.join('.') === (sel.path || []).join('.'))) {
      this.host.appendChild(h('p', 'pp-ae-tip', `💡 ${escapeHtml(tt.text)}`));
    }

    this.host.appendChild(isHtml ? this.rawHtmlDetails(sel) : this.rawMdDetails(sel.blockIndex, block));
    return true;
  }

  rawHtmlDetails(sel) {
    const body = this.api.getBody();
    const html = B.htmlAt(body, sel.blockIndex);
    const node = T.nodeAt(T.parse(html), sel.path);
    const d = h('details', 'pp-adv');
    d.appendChild(h('summary', '', 'Geavanceerd: Ruwe HTML (alleen voor developers)'));
    const ta = h('textarea', 'pp-input pp-textarea pp-mono');
    ta.spellcheck = false;
    ta.rows = 10;
    ta.value = html.slice(node.start, node.end);
    let current = html;
    let end = node.end;
    const start = node.start;
    ta.addEventListener('input', () => {
      const next = current.slice(0, start) + ta.value + current.slice(end);
      end = start + ta.value.length;
      current = next;
      this.api.commitBody(B.setHtmlAt(this.api.getBody(), sel.blockIndex, next), { origin: 'form-input', label: 'HTML aangepast', coalesceKey: `raw:${this.state.currentIndex}:${sel.blockIndex}` });
    });
    d.appendChild(ta);
    d.appendChild(h('p', 'insp-help', 'Let op: dit is de echte HTML van het onderdeel. Wijzig dit alleen als je weet wat je doet.'));
    return d;
  }

  rawMdDetails(index, block) {
    const d = h('details', 'pp-adv');
    d.appendChild(h('summary', '', 'Geavanceerd: Ruwe Markdown (alleen voor developers)'));
    const ta = h('textarea', 'pp-input pp-textarea pp-mono');
    ta.spellcheck = false;
    ta.rows = 6;
    ta.value = blockToMarkdown(block);
    ta.addEventListener('input', () => {
      const nodes = bodyToDoc(ta.value).content;
      this.api.commitBody(B.replaceBlock(this.api.getBody(), index, nodes.length ? nodes : [{ type: 'paragraph' }]), { origin: 'form-input', label: 'Markdown aangepast', coalesceKey: `rawmd:${this.state.currentIndex}:${index}` });
    });
    d.appendChild(ta);
    return d;
  }

  /** ctx voor HTML-componenten. `target` = { blockIndex, path } waarop de apply-functies werken. */
  htmlCtx(target, sel) {
    const run = (fn) => {
      const body = this.api.getBody();
      const html = B.htmlAt(body, target.blockIndex);
      if (html == null) return null;
      const node = T.nodeAt(T.parse(html), target.path);
      if (!node) return null;
      return fn(html, node, body);
    };
    const ctx = {
      openItem: sel ? sel.openItem : -1,
      apply: (f, value, { redraw } = {}) => {
        const result = run((html, node, body) => ({ out: f.apply(html, node, value), html, body }));
        if (!result) return;
        const { out, html, body } = result;
        if (typeof out === 'string') {
          if (out !== html) this.api.commitBody(B.setHtmlAt(body, target.blockIndex, out), this.applyOpts(f, target, redraw));
        } else if (out && out.replaceWithCode) {
          const { lang, highlight, text } = out.replaceWithCode;
          const node = { type: 'codeBlock', attrs: { lang, highlight }, content: text ? [{ type: 'text', text }] : [] };
          this.api.commitBody(B.replaceBlock(body, target.blockIndex, node), { origin: 'panel', label: 'Blok omgezet naar code', selection: { blockIndex: target.blockIndex, path: [], highlight: [], openItem: -1 } });
          return;
        }
        if (redraw) this.render();
      },
      repeater: (rep, op, i, dir) => {
        const result = run((html, node, body) => {
          let out = html;
          if (op === 'add') out = rep.add(html, node);
          else if (op === 'remove') out = rep.remove(html, node, i);
          else out = rep.move(html, node, i, dir);
          return { out, body };
        });
        if (!result) return;
        const items = rep.items;
        const cur = this.state.selection || {};
        let highlight = cur.highlight || target.path;
        let openItem = -1;
        if (op === 'move') { highlight = shiftLast(items[i].path, dir); openItem = i + dir; }
        else if (op === 'add') { highlight = items.length ? shiftLast(items[items.length - 1].path, 1) : target.path; openItem = items.length; }
        else highlight = target.path;
        const noun = String(rep.addLabel || '').replace(/^\+\s*/, '').replace(/\s+toevoegen$/i, '') || 'Item';
        const verb = { add: 'toegevoegd', remove: 'verwijderd', move: 'verplaatst' }[op];
        this.api.commitBody(B.setHtmlAt(result.body, target.blockIndex, result.out), {
          origin: 'panel',
          label: `${noun} ${verb}`,
          selection: this.state.selection ? { ...this.state.selection, highlight, openItem } : undefined,
        });
        this.render();
      },
      select: (path) => this.api.selectPath(target.blockIndex, path),
      upload: (file) => this.api.upload(file),
      pickImage: (cur) => this.api.pickImage(cur),
      containerAction: (id, path) => this.api.addToContainer(target.blockIndex, path, id),
    };
    return ctx;
  }

  /** ctx voor Markdown-blokken. */
  mdCtx(index) {
    return {
      openItem: -1,
      apply: (f, value, { redraw } = {}) => {
        const body = this.api.getBody();
        const block = B.blocksOf(body)[index];
        if (f.applyBody) {
          this.api.commitBody(f.applyBody(body, index, value), this.applyOpts(f, { blockIndex: index, path: [] }, redraw));
          if (redraw) this.render();
          return;
        }
        if (!block || !f.applyMd) return;
        const nodes = f.applyMd(block, value);
        this.api.commitBody(B.replaceBlock(body, index, nodes), this.applyOpts(f, { blockIndex: index, path: [] }, redraw));
        if (redraw) this.render();
      },
      repeater() {},
      select() {},
      upload: (file) => this.api.upload(file),
      pickImage: (cur) => this.api.pickImage(cur),
    };
  }

  /** commitBody-opties voor een formulierwijziging: typen (coalescend) of discrete keuze. */
  applyOpts(f, target, redraw) {
    if (redraw === false) {
      return { origin: 'form-input', label: 'Tekst aangepast', coalesceKey: `p:${this.state.currentIndex}:${target.blockIndex}:${(target.path || []).join('.')}:${f.label || f.badge || ''}` };
    }
    return { origin: 'panel', label: 'Eigenschap aangepast' };
  }

  /* ----------------------------------------------- Slide & Presentatie --- */

  renderSlide() {
    const slide = this.state.currentSlide;
    const a = slide.attrsData;
    const root = this.host;

    const head = h('div', 'pp-head');
    head.appendChild(h('h2', 'pp-title__name', `Slide ${this.state.currentIndex + 1} · Eigenschappen`));
    head.appendChild(h('p', 'insp-help', 'Klik op een onderdeel op de slide om dat onderdeel te bewerken.'));
    root.appendChild(head);

    /* layout */
    root.appendChild(h('div', 'pp-section-title pp-section-title--first', 'Layout'));
    this.renderLayout(root, a);

    /* thema */
    root.appendChild(h('div', 'pp-section-title', 'Slide-thema'));
    const cls = (a.class || '').split(/\s+/).filter(Boolean);
    const theme = a['data-state'] === 'pauze' ? 'pauze' : cls.includes('bleed') ? 'hero' : cls.includes('dark') ? 'donker' : 'licht';
    root.appendChild(segmented([
      ['licht', 'Licht', 'eye'], ['donker', 'Donker', 'palette'], ['hero', 'Hero', 'hero'], ['pauze', 'Pauze', 'timer'],
    ], theme, (t) => { this.setTheme(t); this.render(); }));
    root.appendChild(h('p', 'insp-help', 'Donker = .dark · Hero = .bleed (beeldvullend, donker) · Pauze = pauze-slide.'));

    /* achtergrond */
    root.appendChild(simpleField('color', { label: 'Achtergrondkleur', badge: 'data-background-color', value: a['data-background-color'] || '#ffffff', clearable: true }, (v) => {
      this.api.updateSlideAttrs((obj) => { if (v) obj['data-background-color'] = v; else delete obj['data-background-color']; }, { label: 'Achtergrondkleur aangepast', origin: v ? 'form-input' : 'action', coalesceKey: 'attr:bg' });
      if (!v) this.render();
    }));

    /* achtergrondafbeelding */
    root.appendChild(h('div', 'pp-section-title', 'Achtergrondafbeelding'));
    this.renderBackgroundImage(root, a);

    /* beweging */
    root.appendChild(h('div', 'pp-section-title', 'Beweging'));
    this.renderMotion(root, a);

    /* footer */
    root.appendChild(h('div', 'pp-section-title', 'Footer'));
    this.renderFooter(root);

    /* notities */
    root.appendChild(h('div', 'pp-section-title', 'Docentnotities (Note:)'));
    const chips = h('div', 'pp-note-chips');
    for (const p of NOTE_PROMPTS) {
      const b = h('button', 'pp-note-chip', escapeHtml(p.label));
      b.type = 'button';
      b.title = `${p.title}: voegt een regel onderaan je notitie toe`;
      b.addEventListener('click', () => {
        this.api.setNote(appendNotePrompt(this.state.currentSlide.noteText, p.text));
        this.render();
        const ta = this.host.querySelector('.pp-notes textarea');
        if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); ta.scrollTop = ta.scrollHeight; }
      });
      chips.appendChild(b);
    }
    root.appendChild(chips);
    const notes = simpleField('textarea', { label: 'Alleen zichtbaar in de sprekersweergave (toets S)', value: slide.noteText }, (v) => this.api.setNote(v));
    notes.classList.add('pp-notes');
    root.appendChild(notes);

    /* lesgegevens */
    this.renderLesgegevens(root);

    /* geavanceerd */
    const adv = h('details', 'pp-adv');
    adv.appendChild(h('summary', '', 'Geavanceerd: Slide-attributen (alleen voor developers)'));
    const set = (key) => (v) => this.api.updateSlideAttrs((obj) => { if (v === '') delete obj[key]; else obj[key] = v; }, { label: 'Slide-attribuut aangepast', origin: 'form-input', coalesceKey: `attr:${key}` });
    adv.appendChild(simpleField('text', { label: 'Klassen', badge: 'class', value: a.class || '' }, set('class')));
    adv.appendChild(simpleField('text', { label: 'State', badge: 'data-state', value: a['data-state'] || '' }, set('data-state')));
    adv.appendChild(simpleField('text', { label: 'Zichtbaarheid', badge: 'data-visibility', value: a['data-visibility'] || '' }, set('data-visibility')));
    root.appendChild(adv);
  }


  /** Layout-modus: Standaard, Hero-scrim, Split-bleed of Dark pivot (attributen én body in één Undo-stap). */
  renderLayout(root, a) {
    const cur = detectLayout(a);
    const apply = (mode, opts) => { this.api.applyLayout(mode, opts); this.render(); };
    root.appendChild(segmented([
      ['standard', 'Standaard', 'file-text'], ['scrim', 'Hero-scrim', 'hero'], ['split', 'Split-bleed', 'columns'], ['invert', 'Dark pivot', 'palette'],
    ], cur.mode, (mode) => { if (mode !== cur.mode) apply(mode, {}); }));

    if (cur.mode === 'scrim') {
      root.appendChild(h('div', 'pp-sublabel', 'Scrim'));
      root.appendChild(segmented([['left', 'Links'], ['bottom', 'Onder'], ['card', 'Kaart']], cur.variant, (variant) => apply('scrim', { variant, at: cur.at })));
      if (cur.variant === 'card') {
        root.appendChild(h('div', 'pp-sublabel', 'Kaart op'));
        root.appendChild(segmented([['right', 'Rechts'], ['bottom', 'Onder']], cur.at, (at) => apply('scrim', { variant: 'card', at })));
      }
    } else if (cur.mode === 'split') {
      root.appendChild(h('div', 'pp-sublabel', 'Beeld aan'));
      root.appendChild(segmented([['right', 'Rechts'], ['left', 'Links']], cur.side, (side) => apply('split', { side, size: cur.size })));
      root.appendChild(h('div', 'pp-sublabel', 'Verhouding beeld'));
      root.appendChild(segmented([['50', '50/50'], ['60', '60%'], ['40', '40%']], cur.size, (size) => apply('split', { side: cur.side, size })));
    }

    const help = {
      standard: 'Wit canvas. Wissel af met beeld en zwart, zodat het ritme blijft.',
      scrim: 'Beeld over de hele slide met een verloop voor de tekst (hook, casus of transfervraag).',
      split: 'Tekst naast een beeld dat tot de rand loopt: de kop is de bewering, het beeld het bewijs.',
      invert: 'Donkere slide voor een Concept Test of een misvatting.',
    }[cur.mode];
    root.appendChild(h('p', 'insp-help', help));

    if (cur.mode === 'scrim' || cur.mode === 'split') {
      const b = h('button', 'pp-btn', `${icon('image', 14)}<span>Beeld kiezen / Gemini-prompt</span>`);
      b.type = 'button';
      b.addEventListener('click', () => this.api.openVisualDialog(cur.mode === 'split' ? 'split' : 'background'));
      root.appendChild(b);
      const hints = this.api.layoutHints ? this.api.layoutHints() : null;
      if (hints && hints.slot && hints.flowImage) {
        const use = h('button', 'pp-btn', `${icon('image', 14)}<span>Gebruik het beeld op deze slide als ${cur.mode === 'split' ? 'split-beeld' : 'hero-achtergrond'}</span>`);
        use.type = 'button';
        use.addEventListener('click', () => apply(cur.mode, { variant: cur.variant, at: cur.at, side: cur.side, size: cur.size }));
        root.appendChild(use);
      }
    }
  }

  /** Beweging: Auto-Animate aan/uit en de Magic Move-kopie. Geen decoratieve effecten. */
  renderMotion(root, a) {
    root.appendChild(simpleField('toggle', { label: 'Auto-Animate: onderdelen met dezelfde data-id bewegen mee', badge: 'data-auto-animate', value: isAutoAnimate(a) }, (v) => {
      this.api.updateSlideAttrs((obj) => { if (v) obj['data-auto-animate'] = ''; else delete obj['data-auto-animate']; }, { label: 'Auto-Animate aangepast' });
      this.render();
    }));
    const b = h('button', 'pp-btn', `${icon('sparkles', 14)}<span>Dupliceer voor Auto-Animate (Magic Move)</span>`);
    b.type = 'button';
    b.title = 'Dupliceert deze slide direct erna en zet op beide slides data-auto-animate en overeenkomende data-id\'s (kop, blokken en footer).';
    b.addEventListener('click', () => this.api.magicMove());
    root.appendChild(b);
    root.appendChild(h('p', 'insp-help', 'Pas op de tweede slide aan wat moet verschuiven, krimpen of oplichten: wat dezelfde data-id heeft, beweegt vanzelf.'));
  }

  /** Achtergrondafbeelding via reveal's data-background-*-attributen (`<!-- .slide: -->`). */
  renderBackgroundImage(root, a) {
    const set = (key, v) => this.api.updateSlideAttrs((obj) => { if (v === '' || v == null) delete obj[key]; else obj[key] = String(v); }, { label: 'Achtergrondafbeelding aangepast', origin: 'form-input', coalesceKey: `attr:${key}` });
    const has = !!a['data-background-image'];
    const opacity = a['data-background-opacity'] != null ? Math.round(parseFloat(a['data-background-opacity']) * 100) : 100;
    const fields = [
      { kind: 'image', label: 'Afbeelding (pad of URL)', badge: 'data-background-image', value: a['data-background-image'] || '', upload: true, set: (v) => set('data-background-image', v) },
    ];
    if (has) {
      fields.push(
        { kind: 'segmented', label: 'Weergave', badge: 'data-background-size', value: a['data-background-size'] || 'cover', options: [['cover', 'Vullen'], ['contain', 'Passend']], set: (v) => set('data-background-size', v) },
        { kind: 'focus', label: 'Focuspunt', badge: 'data-background-position', value: a['data-background-position'] || '50% 50%', set: (v) => set('data-background-position', v === '50% 50%' ? '' : v) },
        { kind: 'range', label: 'Dekking', badge: 'data-background-opacity', value: opacity, min: 0, max: 100, step: 5, unit: '%', set: (v) => set('data-background-opacity', Number(v) >= 100 ? '' : (Number(v) / 100).toFixed(2).replace(/0$/, '')) },
        { kind: 'button', label: 'Achtergrondafbeelding verwijderen', set: () => { for (const k of ['data-background-image', 'data-background-size', 'data-background-position', 'data-background-opacity']) set(k, ''); } },
      );
    }
    const form = h('div', 'pp-form');
    renderFields(form, fields, {
      openItem: -1, select() {}, repeater() {},
      upload: (file) => this.api.upload(file),
      pickImage: (cur) => this.api.pickImage(cur),
      apply: (f, v, { redraw } = {}) => { f.set(v); if (redraw) this.render(); },
    });
    root.appendChild(form);
    root.appendChild(h('p', 'insp-help', 'Combineer met het thema Donker en een lagere dekking voor leesbare tekst.'));
  }

  setTheme(theme) {
    this.api.updateSlideAttrs((obj) => {
      const classes = (obj.class || '').split(/\s+/).filter((c) => c && c !== 'dark' && c !== 'bleed');
      if (obj['data-state'] === 'pauze') delete obj['data-state'];
      if (obj['data-background-color'] === '#111111') delete obj['data-background-color'];
      const add = { donker: ['dark'], hero: ['bleed', 'dark'], licht: [], pauze: [] }[theme];
      const next = [...classes, ...add];
      const rebuilt = {};
      if (next.length) rebuilt.class = next.join(' ');
      for (const [k, v] of Object.entries(obj)) if (k !== 'class') rebuilt[k] = v;
      if (theme === 'donker' || theme === 'hero') rebuilt['data-background-color'] = '#111111';
      if (theme === 'pauze') rebuilt['data-state'] = 'pauze';
      for (const k of Object.keys(obj)) delete obj[k];
      Object.assign(obj, rebuilt);
    }, { label: 'Slide-thema aangepast' });
  }

  renderFooter(root) {
    const body = this.api.getBody();
    const found = B.findFooter(body);
    if (!found) {
      const b = h('button', 'pp-btn pp-btn--add', `${icon('plus', 14)}<span>Footer toevoegen</span>`);
      b.type = 'button';
      b.addEventListener('click', () => { this.api.addFooter(); this.render(); });
      root.appendChild(b);
      return;
    }
    const html = B.htmlAt(body, found.blockIndex);
    const node = T.nodeAt(T.parse(html), found.path);
    const d = describe(html, node);
    const form = h('div', 'pp-form');
    renderFields(form, d.fields, this.htmlCtx({ blockIndex: found.blockIndex, path: found.path }, null));
    root.appendChild(form);
    const sel = h('button', 'pp-link', 'Footer op de slide selecteren');
    sel.type = 'button';
    sel.addEventListener('click', () => this.api.selectExact(found.blockIndex, found.path));
    root.appendChild(sel);
  }

  renderLesgegevens(root) {
    const fm = this.state.deck.frontmatter;
    const d = h('details', 'pp-adv');
    d.appendChild(h('summary', '', 'Lesgegevens (hele presentatie)'));
    if (!fm) {
      d.appendChild(h('p', 'insp-help', 'Dit deck heeft geen frontmatter.'));
      root.appendChild(d);
      return;
    }
    const cloneBtn = h('button', 'studio-btn', `${icon('copy', 14)}<span>Kopie maken</span>`);
    cloneBtn.type = 'button';
    cloneBtn.title = 'Maak een eigen kopie; het origineel blijft ongewijzigd';
    cloneBtn.addEventListener('click', () => this.api.cloneDeck());
    d.appendChild(h('p', 'insp-help', 'Wil je deze presentatie aanpassen zonder het origineel te overschrijven? Maak eerst een kopie.'));
    d.appendChild(cloneBtn);
    const loc = h('div', 'pp-location');
    const refreshLoc = () => {
      loc.textContent = '';
      const info = this.api.locationInfo && this.api.locationInfo();
      if (!info || !info.target) return;
      loc.appendChild(h('p', 'insp-help', `Deze presentatie staat in ${info.current}, maar hoort bij deze gegevens in ${info.target}.`));
      const btn = h('button', 'studio-btn studio-btn--primary', 'Verplaatsen');
      btn.type = 'button';
      btn.addEventListener('click', () => this.api.moveDeck());
      loc.appendChild(btn);
    };
    const set = (key, numeric = false) => (v) => { this.api.setFrontmatter(key, numeric && /^\d+$/.test(v) ? Number(v) : v); refreshLoc(); };
    refreshLoc();
    d.appendChild(loc);
    d.appendChild(simpleField('text', { label: 'Titel', value: fm.get('title') || '' }, set('title')));
    d.appendChild(simpleField('text', { label: 'Cohort', value: fm.get('cohort') || '' }, set('cohort')));
    d.appendChild(simpleField('text', { label: 'Leerjaar', value: String(fm.get('leerjaar') ?? '') }, set('leerjaar', true)));
    d.appendChild(simpleField('text', { label: 'Module (1–4)', value: String(fm.get('module') ?? '') }, (v) => {
      const m = /^[1-4]$/.test(v.trim()) ? Number(v.trim()) : null;
      this.api.setFrontmatter('module', m ?? v);
      if (m != null) this.api.setFrontmatter('periode', m <= 2 ? 1 : 2);
      refreshLoc();
    }));
    d.appendChild(h('p', 'insp-help', `Periode: ${fm.get('periode') ?? '—'} (volgt uit de module: 1–2 = periode 1, 3–4 = periode 2).`));
    d.appendChild(simpleField('text', { label: 'Auteur', value: fm.get('auteur') || '' }, set('auteur')));
    const tags = fm.get('tags');
    d.appendChild(simpleField('text', { label: 'Tags (komma)', value: Array.isArray(tags) ? tags.join(', ') : String(tags || '') }, (v) => this.api.setFrontmatter('tags', v.split(',').map((s) => s.trim()).filter(Boolean))));
    root.appendChild(d);
  }
}
