<!-- frontmatter
title: "Validatie afronden & pitch aan de opdrachtgever"
cohort: "2026-2027"
leerjaar: 2
module: 2
periode: 1
auteur: "Docententeam CSD"
tags: ["Beroeps", "PROCES", "Usability Testing", "MoSCoW", "ERD", "Pitch", "Go/No-Go", "MySQL", "Mobile-First"]
-->

<!-- .slide: class="dark" data-background-color="#111111" -->
<p class="kicker kicker--lime">Inloop · Minuut 00 – 15</p>

## Check jullie drie Go/No-Go-bewijsstukken in Git

<div class="alert-bar">Deur sluit op minuut 15. Start direct met je team.</div>

<div class="row--lanes">
  <div class="lane">
    <span class="k">Teamcheck · open jullie repo</span>
    <h3>Wat staat er al in Git, en wat mist nog?</h3>
    <ol>
      <li><code>/docs/testrapport.md</code>: minimaal <strong>2 tests</strong> op een telefoon bij mensen <strong>buiten</strong> je groep?</li>
      <li>Eisenlijst: zijn de <code>E</code>-codes <strong>aangescherpt</strong> en met MoSCoW geprioriteerd op basis van de tests?</li>
      <li><code>/docs/technisch-ontwerp.md</code>: staat er een kloppend <strong>ERD</strong> waarin elke Must-have een plek heeft?</li>
      <li>Verdeel direct wie welk onderdeel nu afrondt.</li>
    </ol>
  </div>
  <div class="lane lane--muted" style="flex:.65">
    <span class="k">Klaar om te pitchen?</span>
    <h3>Stoplicht &amp; pitchlijst</h3>
    <div class="lights"><span>Klaar</span><span>Bijna</span><span>Nog niet</span></div>
    <p style="margin-top:10px">Drie keer klaar en 5 pitchslides gereed? Schrijf jullie groepsnaam op het bord. We werken de lijst van boven naar beneden af (FIFO).</p>
    <div class="timer" data-timer="15:00" role="group" aria-label="Timer 15 minuten">
      <div class="t-dial">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="t-track" cx="60" cy="60" r="54"></circle>
          <circle class="t-prog" cx="60" cy="60" r="54"></circle>
        </svg>
        <div class="t-face"><span class="t-time">15:00</span><span class="t-label">Deur dicht</span></div>
      </div>
      <div class="t-btns"><button class="t-btn t-start" type="button">Start</button><button class="t-btn t-reset" type="button">Reset</button></div>
    </div>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">01</span></div>

Note: Inloop, minuut 00–15. Registreer aanwezigheid en loop langs nieuwe of inhaalgroepen uit de vorige les. Start de timer bij het begin van het lesuur; de deur sluit strikt op minuut 15 (15+ minuten te laat is geen toegang). Zet vóór de les op het fysieke whiteboard een lege genummerde pitchlijst klaar (FIFO): teams schrijven er zelf hun groepsnaam onder zodra ze klaar zijn, ook al voor de pauze. Wijs bij het rondlopen op de lijst. Vraag per team: welk van de drie bewijsstukken is het zwakst en wie pakt het op?

---

<p class="kicker">Aftrap · Validatie &amp; Go/No-Go</p>

## De opdrachtgever geeft pas bouwtijd als jullie plan bewezen klopt

<div class="wf" style="margin-top:12px"><span>Route</span><span>1 · Bewijs in Git</span><i>→</i><span>2 · Pitch (5 min + 5 min vragen)</span><i>→</i><span>3 · Besluit</span><i>→</i><span class="on">4 · Parallel bouwen</span></div>
<p class="small" style="margin-top:8px">De GitHub-backlog volgt volgende les, uit het goedgekeurde ontwerp.</p>

