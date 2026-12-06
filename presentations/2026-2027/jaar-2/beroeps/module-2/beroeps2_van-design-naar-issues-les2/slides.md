<!-- frontmatter
title: "Van design naar issues — Les 2: Issues ready maken in GitHub"
cohort: "2026-2027"
leerjaar: 2
module: 2
periode: 1
auteur: "Docententeam CSD"
tags: ["Beroeps", "Agile", "GitHub", "Issues", "User Stories", "Definition of Ready", "Acceptatiecriteria", "Issue-template"]
-->

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:150px"></div>
<p class="kicker kicker--lime">Beroeps 2 · Les 2 van 3 · 60 min</p>
<h1 class="title title--xl" style="color:#fff">Van taartpunt naar issue waar iedereen direct mee verder kan</h1>
<p class="lede" style="color:#EDEDED;font-size:30px">Tussen ontwerp en bouwen zit een kwaliteitspoort. Vandaag maak je jullie taartpunten zo duidelijk dat niemand vragen hoeft te stellen.</p>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">01</span></div>

Note: Welkom bij les 2 van 3. Teams starten met hun docs/06-eisen.md uit les 1 en hun GitHub-repo geopend, en met de taartpunten die ze vorige les hebben geknipt. Les 2 gaat over stap 3 van de route: Ready maken. Tijdlijn: 00:00–06:00 opening, terugblik, leerdoel en route · 06:00–25:00 blok C (poort, checklist, template, voor/na, check-in) · 25:00–47:00 werkblok 2A (template en issues schrijven) · 47:00–55:00 werkblok 2B (peer-keuring) · 55:00–58:00 exit-check · 58:00–60:00 brug naar de projectwerktijd. Alle slides zijn ingepland, ook de verticale. Tijd: 00:00–01:00.

---

<p class="kicker">Herkenbaar? · Een issue met alleen een titel</p>

## Alleen een titel laat de bouwer met drie vragen zitten

<svg viewBox="0 0 1142 340" width="100%" style="max-height:340px;margin-top:14px" role="img" aria-label="Links een GitHub-issue 'Zoekbalk op de overzichtspagina' zonder beschrijving. Rechts drie vragen van een teamgenoot: zoeken op titel, categorie of allebei, waar staat het ontwerp van dit scherm, en wanneer vindt het team dit af." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Issue met alleen een titel roept drie vragen op</title>
<rect x="2" y="2" width="556" height="300" rx="10" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/>
<text x="24" y="48" font-size="26" font-weight="700" fill="#111111">Zoekbalk op de overzichtspagina</text><text x="536" y="48" text-anchor="end" font-size="26" fill="#4B5563">#6</text>
<rect x="24" y="66" width="74" height="30" rx="15" fill="#1A7F37"/><text x="61" y="87" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">Open</text>
<path d="M2 116 L558 116" stroke="#D0D7DE" stroke-width="2"/>
<text x="24" y="170" font-size="21" font-style="italic" fill="#4B5563">No description provided.</text>
<g class="fragment"><rect x="600" y="2" width="542" height="90" rx="0" fill="#F4F4F6"/><rect x="600" y="2" width="10" height="90" rx="0" fill="#8FE507"/><text x="634" y="40" font-size="22" font-weight="700" fill="#111111">1 · Zoeken op titel,</text><text x="634" y="68" font-size="22" font-weight="700" fill="#111111">categorie of allebei?</text></g>
<g class="fragment"><rect x="600" y="112" width="542" height="90" rx="0" fill="#F4F4F6"/><rect x="600" y="112" width="10" height="90" rx="0" fill="#8FE507"/><text x="634" y="150" font-size="22" font-weight="700" fill="#111111">2 · Waar staat het ontwerp</text><text x="634" y="178" font-size="22" font-weight="700" fill="#111111">van dit scherm?</text></g>
<g class="fragment"><rect x="600" y="222" width="542" height="90" rx="0" fill="#F4F4F6"/><rect x="600" y="222" width="10" height="90" rx="0" fill="#8FE507"/><text x="634" y="260" font-size="22" font-weight="700" fill="#111111">3 · Wanneer vindt het team</text><text x="634" y="288" font-size="22" font-weight="700" fill="#111111">dit af?</text></g>
</svg>

