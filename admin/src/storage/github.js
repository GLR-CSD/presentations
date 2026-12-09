/**
 * GitHub-sync via Octokit — direct naar `main`, geen Pull Requests.
 *
 * Meerdere gewijzigde bestanden (bijv. slides.md + een geüploade afbeelding)
 * worden als **één atomaire commit** weggeschreven via de Git Data API
 * (blob → tree → commit → ref-update), zodat de deploy-workflow maar één keer
 * draait. Octokit wordt pas geladen wanneer je daadwerkelijk synchroniseert
 * (dynamische import → aparte chunk, offline niet nodig).
 */
import { parseFrontmatter } from '../state/frontmatter.js';

const DEFAULT_REPO = { owner: 'GLR-CSD', repo: 'presentations', branch: 'main' };

let octokit = null;

/**
 * `fetch` die de HTTP-cache van de browser altijd laat hervalideren. GitHub
 * stuurt `Cache-Control: private, max-age=60`; zonder dit geeft `getRef` tot
 * 60 s na een commit nog de oude sha terug → "Update is not a fast forward".
 * Ongewijzigde data komt als goedkope 304 terug (telt niet mee voor de rate-limit).
 */
const freshFetch = (url, opts) => fetch(url, { ...opts, cache: 'no-cache' });

/** Maakt (of hergebruikt) de Octokit-client met een PAT. */
export async function connect(token) {
  const { Octokit } = await import('octokit');
  octokit = new Octokit({ auth: token, request: { fetch: freshFetch } });
  return octokit;
}

/** Alleen voor tests: injecteert een (gestubde) client. */
export function _setClientForTests(api) {
  octokit = api;
}

/**
 * Valideert een token door de repository op te vragen (`GET /repos/{owner}/{repo}`).
 * Gooit een fout bij een ongeldig token (401) of ontbrekende repo-toegang (404).
 * @returns {Promise<object>} de repo-metadata (o.a. `full_name`, `private`).
 */
export async function validateToken(token, opts = {}) {
  const { owner, repo } = { ...DEFAULT_REPO, ...opts };
  const api = await connect(token);
  const res = await api.rest.repos.get({ owner, repo });
  return res.data;
}


/**
 * Vertaalt een Octokit-fout naar een begrijpelijke Nederlandse melding.
 * Zet `err.isPermission = true` bij 401/403 zodat de UI het token opnieuw kan vragen.
 */
export function describeGitHubError(err, opts = {}) {
  const { owner, repo } = { ...DEFAULT_REPO, ...opts };
  const status = err && err.status;
  if (status === 401) {
    err.isPermission = true;
    return 'GitHub: je token is ongeldig of verlopen. Voer een nieuw token in.';
  }
  if (status === 403 || status === 404) {
    err.isPermission = true;
    return `GitHub: je token mag niet schrijven naar ${owner}/${repo}. Maak het token aan met `
      + `Resource owner = ${owner} (niet je eigen account), Repository = ${repo} en `
      + 'Contents = Read and write. Staat het token op "pending", laat het dan goedkeuren door een org-beheerder.';
  }
  return `GitHub: ${(err && err.message) || 'onbekende fout'}`;
}

function client() {
  if (!octokit) throw new Error('Niet verbonden met GitHub. Voer eerst een token in.');
  return octokit;
}