<div class="verdicts" style="margin-top:14px">
  <div class="verdict verdict--go"><div class="vh">GO</div><div class="vs"><span class="uk">Wanneer?</span><p>2 echte externe mobiele tests, herleidbaar aangescherpte <code>E</code>-codes, ERD dekt alle Must-haves.</p></div><div class="vs"><span class="uk">Dan</span><p>Vandaag direct bouwen in 2 branches (<code>schema.sql</code> en 375px).</p></div></div>
  <div class="verdict verdict--vg"><div class="vh"><span>VOORWAARDELIJKE GO</span></div><div class="vs"><span class="uk">Wanneer?</span><p>Goede basis, maar een tabel, relatie of eis mist of is te vaag.</p></div><div class="vs"><span class="uk">Dan</span><p>Binnen 15 min herstellen in <code>/docs/</code>, kort tonen, dan bouwen.</p></div></div>
  <div class="verdict verdict--no"><div class="vh">NO-GO</div><div class="vs"><span class="uk">Wanneer?</span><p>Tests met eigen teamleden of afgeraffeld, plan onbekend, of ERD past niet bij de app.</p></div><div class="vs"><span class="uk">Dan</span><p>Geen bouwtijd vandaag. Herstellen en volgende les bovenaan de pitchlijst.</p></div></div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">02</span></div>

Note: Richttijd 2 tot 3 minuten spreektijd. Kernboodschap: een opdrachtgever betaalt geen bouwuren voor een plan dat nog kan omvallen, dus eerst bewijs, dan pitch, dan besluit, dan bouwen. Pas daarna schrijf je tickets; anders herschrijven teams hun backlog als de pitch scope of ERD verandert (Lean, Poppendieck). SBB-koppeling (Software developer, crebo 25998): B1-K1-W1 stemt opdracht af, plant en bewaakt voortgang (scope afbakenen met MoSCoW); B1-K1-W2 maakt een technisch ontwerp (ERD dekt alle Must-haves); B1-K1-W3 realiseert software (schema.sql, seed.sql en 375px CSS-basis op aparte feature branches); B1-K1-W4 en B1-K1-W5 testen software en doen verbetervoorstellen (min. 2 externe mobiele tests gekoppeld aan aangescherpte E-codes); B1-K2-W2 presenteert het opgeleverde werk (5-minutenpitch en verantwoording). Rolverdeling: aan de pitchtafel zit de onderwijsassistent als kritische opdrachtgever, met een beslisrubric. Jij loopt als docent rond en coacht inhoudelijk. Sta je alleen voor de groep: zit zelf aan de pitchtafel voor de pitches en coach tussendoor 1-op-1, houd de pitches strikt op 10 minuten en laat wachtende teams elkaar proefpitchen. Een Voorwaardelijke Go is bedoeld voor één klein punt, niet voor een hele testronde.

---

<p class="kicker">De pitch · 5 minuten presenteren + 5 minuten vragen</p>

## Volg vijf vaste slides en bereid drie vaste klantvragen voor

<div class="row" style="gap:22px;margin-top:14px;align-items:flex-start">
<div class="col" style="flex:1.05">
<p class="uk" style="margin-bottom:6px">Vaste opbouw · 5 slides</p>
<div class="rows compact" style="margin-top:4px">
  <div class="listrow"><span class="n">1</span><div><h3>Case &amp; team</h3><p>Doelgroep en kernprobleem.</p></div></div>
  <div class="listrow"><span class="n">2</span><div><h3>Testronde 1</h3><p>2 externe testers op mobiel: waar liepen ze vast?</p></div></div>
  <div class="listrow"><span class="n">3</span><div><h3>Aangescherpte eisen</h3><p>Welke <code>E</code>-codes en MoSCoW-keuzes veranderden door welke test?</p></div></div>
  <div class="listrow"><span class="n">4</span><div><h3>ERD</h3><p>Tabellen, kolommen, relaties: wijs aan waar elke Must-have landt.</p></div></div>
  <div class="listrow"><span class="n">5</span><div><h3>Eerste bouwstap</h3><p>Taakverdeling database en 375px-basis na een Go.</p></div></div>