<p class="lede">Elke vraag kost de bouwer tijd, en jij moet erbij zijn om te antwoorden.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">02</span></div>

Note: Terugblik en probleemhaak. Activeer eerst les 1: vraag wat ze vorige les in hun oogsttabel en taartpunten hebben gezet en laat 1 of 2 studenten één taartpunt noemen. Toon dan dit issue: de titel is een prima taartpunt, maar de bouwer heeft nog niets om mee te werken. Onthul de drie vragen één voor één (3 klikken). Conclusie: een taartpunt is nog geen issue waar iemand mee verder kan. Vandaag repareren we dat. Tijd: 01:00–03:30.

---

<p class="kicker">Leerdoelen · Les 2</p>

## Aan het einde van deze les kun je …

<div class="rows">
  <div class="listrow"><span class="n">C</span><div><h3>controleren of een issue <span class="highlight">ready</span> is om te bouwen</h3><p>Met de Definition of Ready en een vast team-template.</p></div></div>
</div>

<p class="small" style="margin-top:22px"><strong>A + B:</strong> gedaan in les 1 · <strong>D:</strong> verdelen in les 3.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">03</span></div>

Note: Eén leerdoel vandaag: C. Aan het eind van de les controleren we met een exit-check aan het scherm of jullie issues echt ready zijn. A en B zijn vorige les gedaan, D volgt volgende les. Tijd: 03:30–04:30.

---

<p class="kicker">Waar zitten we · De route in vijf stappen</p>

## Vandaag maak je jullie taartpunten ready

<svg viewBox="0 0 1142 250" width="100%" style="max-height:250px;margin-top:20px" role="img" aria-label="Route in vijf stappen: oogsten en knippen deed je in les 1, ready maken doe je vandaag in les 2, verdelen is les 3 en bouwen doe je in de projectwerktijd." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Route: oogsten, knippen, ready maken, verdelen, bouwen</title>
<g><rect x="0" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="18" y="82" font-size="30" font-weight="700" fill="#4B5563">✓ 1</text><text x="18" y="114" font-size="26" font-weight="700" fill="#111111">Oogsten</text><text x="18" y="143" font-size="19" fill="#4B5563">Eisen uit je docs</text></g>
<g><rect x="235" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="253" y="82" font-size="30" font-weight="700" fill="#4B5563">✓ 2</text><text x="253" y="114" font-size="26" font-weight="700" fill="#111111">Knippen</text><text x="253" y="143" font-size="19" fill="#4B5563">Kleine issues</text></g>
<g><rect x="470" y="30" width="202" height="130" rx="0" fill="#8FE507"/><text x="488" y="82" font-size="30" font-weight="700" fill="#111111">3</text><text x="488" y="114" font-size="26" font-weight="700" fill="#111111">Ready maken</text><text x="488" y="143" font-size="19" fill="#243A06">Klaar om te bouwen</text></g>
<g><rect x="705" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="723" y="82" font-size="30" font-weight="700" fill="#4B5563">4</text><text x="723" y="114" font-size="26" font-weight="700" fill="#111111">Verdelen</text><text x="723" y="143" font-size="19" fill="#4B5563">Iedereen eigen werk</text></g>
<g><rect x="940" y="30" width="202" height="130" rx="0" fill="#FFFFFF" stroke="#6B7280" stroke-width="2" stroke-dasharray="8 6"/><text x="958" y="82" font-size="30" font-weight="700" fill="#4B5563">5</text><text x="958" y="114" font-size="26" font-weight="700" fill="#4B5563">Bouwen</text><text x="958" y="143" font-size="19" fill="#4B5563">Branch, code, PR</text></g>
<g stroke="#111111" stroke-width="3" fill="none"><path d="M208 95 L229 95 L222 88 M229 95 L222 102"/><path d="M443 95 L464 95 L457 88 M464 95 L457 102"/><path d="M678 95 L699 95 L692 88 M699 95 L692 102"/><path d="M913 95 L934 95 L927 88 M934 95 L927 102"/></g>
<path d="M0 195 L437 195" stroke="#6B7280" stroke-width="5"/><text x="0" y="232" font-size="22" font-weight="700" fill="#4B5563">Les 1 · gedaan</text>
<path d="M470 195 L672 195" stroke="#416900" stroke-width="5"/><text x="470" y="232" font-size="22" font-weight="700" fill="#416900">Vandaag · Les 2</text>
<path d="M705 195 L907 195" stroke="#6B7280" stroke-width="5"/><text x="705" y="232" font-size="22" font-weight="700" fill="#4B5563">Les 3</text>
<path d="M940 195 L1142 195" stroke="#6B7280" stroke-width="5" stroke-dasharray="8 6"/><text x="940" y="232" font-size="22" font-weight="700" fill="#4B5563">Projectwerktijd</text>
</svg>

