/**
 * Kleine, herbruikbare UI-helpers voor de GLR Slide Studio (geen afhankelijkheden).
 */

/** Escapecode voor veilige HTML-interpolatie. */
export function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}

/** `Introductie Databases` → `introductie-databases` (slug-veilig). */
export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** `jaar-1` → "Jaar 1", `2026-2027` blijft, `design1_logos` → "Design1 logos". */
export function prettifySegment(segment) {
  if (/^\d{4}\s*[–-]\s*\d{4}$/.test(segment)) return segment;
  const mod = String(segment).match(/^module-(\d)$/);
  if (mod) return `Module ${mod[1]}`;
  const cleaned = String(segment).replace(/^[0-9]+[-_]/, '').replace(/[-_]+/g, ' ').trim();
  return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : segment;
}

/** Geldige GLR-mapnaam: begint met letter/cijfer, alleen a-z 0-9 _ -. */
export const SLUG_RE = /^[a-z0-9][a-z0-9_-]*$/;

/** Standaard vak/module-prefixes voor nieuwe presentaties. */
export const SUBJECT_PREFIXES = [
  { value: 'beroeps1', label: 'beroeps1 — Beroepsproject Leerjaar 1', subject: 'Beroeps 1' },
  { value: 'beroeps2', label: 'beroeps2 — Beroepsproject Leerjaar 2', subject: 'Beroeps 2' },
  { value: 'design1', label: 'design1 — Design', subject: 'Design' },
  { value: 'interface1', label: 'interface1 — Interface & Front-end', subject: 'Interface' },
  { value: 'mvi-k09', label: 'mvi-k09 — Keuzedeel MVI', subject: 'MVI' },
  { value: 'webxr', label: 'webxr — WebXR', subject: 'WebXR' },
  { value: 'immersive-design', label: 'immersive-design — Immersive Design', subject: 'Immersive Design' },
  { value: 'orientatieklas', label: 'orientatieklas — Oriëntatieklas', subject: 'Oriëntatieklas' },
  { value: 'custom', label: 'custom — Aangepaste prefix', subject: '' },
];

/** Map-prefix van een deck-entry (`design1_logos` → `design1`). */
export function entryPrefix(entry) {
  const rel = entry.md || entry.html || '';
  const parts = rel.split('/');
  const folder = parts[parts.length - 2] || '';
  return folder.split('_')[0] || folder;
}

const SUBJECT_MATCHERS = [
  { re: /^beroeps/, label: 'Beroeps' },
  { re: /^design/, label: 'Design' },
  { re: /^interface/, label: 'Interface' },
  { re: /^mvi/, label: 'MVI' },
  { re: /^webxr/, label: 'WebXR' },
  { re: /^immersive/, label: 'Immersive Design' },
  { re: /^orientatieklas/, label: 'Oriëntatieklas' },
];

/** Vakgebied-label op basis van de map-prefix. */
export function entrySubject(entry) {
  const prefix = entryPrefix(entry);
  const hit = SUBJECT_MATCHERS.find((m) => m.re.test(prefix));
  return hit ? hit.label : 'Overig';
}

/** Leerjaar-label (`Leerjaar 1`) of "Overig". */
export function entryLeerjaar(entry) {
  const lj = String(entry.leerjaar == null ? '' : entry.leerjaar).trim();
  return ['1', '2', '3'].includes(lj) ? `Leerjaar ${lj}` : 'Overig';
}

/** Geldig modulenummer (1–4) of `null`. Een schooljaar heeft 4 modules. */
export function parseModule(value) {
  const m = String(value == null ? '' : value).trim();
  return ['1', '2', '3', '4'].includes(m) ? Number(m) : null;
}

/** Periode bij een module: module 1–2 → periode 1, module 3–4 → periode 2 (2 periodes per schooljaar). */
export function periodeForModule(module) {
  const m = parseModule(module);
  return m == null ? null : (m <= 2 ? 1 : 2);
}

/** Module van een deck-entry: `module` uit de frontmatter, anders `module-<n>` uit het pad. */
export function entryModule(entry) {
  const fromFm = parseModule(entry.module);
  if (fromFm != null) return fromFm;
  const hit = String(entry.md || entry.html || '').match(/(?:^|\/)module-([1-4])(?:\/|$)/);
  return hit ? Number(hit[1]) : null;
}

/** Module-label (`Module 1`) of "Overig". */
export function entryModuleLabel(entry) {
  const m = entryModule(entry);
  return m == null ? 'Overig' : `Module ${m}`;
}

/** Periode-label (`Periode 1`) of "Overig"; volgt uit de module, anders uit `periode` (1–2). */
export function entryPeriode(entry) {
  const m = entryModule(entry);
  const p = m != null ? periodeForModule(m) : String(entry.periode == null ? '' : entry.periode).trim();
  return ['1', '2'].includes(String(p)) ? `Periode ${p}` : 'Overig';
}

/**
 * Doelmap voor een deck op basis van cohort, leerjaar, module en slug-prefix:
 * `presentations/<cohort>/jaar-<n>/<vak>/module-<m>/<slug>`.
 * Uitzonderingen: mvi-k09 → `<cohort>/vmbo/keuzevak-mvi-k09/module-<m>`,
 * oriëntatieklas → `<cohort>/orientatieklas/csd/module-<m>` (beide zonder leerjaar).
 * Geeft `null` terug als de locatie niet uit de gegevens af te leiden is
 * (onbekende prefix, ongeldig cohort, leerjaar of module): dan blijft het deck waar het staat.
 */
export function deckFolder({ cohort, leerjaar, module, slug }) {
  const c = String(cohort || '').trim();
  const lj = String(leerjaar == null ? '' : leerjaar).trim();
  const s = String(slug || '').trim();
  const m = parseModule(module);
  if (!/^\d{4}-\d{4}$/.test(c) || !SLUG_RE.test(s) || m == null) return null;
  const prefix = s.split('_')[0];
  if (/^mvi/.test(prefix)) return `presentations/${c}/vmbo/keuzevak-mvi-k09/module-${m}/${s}`;
  if (/^orientatieklas/.test(prefix)) return `presentations/${c}/orientatieklas/csd/module-${m}/${s}`;
  if (!['1', '2', '3'].includes(lj)) return null;
  let vak = null;
  if (/^beroeps/.test(prefix)) vak = 'beroeps';
  else if (/^design/.test(prefix)) vak = 'design';
  else if (/^interface/.test(prefix)) vak = 'interface';
  else if (/^(webxr|immersive)/.test(prefix)) vak = 'minor-immersive-design';
  return vak ? `presentations/${c}/jaar-${lj}/${vak}/module-${m}/${s}` : null;
}

/**
 * Relatief pad van een deck (bijv. `presentations/…/deck/slides.md`) naar een
 * repo-bestand (bijv. `shared/img/glr-logo.svg`). Zonder deck-pad: het publieke
 * absolute pad `/presentations/<pad>` (zoals de uploads).
 */
export function relativeAssetPath(deckPath, repoPath) {
  const target = String(repoPath || '').replace(/^\/+/, '');
  if (!deckPath || !deckPath.includes('/')) return `/presentations/${target}`;
  const from = deckPath.split('/').slice(0, -1);
  const to = target.split('/');
  let i = 0;
  while (i < from.length && i < to.length - 1 && from[i] === to[i]) i += 1;
  return [...Array(from.length - i).fill('..'), ...to.slice(i)].join('/');
}

/** Kopieert tekst naar het klembord (met `execCommand`-terugval); geeft `true` bij succes. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
}