</div>
</div>
<div class="col" style="flex:.95">
<p class="uk" style="margin-bottom:6px">Gegarandeerde vragen van de opdrachtgever</p>
<div class="lane" style="margin-top:4px;padding:8px 18px">
  <ol>
    <li><strong>Test:</strong> “Welke concrete aanpassing deden jullie in scherm of flow door jullie twee tests?”</li>
    <li><strong>ERD:</strong> “Wijs in jullie ERD aan waar eis <code>E2</code> wordt opgeslagen en welke tabel of foreign key de koppeling legt.”</li>
    <li><strong>Scope:</strong> “Wat bouwen jullie bewust niet (<code>Won’t</code>) in Sprint 1, zodat jullie MVP op tijd staat?”</li>
  </ol>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">03</span></div>

Note: Hiermee is de klassikale aftrap na ongeveer 5 minuten klaar; daarna gaan teams zelfstandig aan de slag (slide 06). Teams kennen de vragen vooraf, zodat de pitch over inhoud gaat en niet over overvallen worden. Pijl omlaag: twee optionele verdiepingen, handig aan tafel bij teams met vage testconclusies of een ERD waar een Must-have ontbreekt. Reken ongeveer 1 minuut per pitchslide.

--

<p class="kicker">Verdieping · pitch-slide 2 en 3 · voorbeeld Buurtbieb</p>

## Een sterke bewijsslide wijst naar concreet bewijs; een zwakke beweert alleen

<div class="cmp">
  <div class="weak"><span class="uk">Zwak</span><p>“De test ging goed. Gebruikers vonden de app makkelijk.”</p><p>“We hebben de eisen een beetje aangepast.”</p></div>
  <div class="strong"><span class="uk">Sterk</span><p class="fragment"><span class="tag">T3</span>Taak “Reserveer een ladder”: <strong>2 van 2</strong> proefpersonen zochten de knop onderaan en scrolden voorbij.</p><p class="fragment"><span class="tag">E3</span>Aangescherpt: de knop <em>Reserveren</em> staat op 375px altijd in beeld.</p><p class="fragment"><span class="tag">E6</span>Chatfunctie van <strong>Should</strong> naar <strong>Won’t</strong> voor deze sprint: geen test vroeg erom.</p></div>
</div>

<div class="callout"><span class="dot"></span><div><h3>Checkvraag voor je eigen slide</h3><p>Staat er een testtaak, een aantal, een <code>E</code>-code én een keuze? Dan is het bewijs.</p></div></div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">04</span></div>

Note: 1-op-1 hulpmiddel voor teams die vage testconclusies opschrijven. Toon eerst de zwakke versie en vraag: wat zou de opdrachtgever hier vragen? (Welke test? Hoeveel mensen? Welke eis?) Onthul daarna de sterke versie regel voor regel: testtaak met T-code en aantal, aangescherpte eis, bewuste prioriteitskeuze. Buurtbieb is een verzonnen casus, zodat teams het principe overnemen en niet de inhoud.

--

<p class="kicker">Verdieping · pitch-slide 4 · voorbeeld Buurtbieb</p>

## Bij elke Must-have kun je aanwijzen in welke tabel de data landt

<div class="row" style="margin-top:10px;align-items:center">
<div class="col" style="flex:1 1 44%">
<div class="rows" style="margin-top:6px">
  <div class="listrow fragment" data-fragment-index="0"><span class="n">E1</span><div><h3>Account aanmaken</h3><p>Must → tabel <code>users</code></p></div></div>
  <div class="listrow fragment" data-fragment-index="1"><span class="n">E2</span><div><h3>Spullen aanbieden</h3><p>Must → <code>items</code>, met <code>user_id</code> naar de eigenaar</p></div></div>
  <div class="listrow fragment" data-fragment-index="2"><span class="n">E3</span><div><h3>Spullen reserveren</h3><p>Must → <code>reservations</code> koppelt <code>users</code> en <code>items</code></p></div></div>