<p class="lede">Het gevaar zit tussen de stappen: een taartpunt zonder uitwerking geeft vragen en wachten.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">04</span></div>

Note: Route kort herhalen: stap 1 en 2 zijn gedaan, vandaag stap 3. Vraag een student wat een taartpunt ook alweer was en waarom we in taartpunten knippen. Verdelen komt volgende les; bouwen op een feature-branch gebeurt daarna in de projectwerktijd. Tijd: 04:30–06:00.

---

<p class="kicker">Blok C · Definition of Ready</p>

## Alleen een issue dat ready is, gaat naar “Ready”

<p class="lede" style="margin-top:8px">Ready = iemand kan het oppakken <strong>zonder een vraag te stellen</strong>.</p>

<svg viewBox="0 0 1142 320" width="100%" style="max-height:320px;margin-top:10px" role="img" aria-label="Een bord met kolommen Backlog, Ready, In progress, Review en Done. Tussen Backlog en Ready staat een poort: de Definition of Ready. Vage issues blijven in de backlog, goede issues gaan door." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>De Definition of Ready als poort op het bord</title>
<g font-size="19" font-weight="700" fill="#111111" letter-spacing="1"><text x="0" y="22">BACKLOG</text><text x="330" y="22">READY</text><text x="560" y="22">IN PROGRESS</text><text x="790" y="22">REVIEW</text><text x="970" y="22">DONE</text></g>
<g fill="#F4F4F6"><rect x="0" y="34" width="250" height="250" rx="0"/><rect x="320" y="34" width="220" height="250" rx="0"/><rect x="550" y="34" width="220" height="250" rx="0"/><rect x="780" y="34" width="170" height="250" rx="0"/><rect x="960" y="34" width="182" height="250" rx="0"/></g>
<g fill="#FFFFFF" stroke="#B42318" stroke-width="2" stroke-dasharray="6 5"><rect x="12" y="46" width="226" height="56" rx="0"/><rect x="12" y="112" width="226" height="56" rx="0"/><rect x="12" y="178" width="226" height="56" rx="0"/></g>
<g font-size="19" fill="#111111"><text x="26" y="80">Reserveren maken</text><text x="26" y="146">Alles mooi maken</text><text x="26" y="212">Database + login</text></g>
<g font-size="17" font-weight="700" fill="#B42318"><text x="26" y="98">geen story</text><text x="26" y="164">niet testbaar</text><text x="26" y="230">te groot</text></g>
<g fill="#8FE507"><rect x="332" y="46" width="196" height="56" rx="0"/><rect x="332" y="112" width="196" height="56" rx="0"/></g>
<g font-size="19" font-weight="700" fill="#111111"><text x="346" y="80">#4 Registreren</text><text x="346" y="146">#6 Spullen-overzicht</text></g>
<rect x="562" y="46" width="196" height="56" rx="0" fill="#FFFFFF" stroke="#416900" stroke-width="2"/><text x="576" y="72" font-size="19" font-weight="700" fill="#111111">#5 Spullen toevoegen</text><text x="576" y="94" font-size="16" fill="#4B5563">Sam</text>
<rect x="262" y="34" width="46" height="250" rx="0" fill="#111111"/><text transform="translate(292 160) rotate(-90)" text-anchor="middle" font-size="22" font-weight="700" fill="#8FE507" letter-spacing="2">READY?</text>
<path d="M240 264 L256 264 M250 258 L258 264 L250 270" stroke="#416900" stroke-width="3" fill="none"/>
<text x="285" y="312" text-anchor="middle" font-size="19" font-weight="700" fill="#416900">Definition of Ready</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">05</span></div>