/** Leest de volledige bestandsboom en leidt daar de decks uit af. */
export async function listDecks(opts = {}) {
  const { owner, repo, branch } = { ...DEFAULT_REPO, ...opts };
  const ref = await client().rest.git.getRef({ owner, repo, ref: `heads/${branch}` });
  const tree = await client().rest.git.getTree({ owner, repo, tree_sha: ref.data.object.sha, recursive: 'true' });
  const files = tree.data.tree.filter((t) => t.type === 'blob');

  const decks = [];
  for (const f of files) {
    if (!/^presentations\/.*\.md$/i.test(f.path)) continue;
    const base = f.path.replace(/\.md$/i, '');
    const isSlides = /\/slides\.md$/i.test(f.path);
    const htmlPath = isSlides ? `${f.path.replace(/\/slides\.md$/i, '')}/index.html` : `${base}.html`;
    const hasHtml = files.some((x) => x.path === htmlPath);
    // Alleen echte decks (slides.md of een .md met frontmatter) — we lezen de
    // frontmatter niet hier (te veel requests); slides.md is altijd een deck.
    if (!isSlides) continue;
    decks.push({
      md: f.path,
      html: hasHtml ? htmlPath : null,
      title: f.path.replace(/^presentations\//, '').replace(/\/slides\.md$/, '').split('/').pop(),
      family: 'markdown',
      source: 'github',
    });
  }
  return decks;
}

/** Leest één bestand uit de repo (tekst). */
export async function readTextFile(path, opts = {}) {
  const { owner, repo, branch } = { ...DEFAULT_REPO, ...opts };
  const res = await client().rest.repos.getContent({ owner, repo, path, ref: branch });
  const data = res.data;
  if (Array.isArray(data) || !data.content) throw new Error(`${path} is geen bestand.`);
  return { text: decodeBase64(data.content), sha: data.sha };
}

/** Namen van de bestanden in een map van de repo (leeg als de map niet bestaat). */
export async function listDirNames(path, opts = {}) {
  const { owner, repo, branch } = { ...DEFAULT_REPO, ...opts };
  try {
    const res = await client().rest.repos.getContent({ owner, repo, path: path.replace(/\/+$/, ''), ref: branch });
    return Array.isArray(res.data) ? res.data.filter((x) => x.type === 'file').map((x) => x.name) : [];
  } catch {
    return [];
  }
}

/** Leest een tekstbestand; `null` als het niet bestaat. */
export async function readTextFileIfExists(path, opts = {}) {
  try {
    return (await readTextFile(path, opts)).text;
  } catch (err) {
    if (err && err.status === 404) return null;
    throw err;
  }
}

/** Haalt de frontmatter-metadata van een deck op (zonder het hele bestand te tonen). */
export async function readDeckMeta(path, opts = {}) {
  const { text } = await readTextFile(path, opts);
  const fm = parseFrontmatter(text);
  return fm ? fm.toObject() : {};
}

const MAX_COMMIT_ATTEMPTS = 3;

function isNotFastForward(err) {
  return !!err && err.status === 422 && /fast[- ]forward/i.test(err.message || '');
}

/**
 * Leest de tip van de branch, bouwt daarop een tree + commit en verplaatst de
 * ref (zonder force). Is de branch intussen verschoven (422 "not a fast
 * forward"), dan wordt alles opnieuw op de nieuwe tip gebouwd — veilig, omdat
 * `buildEntries` alleen paden toevoegt/vervangt/verwijdert t.o.v. `base_tree`.
 * @param {(baseCommit: object) => Promise<object[]>|object[]} buildEntries tree-entries voor deze basis
 * @returns {Promise<string>} commitSha
 */
async function commitToBranch(api, { owner, repo, branch, message, buildEntries }) {
  for (let attempt = 1; ; attempt += 1) {
    const ref = await api.rest.git.getRef({ owner, repo, ref: `heads/${branch}` });
    const baseSha = ref.data.object.sha;
    const baseCommit = await api.rest.git.getCommit({ owner, repo, commit_sha: baseSha });
    const entries = await buildEntries(baseCommit.data);
    const tree = await api.rest.git.createTree({ owner, repo, base_tree: baseCommit.data.tree.sha, tree: entries });
    const commit = await api.rest.git.createCommit({ owner, repo, message, tree: tree.data.sha, parents: [baseSha] });
    try {
      await api.rest.git.updateRef({ owner, repo, ref: `heads/${branch}`, sha: commit.data.sha });
      return commit.data.sha;
    } catch (err) {
      if (!isNotFastForward(err) || attempt >= MAX_COMMIT_ATTEMPTS) throw err;
    }
  }
}

/**
 * Schrijft meerdere bestanden in één atomaire commit naar de branch.
 * Blobs worden eerst (één keer) geüpload, pas daarna wordt de branch-tip
 * gelezen — zo zit een grote upload niet tussen ref-lezen en ref-update.
 * @param {string} message commit-message
 * @param {Array<{path:string,content:string,encoding?:'utf-8'|'base64'}>} files
 * @returns {Promise<string>} de `commitSha` van de nieuwe commit op de branch
 */
export async function commitFiles(message, files, opts = {}) {
  const { owner, repo, branch } = { ...DEFAULT_REPO, ...opts };
  const api = client();

  const blobs = [];
  for (const f of files) {
    const res = await api.rest.git.createBlob({ owner, repo, content: f.content, encoding: f.encoding || 'utf-8' });
    blobs.push({ path: f.path, mode: '100644', type: 'blob', sha: res.data.sha });
  }

  return commitToBranch(api, { owner, repo, branch, message, buildEntries: () => blobs });
}

/**
 * Verplaatst een hele deck-map in één atomaire commit. Bestaande blobs worden
 * hergebruikt (assets worden niet opnieuw geüpload); `overrides` vervangt de
 * inhoud van bestanden (bv. nieuwe slides.md / herschreven index.html).
 * @param {string} message commit-message
 * @param {string} fromDir bv. `presentations/beroeps1_x`
 * @param {string} toDir bv. `presentations/2026-2027/jaar-1/beroeps/beroeps1_x`
 * @param {(relPath:string, text:string)=>string|null} [rewrite] herschrijft tekstbestanden (null = ongewijzigd)
 * @param {{ slidesContent?: string }} [extra] actuele (mogelijk onopgeslagen) slides.md
 * @returns {Promise<string>} commitSha
 */
export function moveDeck(message, fromDir, toDir, rewrite, extra = {}, opts = {}) {
  return copyOrMoveDeck(message, fromDir, toDir, rewrite, extra, opts, false);
}

/**
 * Kopieert een hele deck-map naar een nieuwe map in één atomaire commit; het
 * origineel blijft ongemoeid. Zelfde parameters als `moveDeck`
 * (`extra.slidesContent` = slides.md van de kopie).
 * @returns {Promise<string>} commitSha
 */
export function cloneDeck(message, fromDir, toDir, rewrite, extra = {}, opts = {}) {
  return copyOrMoveDeck(message, fromDir, toDir, rewrite, extra, opts, true);
}

async function copyOrMoveDeck(message, fromDir, toDir, rewrite, extra, opts, keepSource) {
  const { owner, repo, branch } = { ...DEFAULT_REPO, ...opts };
  const api = client();
  fromDir = fromDir.replace(/\/+$/, '');
  toDir = toDir.replace(/\/+$/, '');
  if (toDir === fromDir || toDir.startsWith(`${fromDir}/`)) throw new Error('Ongeldige doelmap.');

  const buildEntries = async (baseCommit) => {
    const full = await api.rest.git.getTree({ owner, repo, tree_sha: baseCommit.tree.sha, recursive: 'true' });
    if (full.data.truncated) throw new Error('De repo-boom is te groot om veilig te verplaatsen of te kopiëren.');
    const files = full.data.tree.filter((t) => t.type === 'blob');
    if (files.some((t) => t.path.startsWith(`${toDir}/`))) throw new Error(`Doelmap bestaat al: ${toDir}`);
    const mine = files.filter((t) => t.path.startsWith(`${fromDir}/`));
    if (!mine.length) throw new Error(`Geen bestanden gevonden in ${fromDir}.`);

    const entries = [];
    for (const f of mine) {
      const rel = f.path.slice(fromDir.length + 1);
      let sha = f.sha;
      let text = null;
      if (rel === 'slides.md' && extra.slidesContent != null) text = extra.slidesContent;
      else if (rewrite && /\.(html|md|css|js)$/i.test(rel)) {
        const old = await api.rest.git.getBlob({ owner, repo, file_sha: f.sha });
        const cur = decodeBase64(old.data.content);
        const next = rewrite(rel, cur);
        if (next != null && next !== cur) text = next;
      }
      if (text != null) sha = (await api.rest.git.createBlob({ owner, repo, content: text, encoding: 'utf-8' })).data.sha;
      entries.push({ path: `${toDir}/${rel}`, mode: f.mode || '100644', type: 'blob', sha });
      if (!keepSource) entries.push({ path: f.path, mode: f.mode || '100644', type: 'blob', sha: null });
    }
    return entries;
  };

  return commitToBranch(api, { owner, repo, branch, message, buildEntries });
}

/** Is dit de deploy-workflow? Bewust soepel: pad kan licht afwijken. */
export function isDeployRun(run) {
  return !!run && (
    (run.path && run.path.endsWith('deploy.yml'))
    || (run.name && run.name.toLowerCase().includes('deploy'))
  );
}

/**
 * Zoekt de deploy-workflow-run (GitHub Actions) voor een commit, of de meest
 * recente run op de branch. Geeft `null` terug als de run nog niet bestaat
 * (HTTP 200 met lege lijst = "wachtend"). Gooit alleen bij echte API-fouten;
 * de fout draagt `.status` (403/404 = token mist *Actions: read*).
 */
export async function getWorkflowRunForCommit(commitSha, opts = {}) {
  const { owner, repo, branch } = { ...DEFAULT_REPO, ...opts };
  const params = { owner, repo, branch, per_page: 10 };
  if (commitSha) params.head_sha = commitSha;
  const res = await client().request('GET /repos/{owner}/{repo}/actions/runs', params);
  const runs = (res.data && res.data.workflow_runs) || [];
  return runs.find(isDeployRun) || null;
}

/** Publieke GitHub Pages-URL van een deck (map van het slides.md-pad). */
export function pagesUrl(deckPath = '', opts = {}) {
  const { owner, repo } = { ...DEFAULT_REPO, ...opts };
  const dir = String(deckPath).replace(/\/?[^/]*\.md$/i, '').replace(/^\/+|\/+$/g, '');
  return `https://${owner.toLowerCase()}.github.io/${repo}/${dir ? `${dir}/` : ''}`;
}

/** Link naar de Actions-pagina van de repo. */
export function actionsUrl(opts = {}) {
  const { owner, repo } = { ...DEFAULT_REPO, ...opts };
  return `https://github.com/${owner}/${repo}/actions`;
}

/** Uploadt een afbeelding (base64) naar shared/img/uploads/. */
export function uploadImageBase64(filename, base64) {
  return { path: `shared/img/uploads/${filename}`, content: base64, encoding: 'base64' };
}

function decodeBase64(b64) {
  const clean = b64.replace(/\n/g, '');
  const binary = atob(clean);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export { DEFAULT_REPO };