</div>
</div>
<div class="col" style="flex:1 1 56%">
<svg viewBox="0 0 520 420" width="100%" style="max-height:400px" role="img" aria-label="ERD van Buurtbieb. users (id, name, email) heeft meerdere items (id, user_id, title, photo_url). reservations (id, item_id, user_id, start_date, end_date, status) verwijst met item_id naar items en met user_id naar users." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>ERD Buurtbieb met eis-codes</title>
<path d="M220 70 L300 70" stroke="#111111" stroke-width="3" fill="none"/><text x="226" y="62" font-size="17" fill="#444444">1</text><text x="284" y="62" font-size="17" fill="#444444">n</text>
<path d="M400 185 L400 235" stroke="#111111" stroke-width="3" fill="none"/><text x="408" y="205" font-size="17" fill="#444444">1</text><text x="408" y="228" font-size="17" fill="#444444">n</text>
<path d="M120 185 L120 322 L170 322" stroke="#111111" stroke-width="3" fill="none"/><text x="128" y="205" font-size="17" fill="#444444">1</text><text x="146" y="314" font-size="17" fill="#444444">n</text>
<g><rect x="20" y="10" width="200" height="175" fill="#F0F2F4"/><rect x="20" y="10" width="200" height="42" fill="#8FE507"/><text x="36" y="39" font-size="22" font-weight="700" fill="#111111">users</text><g font-size="20" fill="#444444"><text x="36" y="84">id</text><text x="36" y="112">name</text><text x="36" y="140">email</text></g></g>
<g><rect x="300" y="10" width="200" height="175" fill="#F0F2F4"/><rect x="300" y="10" width="200" height="42" fill="#8FE507"/><text x="316" y="39" font-size="22" font-weight="700" fill="#111111">items</text><g font-size="20" fill="#444444"><text x="316" y="84">id</text><text x="316" y="112" font-weight="700" fill="#111111">user_id</text><text x="316" y="140">title</text><text x="316" y="168">photo_url</text></g></g>
<g><rect x="170" y="235" width="330" height="175" fill="#F0F2F4"/><rect x="170" y="235" width="330" height="42" fill="#8FE507"/><text x="186" y="264" font-size="22" font-weight="700" fill="#111111">reservations</text><g font-size="20" fill="#444444"><text x="186" y="309">id</text><text x="186" y="337" font-weight="700" fill="#111111">item_id · user_id</text><text x="186" y="365">start_date · end_date</text><text x="186" y="393">status</text></g></g>
<g class="fragment" data-fragment-index="0"><rect x="168" y="16" width="44" height="30" fill="#111111"/><text x="190" y="38" text-anchor="middle" font-size="18" font-weight="700" fill="#8FE507">E1</text></g>
<g class="fragment" data-fragment-index="1"><rect x="448" y="16" width="44" height="30" fill="#111111"/><text x="470" y="38" text-anchor="middle" font-size="18" font-weight="700" fill="#8FE507">E2</text></g>
<g class="fragment" data-fragment-index="2"><rect x="448" y="241" width="44" height="30" fill="#111111"/><text x="470" y="263" text-anchor="middle" font-size="18" font-weight="700" fill="#8FE507">E3</text></g>
</svg>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">05</span></div>

Note: Denkstap: eis, welke data moet bewaard worden, welke tabel, welke relatie (foreign key). Onthul per klik een eis met het bijbehorende label in het ERD. De foreign key staat aan de veel-kant: een user heeft meerdere items, dus user_id staat in items en niet andersom. Een veel-op-veel relatie (een gebruiker reserveert meerdere items, een item wordt door meerdere gebruikers gereserveerd) vraagt om een koppeltabel, hier reservations. Kunnen studenten een Must-have niet aanwijzen, dan mist er een tabel of kolom: een typische Voorwaardelijke Go.

---

<p class="kicker">Aan de slag · zelfstandig werken &amp; doorlopende pitches</p>