Note: De Definition of Ready is de poort tussen "Backlog" en "Ready". Alleen issues die erdoor komen mogen opgepakt worden. De testvraag: kan een teamgenoot dit oppakken terwijl jij niet in de buurt bent? Zo nee, dan ontbreekt er iets. Wijs de drie afgekeurde issues links aan en laat de studenten raden waarom ze niet door de poort komen (geen story, niet testbaar, te groot). Dit voorkomt dat mensen halverwege bij je aankloppen met "wat bedoel je eigenlijk?" Tijd: 06:00–08:30.

---

<p class="kicker">Blok C · De checklist</p>

## Een issue is ready als deze vijf onderdelen erin staan

<ul class="check">
  <li class="fragment"><strong>Titel en user story:</strong> “Als … wil ik … zodat …”.</li>
  <li class="fragment"><strong>Bron en ontwerp:</strong> uit welk document komt het, en waar staat het scherm, moodboard of ERD?</li>
  <li class="fragment"><strong>Acceptatiecriteria:</strong> wanneer is het af? Concreet en testbaar.</li>
  <li class="fragment"><strong>Afhankelijkheid en grootte:</strong> “Geblokkeerd door #…” als iets eerst moet, plus <strong>S, M of L</strong>.</li>
  <li class="fragment"><strong>Label:</strong> <code>feature</code>. Later komt daar <code>fundament</code> bij.</li>
</ul>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">06</span></div>

Note: Dit is de lijst waarmee je elk issue toetst. Onthul de vijf punten één voor één (5 klikken). Grootte: S = een paar uur, M = een halve tot hele dag, L = nog te groot, knip nog een keer. "Geblokkeerd door" is optioneel: alleen invullen als je een afhankelijkheid kent; in les 3 gaan we daar systematisch mee verder. Het label fundament leggen we pas volgende les uit; noem het alleen kort als vooruitblik. Tijd: 08:30–11:00.

---

<p class="kicker">Blok C · Eén template voor het hele team</p>

## Een template legt de vijf onderdelen vast

<div class="code-sm">

```markdown [1-5|6-8|10-11|13-14]
---
name: Feature
about: Een issue dat klaar is om te bouwen
labels: feature
---
**Als** [gebruiker] **wil ik** [functie], **zodat** [waarde].
**Bron:** [document + regel of testpersoon]
**Ontwerp:** [link of bestandsnaam]

## Acceptatiecriteria
- [ ] Gegeven …, als …, dan …

## Afhankelijkheden
Geblokkeerd door: #… (optioneel) · Grootte: S / M / L
```

</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">07</span></div>

Note: Loop met de pijltjes door de vier delen: eerst de kop (GitHub leest dit; tussen de twee streepjes-regels), dan de story met bron en ontwerp, dan de acceptatiecriteria, tot slot afhankelijkheden en grootte. Eén template betekent dat iedereen issues op dezelfde manier schrijft. Dit is wat ze in werkblok 2A in hun repo zetten. De volgende twee slides (pijl omlaag) horen bij dit onderdeel: wat betekent "Gegeven, als, dan" en waar zet je het bestand? Tijd: 11:00–13:30.

---

<p class="kicker">Blok C · Acceptatiecriteria</p>

## Gegeven – Als – Dan maakt criteria afvinkbaar

<div class="cards">
  <div class="glr-card fragment">
    <span class="k">Gegeven</span>
    <h3>Hoe begint het?</h3>
    <p>Ik ben op de overzichtspagina.</p>
  </div>
  <div class="glr-card fragment">
    <span class="k">Als</span>
    <h3>Wat doe je?</h3>
    <p>Ik typ “ladder” in de zoekbalk.</p>
  </div>
  <div class="glr-card glr-card--accent fragment">
    <span class="k">Dan</span>
    <h3>Wat moet er gebeuren?</h3>
    <p>Dan zie ik alleen de ladder in de lijst.</p>
  </div>
</div>

<p class="lede">Zo kan een teamgenoot controleren of het issue echt af is.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">08</span></div>

Note: Veel studenten schrijven criteria als "het werkt". Met Gegeven-Als-Dan dwing je jezelf een concrete situatie, een handeling en een resultaat te benoemen. Onthul de drie kaarten één voor één. Laat een student een eigen voorbeeld bedenken bij Buurtbieb: bijvoorbeeld inloggen met een fout wachtwoord (Gegeven: ik ben op de inlogpagina. Als: ik vul een fout wachtwoord in. Dan: zie ik een foutmelding). Tijd: 13:30–15:30.

---

<p class="kicker">Blok C · Waar zet je het?</p>

## Het template staat in .github/ISSUE_TEMPLATE/ op main

<div class="row" style="margin-top:8px;align-items:center">
<div class="col" style="flex:1 1 42%">
<div class="terminal-window">
<div class="terminal-window__bar"><span class="dot"></span><span class="dot"></span><span class="dot dot--lime"></span><span class="title">jullie-repo/</span></div>
<pre><code class="language-plaintext">jullie-repo/
├── docs/
└── .github/
    └── ISSUE_TEMPLATE/
        └── feature.md</code></pre>
</div>
<p class="small" style="margin-top:16px">Commit en push naar <code>main</code>. Daarna kies je op GitHub: Issues → New issue.</p>
</div>
<div class="col" style="flex:1 1 58%">
<figure class="img-auto img-center" style="--img-w:100%">
<img src="assets/new-issue-page-with-multiple-templates.png" alt="Het GitHub-scherm New issue met drie keuzes: Bug Report, Feature Request en Report a security vulnerability, elk met een groene knop.">
<figcaption class="small" style="margin-top:8px">Zo ziet de keuze eruit met meerdere templates. Beeld: GitHub Docs, CC BY 4.0.</figcaption>
</figure>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">09</span></div>

Note: Het bestand moet precies in .github/ISSUE_TEMPLATE/ staan en op de standaardbranch (main). Het voorbeeldbeeld toont de keuzepagina van een repo met meerdere templates; bij jullie staat daar "Feature". Bron van het beeld: GitHub Docs, https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository, licentie CC BY 4.0. Tijd: 15:30–17:30.

---

<p class="kicker">Blok C · Voor en na</p>

## Een ready issue beantwoordt elke vraag vóór je begint

<div class="grid2">
  <div class="glr-card">
    <span class="k">Vaag</span>
    <h3>Reserveren maken</h3>
    <p>Geen story, geen bron, geen criteria. Hoe groot is dit? Wie begint waar?</p>
  </div>
  <div class="glr-card glr-card--accent fragment">
    <span class="k">Ready · #7</span>
    <h3>Reservering aanvragen voor een item</h3>
    <p><strong>Als</strong> buurtbewoner <strong>wil ik</strong> een item reserveren voor een periode, <strong>zodat</strong> ik weet dat het beschikbaar is.</p>
    <p style="margin-top:8px"><strong>Bron:</strong> 02-define.md · <strong>Criteria:</strong> begin- en einddatum kiezen; aanvraag staat in <code>reservations</code> met status “open”.</p>
    <p style="margin-top:8px"><strong>Geblokkeerd door:</strong> #5, #6 · <strong>Grootte:</strong> M</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">10</span></div>