## Kies het spoor waar jullie team nu zit

<div class="row--lanes">
  <div class="lane lane--light">
    <span class="k">Nog niet klaar voor de pitch</span>
    <h3>Bewijs &amp; slides afronden</h3>
    <ol>
      <li>Maak je 2 externe mobiele tests af (<code>testrapport.md</code>).</li>
      <li>Scherp <code>E</code>-codes en MoSCoW aan op basis van je bevindingen.</li>
      <li>Werk je ERD uit in <code>technisch-ontwerp.md</code>.</li>
      <li>Oefen je pitch met een timer en <strong>zet je groepsnaam op het bord</strong>.</li>
    </ol>
    <div class="timer" data-timer="05:00" role="group" aria-label="Timer 5 minuten">
      <div class="t-dial">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="t-track" cx="60" cy="60" r="54"></circle>
          <circle class="t-prog" cx="60" cy="60" r="54"></circle>
        </svg>
        <div class="t-face"><span class="t-time">05:00</span><span class="t-label">Oefenpitch</span></div>
      </div>
      <div class="t-btns"><button class="t-btn t-start" type="button">Start</button><button class="t-btn t-reset" type="button">Reset</button></div>
    </div>
  </div>
  <div class="lane lane--light">
    <span class="k">Ingeschreven op het bord</span>
    <h3>Pitchen op volgorde (FIFO)</h3>
    <ol>
      <li>Houd het bord in de gaten: de lijst gaat van boven naar beneden.</li>
      <li>Zet 5 pitchslides én je GitHub-repo (<code>/docs/</code>) klaar in twee tabbladen.</li>
      <li>Ieder teamlid spreekt en beantwoordt vragen over ERD en eisen.</li>
      <li><strong>Voorwaardelijke Go?</strong> Herstel het punt binnen 15 min en laat het direct aftekenen.</li>
    </ol>
  </div>
  <div class="lane lane--light">
    <span class="k">Go gehaald</span>
    <h3>Direct parallel bouwen</h3>
    <ol>
      <li>Verwerk klantfeedback direct in <code>/docs/</code> en push naar GitHub.</li>
      <li>Splits het team over twee feature branches (zie <strong>Na een Go</strong>).</li>
      <li>Spoor A: <code>schema.sql</code> + <code>seed.sql</code> in DBngin.</li>
      <li>Spoor B: CSS-variabelen en 375px-basis in <code>style.css</code>.</li>
    </ol>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">06</span></div>

Note: Laat deze slide tijdens de hele werkles op het hoofdscherm staan. Terwijl de onderwijsassistent aan de pitchtafel de FIFO-lijst afwerkt, loop jij langs teams in kolom 1 (ERD-checks) en kolom 3 (SQL- en Git-opstart). Zit je alleen: neem zelf de pitchtafel en coach tussen de pitches door. Let erop dat teams niet passief wachten tot het einde van de les om hun naam op het bord te zetten; teams die klaar zijn mogen al voor de pauze pitchen. Standaardvragen aan tafel: Welke Must-have kun je nog niet aanwijzen in je ERD? Welke test was de reden voor deze aangepaste eis? Pijl omlaag: ERD als code in Mermaid.

--

<p class="kicker">Verdieping · ERD als code in <code>technisch-ontwerp.md</code></p>

## Een Mermaid-ERD in je markdown tekent GitHub automatisch

<div class="row code-2 code-m" style="margin-top:8px;gap:28px;align-items:flex-start">
<div class="col" style="flex:1.1">

```plaintext [1|2-6|7-12|13]
erDiagram
  users {
    int id PK
    string name
    string email
  }
  items {
    int id PK
    int user_id FK
    string title
    string photo_url
  }
  users ||--o{ items : "offers"
```