Note: Laat eerst de linkerkant zien en vraag wat er mist. Onthul dan de rechterkant (1 klik). Wijs de onderdelen aan: story, bron, criteria die je letterlijk kunt aanvinken, geblokkeerd door #5 (spullen toevoegen) en #6 (spullen-overzicht) omdat je pas kunt reserveren als er spullen zijn om te bekijken, en een grootte. Met dit issue kan iemand beginnen zonder vragen. Tijd: 17:30–20:00.

---

<p class="kicker">Check-in · Is dit ready? · 3 minuten</p>

## Welk issue is ready, en wat mist er?

<div class="cards">
  <div class="glr-card">
    <span class="k">Issue A</span>
    <p style="font-size:21px">“Inlogpagina mooi maken volgens het moodboard.”</p>
  </div>
  <div class="glr-card">
    <span class="k">Issue B</span>
    <p style="font-size:21px">“Als gebruiker wil ik inloggen met e-mail en wachtwoord. Criteria: foute combinatie geeft een melding · na inloggen sta je op het overzicht. Bron: 02-define. Grootte: S. Geblokkeerd door #4 (Registreren).”</p>
  </div>
  <div class="glr-card">
    <span class="k">Issue C</span>
    <p style="font-size:21px">“Database en login en profiel bouwen.”</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">11</span></div>

Note: Denk-deel-herstem: stel de vraag, geef 1 minuut stilte, 1 minuut overleg met de buurman, 1 minuut klassikaal. De titel is bewust een vraag, zodat het antwoord niet vooraf verklapt wordt. Het antwoord staat op de volgende slide (pijl omlaag). Tijd: 20:00–23:00.

---

<p class="kicker">Check-in · Antwoord</p>

## Alleen B is ready; A is niet testbaar, C te groot

<ul class="check">
  <li class="fragment"><strong>A</strong> mist een story en criteria die je kunt testen. “Mooi” kun je niet controleren. Schrijf op welke kleuren, lettertypes en afmetingen.</li>
  <li class="fragment"><strong>C</strong> is drie issues in één, dus te groot. Database, login en profiel zijn aparte taken.</li>
  <li class="fragment"><strong>B</strong> heeft story, criteria, bron, grootte en een afhankelijkheid.</li>
</ul>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">12</span></div>

Note: Koppel terug: C is "horizontaal en te groot", A is niet testbaar. B mag naar de Ready-kolom. Onthul de drie punten één voor één. Daarna volgt werkblok 2A. Tijd: 23:00–25:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 2A · Issues schrijven · 22 minuten</p>
<h2 class="title title--sm" style="color:#fff">Zet het template op main en schrijf twee ready issues per persoon</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li style="color:#EDEDED"><strong style="color:#fff">Eén teamlid</strong> commit <code>.github/ISSUE_TEMPLATE/feature.md</code> naar <code>main</code>; de rest ververst GitHub.</li>
  <li style="color:#EDEDED">Kies je eigen taartpunten uit <code>docs/06-eisen.md</code>.</li>
  <li style="color:#EDEDED">Schrijf minstens <strong style="color:#fff">twee verticale issues</strong> volledig uit in GitHub met het template.</li>
</ul>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="22:00" role="group" aria-label="Werk-timer 22 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">22:00</span><span class="t-label">Issues</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">13</span></div>