</div>
<div class="col" style="flex:.9">
<div class="defbox"><span class="k">Zo lees je een relatie</span><p><code>||--o{</code> = precies één aan de linkerkant, nul of meer aan de rechterkant. Eén user heeft dus <strong>nul of meer</strong> items.</p></div>
<ul class="check" style="margin-top:14px">
  <li>Zet de code tussen <code>```mermaid</code> en <code>```</code></li>
  <li><code>PK</code> = primary key, <code>FK</code> = foreign key aan de “veel”-kant</li>
  <li><code>reservations</code>: zelfde patroon, met twee <code>FK</code>’s (<code>item_id</code> en <code>user_id</code>)</li>
</ul>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">07</span></div>

Note: 1-op-1 naslag voor groepen die hun ERD als tekst in Git willen beheren; wijzigingen na de pitch zijn dan zichtbaar in de diff en GitHub rendert het automatisch. Loop met de regel-focus door: diagramtype, tabel users, tabel items met FK, de relatie. Laat teams zelf reservations toevoegen met item_id FK en user_id FK (id PK, start_date, end_date, status) plus de relaties users ||--o{ reservations en items ||--o{ reservations: een goede check of ze het patroon snappen. Notatie: || is precies één, o{ is nul of meer, |{ is één of meer.

--

<p class="kicker">Verdieping · het resultaat van de Mermaid-code</p>

## Dit diagram tekent GitHub automatisch uit de code op de vorige slide

<svg viewBox="0 0 880 240" width="100%" style="max-height:290px;margin-top:14px" role="img" aria-label="Gerenderd ERD: tabel users (id PK, name, email) met een-op-veel relatie offers naar tabel items (id PK, user_id FK, title, photo_url)." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Gerenderd Mermaid-ERD users en items</title>
<g><rect x="20" y="30" width="270" height="142" fill="#F0F2F4" stroke="#111111" stroke-width="2"/><rect x="20" y="30" width="270" height="40" fill="#8FE507" stroke="#111111" stroke-width="2"/><text x="155" y="57" text-anchor="middle" font-size="22" font-weight="700" fill="#111111">users</text>
<g font-size="19" fill="#444444"><text x="34" y="96">int</text><text x="100" y="96" fill="#111111">id</text><text x="276" y="96" text-anchor="end" font-weight="700" fill="#111111">PK</text><text x="34" y="130">string</text><text x="100" y="130" fill="#111111">name</text><text x="34" y="164">string</text><text x="100" y="164" fill="#111111">email</text></g></g>
<g><rect x="560" y="30" width="300" height="176" fill="#F0F2F4" stroke="#111111" stroke-width="2"/><rect x="560" y="30" width="300" height="40" fill="#8FE507" stroke="#111111" stroke-width="2"/><text x="710" y="57" text-anchor="middle" font-size="22" font-weight="700" fill="#111111">items</text>
<g font-size="19" fill="#444444"><text x="574" y="96">int</text><text x="640" y="96" fill="#111111">id</text><text x="846" y="96" text-anchor="end" font-weight="700" fill="#111111">PK</text><text x="574" y="130">int</text><text x="640" y="130" fill="#111111">user_id</text><text x="846" y="130" text-anchor="end" font-weight="700" fill="#111111">FK</text><text x="574" y="164">string</text><text x="640" y="164" fill="#111111">title</text><text x="574" y="198">string</text><text x="640" y="198" fill="#111111">photo_url</text></g></g>
<g class="fragment" stroke="#111111" stroke-width="3" fill="none"><path d="M290 90 L518 90"/><path d="M300 76 L300 104"/><path d="M308 76 L308 104"/><path d="M560 90 L534 72"/><path d="M560 90 L534 108"/><circle cx="522" cy="90" r="7" fill="#FFFFFF"/><text x="425" y="76" text-anchor="middle" font-size="19" font-weight="700" fill="#111111" stroke="none">offers</text></g>
</svg>

<div class="callout"><span class="dot"></span><div><h3>Pas de code aan, en het diagram verandert mee</h3><p>Twee streepjes bij <code>users</code> = precies één. De drie pootjes bij <code>items</code> = nul of meer.</p></div></div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">08</span></div>

Note: Visuele render van de Mermaid-code van de vorige slide; in GitHub verschijnt dit vanzelf in technisch-ontwerp.md. Dit is een nagetekende weergave, geen live render. Onthul de relatie met één klik en laat studenten de code terugvinden: users en items als blokken, de regel users ||--o{ items als lijn met label offers. Vraag: waar zie je dat een user nul of meer items kan hebben? (De drie pootjes bij items.) Waar staat de foreign key? (user_id in items, aan de veel-kant.)

---

<!-- .slide: class="dark" data-background-color="#111111" -->
<p class="kicker kicker--lime">Pauze · 15 minuten</p>

<div class="pause">
  <div>
    <div class="big">15 min<br><span>pauze</span></div>
    <div class="defbox"><span class="k">Bovenaan de FIFO-lijst?</span><p>Sta je bovenaan de FIFO-lijst op het bord? Zet direct na de pauze je 5 slides en GitHub-repo klaar bij de opdrachtgeverstafel.</p></div>
  </div>
  <div class="timer timer--lg" data-timer="15:00" role="group" aria-label="Timer 15 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">15:00</span><span class="t-label">Pauze</span></div>
    </div>
    <div class="t-btns"><button class="t-btn t-start" type="button">Start</button><button class="t-btn t-reset" type="button">Reset</button></div>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">09</span></div>

Note: Zet deze slide op het reguliere pauzemoment van het lesrooster; er staan bewust geen vaste lesminuten op. Kijk voor de pauze op het bord welke teams nog niet zijn ingeschreven en loop daar na de pauze als eerste langs.

---

<p class="kicker">Na een Go · parallel starten met realiseren</p>

## Verdeel jullie team over twee branches zodat iedereen direct bouwt

<div class="row--lanes">
  <div class="lane lane--light">
    <span class="k">Spoor A · Database</span>
    <h3><code>feat/database-setup</code></h3>
    <ol>
      <li><code>git switch -c feat/database-setup</code></li>
      <li><code>database/schema.sql</code>: één <code>CREATE TABLE</code> per ERD-tabel met <code>PRIMARY KEY</code> en <code>FOREIGN KEY</code> (zie pijl omlaag).</li>
      <li><code>database/seed.sql</code>: 3 tot 5 realistische rijen per tabel. Test de import in DBngin.</li>
    </ol>
  </div>
  <div class="lane lane--light">
    <span class="k">Spoor B · Mobile-first basis</span>
    <h3><code>feat/base-ui-375px</code></h3>
    <ol>
      <li><code>git switch -c feat/base-ui-375px</code></li>
      <li>Kleuren, fonts en spacing uit Figma als <code>:root</code> CSS-variabelen in <code>public/assets/css/style.css</code>.</li>
      <li>Bouw het 375px basisstramien: container, typografie, mobiele navigatie. Geen desktop-uitbreidingen.</li>
    </ol>
  </div>
</div>

<div class="checkpoint">
  <div class="cp-k">Voorwaardelijke Go?<b>Eerst herstellen</b></div>
  <p>Eerst nog een Voorwaardelijke Go afronden? Pas binnen 15 minuten het afgesproken punt aan in <code>/docs/</code>, laat het kort zien aan de opdrachtgever en maak daarna pas jullie bouw-branches aan.</p>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">10</span></div>

Note: 1-op-1 instructieslide voor teams met een Go; geen klassikale uitleg. Twee branches zodat een team van 3 tot 4 studenten direct parallel werkt in plaats van achter één laptop mee te kijken (B1-K1-W3). Laat de teams afspreken wie welk spoor pakt en dat beide sporen via een eigen Pull Request op main komen. Snelle teams: volledige MySQL-database met testdata werkend in een eerste Pull Request. Pijl omlaag: SQL-voorbeeld.

--

<p class="kicker">Verdieping · van ERD naar SQL · voorbeeld Buurtbieb</p>

## Elke relatie in je ERD wordt een FOREIGN KEY in schema.sql

<div class="row code-2 code-sql" style="margin-top:8px;gap:22px;align-items:flex-start">
<div class="col" style="flex:1.27">
<p class="uk" style="margin-bottom:6px"><code>database/schema.sql</code></p>
<pre><code class="language-sql" data-trim data-line-numbers="1-5|6-14|9,12-13">
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE
);
CREATE TABLE items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  photo_url VARCHAR(255),
  FOREIGN KEY (user_id)
    REFERENCES users(id)
);
</code></pre>
</div>
<div class="col">
<p class="uk" style="margin-bottom:6px"><code>database/seed.sql</code></p>
<pre><code class="language-sql" data-trim data-line-numbers="1-3|4-6">
INSERT INTO users (name, email)
VALUES ('Sam', 'sam@example.nl'),
  ('Noor', 'noor@example.nl');
INSERT INTO items (user_id, title)
VALUES (1, 'Ladder 3 meter'),
  (2, 'Boormachine');
</code></pre>
<div class="callout"><span class="dot"></span><div><h3>Volgorde telt</h3><p>Eerst de tabel waar naar verwezen wordt (<code>users</code>), dán de tabel met de foreign key (<code>items</code>). Geldt voor <code>CREATE TABLE</code> én <code>INSERT INTO</code>.</p></div></div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">11</span></div>

Note: Veelvoorkomende fouten in MySQL en DBngin: tabellen in de verkeerde volgorde aanmaken of vullen (foreign key-fout), een kolomnaam in de FOREIGN KEY die niet exact overeenkomt met de kolom, of een seed-rij die verwijst naar een user_id die nog niet bestaat. Gebruik geen gereserveerde woorden als kolomnaam: daarom start_date en end_date in reservations. Laat teams na het importeren controleren met SELECT * FROM items. De tabel reservations maken ze zelf, naar hetzelfde patroon: item_id en user_id elk met een FOREIGN KEY, plus start_date, end_date en status.

---

<p class="kicker">Afsluiting · laatste 10 minuten</p>

## Zorg dat jullie voortgang in Git staat voor je het lokaal verlaat

<div class="verdicts" style="grid-template-columns:1fr 1fr">
  <div class="verdict verdict--go"><div class="vh">Vandaag een Go gehaald</div><div class="vs"><span class="uk">Laat zien</span><p>Feedback van de opdrachtgever is verwerkt in <code>/docs/</code> én jullie eerste bouw-branches (<code>feat/database-setup</code> en/of <code>feat/base-ui-375px</code>) zijn gepusht naar GitHub.</p></div></div>
  <div class="verdict verdict--no"><div class="vh">Nog niet gepitcht of No-Go</div><div class="vs"><span class="uk">Laat zien</span><p>Alle drie de bewijsstukken en jullie 5 pitchslides staan volledig in GitHub, en jullie groepsnaam staat genoteerd voor de start van de volgende les.</p></div></div>
</div>

<div class="scenario" style="margin-top:18px"><span class="uk">Ieder teamlid · 1 zin</span><p>Welke vraag van de opdrachtgever was (of wordt) het scherpst, en hoe zie je dat terug in jullie ontwerp in Git?</p></div>

<p class="small" style="margin-top:14px"><strong>Volgende les:</strong> het goedgekeurde ontwerp omzetten naar GitHub Issues en een backlog.</p>

<div class="footer"><span>Beroeps 2 · Validatie &amp; pitch</span><span class="num">12</span></div>

Note: Eindronde langs de tafels. Noteer met een foto of lijstje de groepen die nog op het bord stonden of een No-Go hadden, zodat zij volgende les als eersten pitchen. Laat ieder teamlid de reflectiezin hardop zeggen aan tafel; dat is de transfer naar de volgende pitch en naar de backlog-les, waarin het bevroren ontwerp wordt opgeknipt in issues.