Note: Dit is het hart van de les. Start de timer. In de eerste minuten zet één teamlid per team het template op main; de anderen beginnen alvast met kiezen en uitschrijven in een tekstbestand en plakken het daarna in het template. Streef niet naar alle issues, maar naar twee goede per persoon. Loop rond en gebruik de drie testvragen: onafhankelijk, klein, testbaar. Pak studenten die in lagen knippen. Let op dat bij elk issue een Bron staat. Tijd: 25:00–47:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 2B · Peer-keuring · 8 minuten</p>
<h2 class="title title--sm" style="color:#fff">Wissel van laptop en keur de issues van je buur</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li style="color:#EDEDED">Schuif <strong style="color:#fff">één plek door</strong> in je team.</li>
  <li style="color:#EDEDED">Toets elk issue aan de <strong style="color:#fff">vijf onderdelen</strong> van de Definition of Ready.</li>
  <li style="color:#EDEDED">Vraag: <strong style="color:#fff">“Kan ik dit nu bouwen zonder één vraag te stellen?”</strong></li>
  <li style="color:#EDEDED">Mist er iets? Zet direct een <strong style="color:#fff">comment</strong> onder het issue.</li>
</ul>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="08:00" role="group" aria-label="Werk-timer 8 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">08:00</span><span class="t-label">Keuren</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">14</span></div>

Note: Laptopwissel: iedereen keurt de issues van de buurman of buurvrouw. Let op: het gaat om toetsen en comments plaatsen, niet om zelf herschrijven. Het commentaar verwerkt de eigenaar later in de projectwerktijd. Voor teams van twee: wissel met elkaar. Loop rond en kijk of de comments concreet zijn ("criteria ontbreken") en niet vaag ("onduidelijk"). Tijd: 47:00–55:00.

---

<p class="kicker">Exit-check · Aan het scherm · 3 minuten</p>

## Haalt jullie scherpste issue de poort naar Ready?

<div class="cards">
  <div class="glr-card">
    <span class="k">Vinkje 1</span>
    <h3>Template staat op main</h3>
    <p style="font-size:21px"><code>.github/ISSUE_TEMPLATE/feature.md</code> is gecommit en zichtbaar op GitHub.</p>
  </div>
  <div class="glr-card">
    <span class="k">Vinkje 2</span>
    <h3>Twee issues per persoon</h3>
    <p style="font-size:21px">Elk teamlid heeft minstens twee uitgeschreven issues in GitHub.</p>
  </div>
  <div class="glr-card">
    <span class="k">Vinkje 3</span>
    <h3>Bron en criteria</h3>
    <p style="font-size:21px">Elk issue heeft een <strong>Bron:</strong> en minstens twee Gegeven – Als – Dan-criteria.</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">15</span></div>

Note: Loop langs de tafels en neem steekproefsgewijs één issue per team op het scherm. Toets hardop: kan ik dit bouwen zonder een vraag te stellen? Dit is de formatieve check op leerdoel C. Teams die een vinkje missen, maken dat in de projectwerktijd af. Tijd: 55:00–58:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Brug naar de projectwerktijd</p>
<h2 class="title title--sm" style="color:#fff">In de projectwerktijd vul je de backlog aan voor twee weken</h2>

<ul class="check">
  <li style="color:#EDEDED">Verwerk de <strong style="color:#fff">peer-comments</strong> op je eigen issues.</li>
  <li style="color:#EDEDED">Schrijf extra taartpunten uit tot <strong style="color:#fff">twee à drie gekeurde Ready-issues</strong> per persoon.</li>
  <li style="color:#EDEDED">Zet een issue pas op <strong style="color:#fff">Ready</strong> als een teamgenoot het zonder vragen kan bouwen.</li>
</ul>

<p class="lede" style="color:#EDEDED;margin-top:20px">Volgende les: fundament, golven en eerlijk verdelen zonder wachten.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 2/3</span><span class="num">16</span></div>

Note: Sluit af en koppel terug aan leerdoel C. De opdracht voor de aansluitende projectwerktijd: peer-comments verwerken, de backlog aanvullen tot ongeveer twee à drie Ready-issues per persoon (genoeg voor de komende twee weken), en alleen Ready zetten na een keuring door een teamgenoot. Volgende les gebruiken we deze issues om het werk te verdelen. Tijd: 58:00–60:00.
