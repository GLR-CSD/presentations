<!-- frontmatter
title: "Van design naar issues — Les 1: Van ontwerp naar eisen en taartpunten"
cohort: "2026-2027"
leerjaar: 2
module: 2
periode: 1
auteur: "Docententeam CSD"
tags: ["Beroeps", "Agile", "Design Thinking", "Eisen", "User Stories", "Vertical Slicing", "Issues", "Teamwork"]
-->

<!-- .slide: class="slide-hero-scrim scrim-left" data-background-image="assets/01-hook-ontwerp-eisen.png" data-background-size="cover" -->

<div class="bar"></div>
<p class="kicker kicker--lime">Beroeps 2 · Les 1 van 3 · 60 min</p>
<h1 class="title title--xl">Van ontwerp naar eisen</h1>
<p class="lede">Van bevinding naar testbare eis, en van eis naar taartpunt.</p>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">01</span></div>

Note: Welkom bij les 1 van 3. Elke les is 60 minuten en eindigt met een opdracht voor de projectwerktijd die direct volgt; wat studenten leren passen ze meteen toe op hun eigen groepsproject. Laat studenten bij binnenkomst bij hun team zitten met laptop, repo en de Design Thinking-documenten (docs/) open. Les 1 gaat over stap 1 (Oogsten) en stap 2 (Knippen) van de bouwroute. Les 2 gaat over Ready maken, les 3 over Verdelen. Tijdlijn: 00:00–10:00 opening, haak, leerdoelen, casus en route · 10:00–22:00 blok A (van document naar eis) · 22:00–34:00 werkblok 1 (oogsten) · 34:00–50:00 blok B (knippen, check-in en uitwerking) · 50:00–58:00 werkblok 1B (knippen op eigen project) · 58:00–60:00 exit-check en brug naar de projectwerktijd. Alle hoofdslides zijn ingepland: sla niets over. De ene verticale slide (ERD, pijl omlaag bij de casus) is optioneel. Tijd: 00:00–01:00.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Herkenbaar? · Maandagochtend, 10:15</p>
<h2 class="title title--sm" style="max-width:1050px">Eén issue “Maak de website” laat vier developers vastlopen</h2>
<svg viewBox="0 0 1142 352" role="img" aria-labelledby="hk-t hk-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:24px">
  <title id="hk-t">Eén vaag issue, vier developers, drie problemen</title>
  <desc id="hk-d">Het issue Maak de website gaat naar vier developers. De eerste bouwt de database, de tweede wacht op de tabelnamen, de derde en de vierde bouwen allebei de header. Gevolgen: wachten, dubbel werk met een merge-conflict, en niemand weet wanneer de website af is.</desc>
  <g fill="currentColor">
    <rect x="391" y="0" width="360" height="56" style="fill:var(--mark)"/>
    <text x="571" y="37" text-anchor="middle" font-size="28" font-weight="700" style="fill:var(--key)">Issue: “Maak de website”</text>
    <g class="fragment draw-path" data-fragment-index="1" fill="none" stroke="currentColor" stroke-width="3">
      <path pathLength="1" d="M571 56 L143 98"/>
      <path pathLength="1" d="M571 56 L428 98"/>
      <path pathLength="1" d="M571 56 L714 98"/>
      <path pathLength="1" d="M571 56 L999 98"/>
    </g>
    <g fill-opacity="0.1" stroke="currentColor" stroke-width="2">
      <circle cx="143" cy="124" r="26"/>
      <circle cx="428" cy="124" r="26"/>
      <circle cx="714" cy="124" r="26"/>
      <circle cx="999" cy="124" r="26"/>
    </g>
    <g font-size="26" font-weight="700" text-anchor="middle">
      <text x="143" y="133">S</text>
      <text x="428" y="133">N</text>
      <text x="714" y="133">D</text>
      <text x="999" y="133">L</text>
    </g>
    <g fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2">
      <rect x="13" y="160" width="260" height="80"/>
      <rect x="298" y="160" width="260" height="80"/>
      <rect x="584" y="160" width="260" height="80"/>
      <rect x="869" y="160" width="260" height="80"/>
    </g>
    <g font-size="23" text-anchor="middle">
      <text x="143" y="194">Bouwt de</text><text x="143" y="224" font-weight="700">database</text>
      <text x="428" y="194">Wacht op de</text><text x="428" y="224" font-weight="700">tabelnamen</text>
      <text x="714" y="194">Bouwt de</text><text x="714" y="224" font-weight="700">header</text>
      <text x="999" y="194">Bouwt óók de</text><text x="999" y="224" font-weight="700">header</text>
    </g>
    <g class="fragment" data-fragment-index="2">
      <rect x="298" y="160" width="260" height="80" fill="none" stroke="currentColor" stroke-width="5"/>
      <rect x="298" y="254" width="260" height="40" style="fill:var(--mark)"/>
      <text x="428" y="282" text-anchor="middle" font-size="24" font-weight="700" style="fill:var(--key)">1 · Wachten</text>
    </g>
    <g class="fragment" data-fragment-index="3">
      <rect x="584" y="160" width="260" height="80" fill="none" stroke="currentColor" stroke-width="5"/>
      <rect x="869" y="160" width="260" height="80" fill="none" stroke="currentColor" stroke-width="5"/>
      <rect x="584" y="254" width="545" height="40" style="fill:var(--mark)"/>
      <text x="856" y="282" text-anchor="middle" font-size="24" font-weight="700" style="fill:var(--key)">2 · Dubbel werk = merge-conflict</text>
    </g>
    <g class="fragment" data-fragment-index="4">
      <rect x="191" y="308" width="760" height="44" style="fill:var(--mark)"/>
      <text x="571" y="338" text-anchor="middle" font-size="26" font-weight="700" style="fill:var(--key)">3 · Niemand weet wanneer de website “af” is</text>
    </g>
  </g>
</svg>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">02</span></div>

Note: Aandacht trekken met een herkenbaar probleem. Vraag: wie heeft dit zelf meegemaakt in het groepsproject? Laat 2 of 3 studenten reageren (ongeveer 1 minuut). Vier klikken: (1) het ene vage issue gaat naar vier mensen tegelijk, (2) wachten, (3) dubbel werk = merge-conflict, (4) niemand weet wanneer het af is. Sluit af met: hoe komt dat? Het ontwerp is er wél, maar het is niet vertaald naar werk dat je kunt verdelen. Dat repareren we in drie lessen; vandaag het eerste deel. Tijd: 01:00–04:00.

---

<p class="kicker">Leerdoelen · Les 1</p>

## Aan het einde van deze les kun je …

<div class="rows">
  <div class="listrow"><span class="n">A</span><div><h3>bevindingen uit je ontwerp omzetten naar eisen die je kunt testen</h3><p>En erbij zetten waar ze vandaan komen.</p></div></div>
  <div class="listrow"><span class="n">B</span><div><h3>een eis opknippen in kleine issues die los van elkaar werken</h3><p>Elk issue levert iets op dat je kunt laten zien.</p></div></div>
</div>

<p class="small" style="margin-top:22px">Daarna: <strong>C</strong> issues ready maken (les 2) · <strong>D</strong> het werk verdelen zodat niemand wacht (les 3).</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">03</span></div>

Note: Doelen benoemen. Vandaag alleen A en B. C en D komen in de volgende twee lessen; noem ze kort zodat studenten zien dat dit een route is. Aan het eind van de les controleren we met een exit-check of A en B gehaald zijn. Tijd: 04:00–05:30.

---

<!-- .slide: class="slide-split-bleed split-image-left split-40" -->

<div class="split-text">
<p class="kicker">Ons voorbeeld · Buurtbieb</p>
<h2 class="title">Buurtbieb: buren lenen spullen van elkaar</h2>
<div class="rows" style="margin-top:18px;gap:12px">
  <div class="listrow"><span class="n">1</span><div><h3>Account</h3><p>Registreren, inloggen, profiel.</p></div></div>
  <div class="listrow"><span class="n">2</span><div><h3>Spullen aanbieden en zoeken</h3><p>Een boormachine of ladder toevoegen en vinden.</p></div></div>
  <div class="listrow"><span class="n">3</span><div><h3>Reserveren en teruggeven</h3><p>Aanvragen, goedkeuren, terugmelden.</p></div></div>
</div>
<p class="small" style="margin-top:14px">PHP + MySQL · tabellen <code>users</code>, <code>items</code>, <code>reservations</code></p>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">04</span></div>
</div>
<div class="split-media"><img src="../../../../../../shared/img/uploads/1796863777177-Gemini_Generated_Image_4h4fc54h4fc54h4f.jpeg" alt="Een buurman geeft een ladder over een tuinhek aan zijn buurvrouw." width="512" height="720" style="--img-pos:50% 50%"></div>

Note: Rode-draad-voorbeeld voor de theorie. Het is bewust niet jullie eigen project, zodat we vrij kunnen oefenen en jullie het daarna op het eigen project toepassen. Drie epics (grote onderdelen), drie tabellen. Het is een verzonnen casus. Wil je het ERD laten zien (alleen als de klas ernaar vraagt of de database nog vers is)? Ga dan met pijl omlaag naar de optionele verdiepingsslide. Tijd: 05:30–08:00.

--

<p class="kicker">Verdieping · ERD van Buurtbieb</p>

## Drie tabellen, twee koppelingen met users

<svg viewBox="0 0 1142 346" role="img" aria-labelledby="erd-t erd-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:18px">
  <title id="erd-t">ERD van Buurtbieb</title>
  <desc id="erd-d">Drie tabellen: users, items en reservations. Een user heeft meerdere items, een item heeft meerdere reserveringen en een user doet meerdere reserveringen.</desc>
  <g fill="none" stroke="currentColor" stroke-width="3">
    <path d="M305 75 H 837"/>
    <path d="M991 154 V 271 H 725"/>
    <path d="M151 154 V 271 H 417"/>
  </g>
  <g fill="currentColor" font-size="22" font-weight="700">
    <text x="313" y="64">1</text><text x="815" y="64">n</text>
    <text x="1001" y="184">1</text><text x="735" y="260">n</text>
    <text x="161" y="184">1</text><text x="391" y="260">n</text>
  </g>
  <g fill="currentColor">
    <rect x="1" y="0" width="300" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <rect x="1" y="0" width="300" height="44" style="fill:var(--mark)"/>
    <text x="20" y="31" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="26">users</text>
    <g font-size="22"><text x="20" y="82">id</text><text x="20" y="110">naam</text><text x="20" y="138">email</text></g>
    <rect x="841" y="0" width="300" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <rect x="841" y="0" width="300" height="44" style="fill:var(--mark)"/>
    <text x="860" y="31" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="26">items</text>
    <g font-size="22"><text x="860" y="82">id</text><text x="860" y="110">user_id</text><text x="860" y="138">title · photo</text></g>
    <rect x="421" y="196" width="300" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <rect x="421" y="196" width="300" height="44" style="fill:var(--mark)"/>
    <text x="440" y="227" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="26">reservations</text>
    <g font-size="22"><text x="440" y="278">item_id · user_id</text><text x="440" y="306">begin · eind</text><text x="440" y="334">status</text></g>
  </g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">05</span></div>

Note: Optionele verdieping, alleen tonen als iemand vraagt hoe de tabellen samenhangen. Eén user heeft meerdere items, één item meerdere reserveringen en één user doet meerdere reserveringen. Daarna met pijl rechts verder naar de route. Tijd: buiten de planning.

---

<!-- .slide: data-auto-animate -->

<p class="kicker">Waar zitten we · De route in vijf stappen</p>

## Vandaag oefen je stap 1 en 2 van de route <!-- .element: data-id="title" -->

<div class="step-map">
  <div class="step is-active" data-id="r1">1 · Oogsten</div>
  <div class="step is-active" data-id="r2">2 · Knippen</div>
  <div class="step" data-id="r3">3 · Ready maken</div>
  <div class="step" data-id="r4">4 · Verdelen</div>
  <div class="step" data-id="r5">5 · Bouwen</div>
</div>
<svg viewBox="0 0 1142 70" role="img" aria-labelledby="rt-t rt-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:14px">
  <title id="rt-t">Welke les hoort bij welke stap</title>
  <desc id="rt-d">Oogsten en knippen oefen je vandaag in les 1. Ready maken is les 2, verdelen is les 3 en bouwen doe je in de projectwerktijd.</desc>
  <g fill="currentColor">
    <rect x="0" y="0" width="447" height="10" style="fill:var(--mark)"/>
    <text x="0" y="44" style="font-family:var(--font-display);font-weight:800" font-size="26">Vandaag · Les 1</text>
    <rect x="463" y="0" width="216" height="10" fill-opacity="0.35"/>
    <text x="463" y="44" font-size="24" font-weight="700">Les 2</text>
    <rect x="695" y="0" width="216" height="10" fill-opacity="0.35"/>
    <text x="695" y="44" font-size="24" font-weight="700">Les 3</text>
    <path d="M926 5 H 1142" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="8 6"/>
    <text x="926" y="44" font-size="24" font-weight="700">Projectwerktijd</text>
  </g>
</svg>

<p class="lede">Het gevaar zit tussen de stappen: een slechte overgang geeft vage issues, en dan staan developers te wachten.</p>

<div class="footer" data-id="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">06</span></div>

Note: Voorkennis activeren. Vraag: wat weten jullie nog van de bouwworkflow in 5 stappen? Laat een student de stappen noemen. De route kennen ze; we zoomen in op de overgangen. Vandaag: oogsten en knippen (groen). Ready maken is les 2, verdelen is les 3. Bouwen op een feature-branch gebeurt daarna in de projectwerktijd. Bij de volgende slide krimpt deze route naar een balk bovenin: zo zien ze steeds waar ze zijn. Tijd: 08:00–10:00.

---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step is-active" data-id="r1">1 · Oogsten</div>
  <div class="step" data-id="r2">2 · Knippen</div>
  <div class="step" data-id="r3">3 · Ready maken</div>
  <div class="step" data-id="r4">4 · Verdelen</div>
  <div class="step" data-id="r5">5 · Bouwen</div>
</div>

## Elk ontwerpdocument levert een ander soort werk op <!-- .element: data-id="title" -->

<svg viewBox="0 0 1142 346" role="img" aria-labelledby="dc-t dc-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:14px">
  <title id="dc-t">Documenten en de issues die ze opleveren</title>
  <desc id="dc-d">Vier documenten uit je ontwerp en het soort werk dat ze opleveren: 01-empathize en 02-define leveren user stories op, 03-ideate en 04-prototype schermen, 05-test wat eerst moet, en moodboard en ERD stijl en database.</desc>
  <defs><marker id="dc-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
    <g fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2">
      <rect x="1" y="0" width="370" height="76"/>
      <rect x="1" y="90" width="370" height="76"/>
      <rect x="1" y="180" width="370" height="76"/>
      <rect x="1" y="270" width="370" height="76"/>
    </g>
    <g style="font-family:var(--font-mono);font-weight:600" font-size="22">
      <text x="20" y="45">01-empathize · 02-define</text>
      <text x="20" y="135">03-ideate · 04-prototype</text>
      <text x="20" y="225">05-test</text>
      <text x="20" y="315">Moodboard · ERD</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M379 38 H 432" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#dc-pijl)"/>
    <g class="fragment" data-fragment-index="1">
      <rect x="440" y="0" width="702" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="440" y="0" width="10" height="76" style="fill:var(--mark)"/>
      <text x="470" y="32" style="font-family:var(--font-display);font-weight:800" font-size="26">User stories</text>
      <text x="470" y="62" font-size="22">“Als buurtbewoner wil ik zien of een ladder vrij is”</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M379 128 H 432" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#dc-pijl)"/>
    <g class="fragment" data-fragment-index="2">
      <rect x="440" y="90" width="702" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="440" y="90" width="10" height="76" style="fill:var(--mark)"/>
      <text x="470" y="122" style="font-family:var(--font-display);font-weight:800" font-size="26">Schermen</text>
      <text x="470" y="152" font-size="22">Overzicht, detailpagina en formulier: drie issues</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="3" pathLength="1" d="M379 218 H 432" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#dc-pijl)"/>
    <g class="fragment" data-fragment-index="3">
      <rect x="440" y="180" width="702" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="440" y="180" width="10" height="76" style="fill:var(--mark)"/>
      <text x="470" y="212" style="font-family:var(--font-display);font-weight:800" font-size="26">Wat eerst moet</text>
      <text x="470" y="242" font-size="22">Testpersoon vond de ladder niet → zoekbalk bovenaan</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="4" pathLength="1" d="M379 308 H 432" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#dc-pijl)"/>
    <g class="fragment" data-fragment-index="4">
      <rect x="440" y="270" width="702" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="440" y="270" width="10" height="76" style="fill:var(--mark)"/>
      <text x="470" y="302" style="font-family:var(--font-display);font-weight:800" font-size="26">Stijl en database</text>
      <text x="470" y="332" font-size="22">Kleuren als CSS-variabelen · tabel reservations</text>
    </g>
  </g>
</svg>

<div class="footer" data-id="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">07</span></div>

Note: De route is nu een balk bovenin geworden: we zitten in stap 1, oogsten. Elk document levert een ander soort werk op. Handig om niets te vergeten: loop je docs langs en vraag per document: welke issues komen hieruit? Voorbeeld Buurtbieb: uit 01-empathize "buren willen weten of een ladder echt beschikbaar is" komt een story over beschikbaarheid. Uit het ERD komt een issue "Tabel reservations aanmaken". Per klik tekent een pijl zich en verschijnt het soort werk (4 klikken). Tijd: 10:00–12:30.

---

<p class="kicker">Blok A · Van bevinding naar issue</p>

## Elke bevinding wordt een eis die je kunt testen

<svg viewBox="0 0 1142 300" role="img" aria-labelledby="bv-t bv-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:14px">
  <title id="bv-t">Bevinding, eis, issue</title>
  <desc id="bv-d">Een bevinding uit de test, testpersoon 2 kon de ladder niet vinden, wordt een testbare eis, je kunt zoeken op naam, en daarna een issue, zoekbalk op de overzichtspagina. De bron 05-test.md blijft in elke stap staan.</desc>
  <defs><marker id="bv-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
    <g style="font-family:var(--font-mono);font-weight:600" font-size="22">
      <text x="1" y="24">BEVINDING</text>
      <text x="417" y="24">EIS</text>
      <text x="833" y="24">ISSUE</text>
    </g>
    <rect x="1" y="40" width="308" height="200" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <rect x="1" y="40" width="308" height="8"/>
    <g font-size="24" font-weight="700"><text x="22" y="92">Testpersoon 2 kon</text><text x="22" y="122">de ladder niet</text><text x="22" y="152">vinden.</text></g>
    <text x="22" y="222" style="font-family:var(--font-mono);font-weight:600" font-size="22">Bron: 05-test.md</text>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M317 140 H 407" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#bv-pijl)"/>
    <g class="fragment" data-fragment-index="1">
      <text x="362" y="112" text-anchor="middle" font-size="22">testbaar</text>
      <rect x="417" y="40" width="308" height="200" style="fill:var(--mark)"/>
      <g font-size="24" font-weight="700" style="fill:var(--key)"><text x="438" y="92">Je kunt zoeken</text><text x="438" y="122">op naam.</text></g>
      <g font-size="22" style="fill:var(--key)"><text x="438" y="172">Test: typ “ladder”.</text><text x="438" y="200">Dan staat de ladder</text><text x="438" y="228">in de lijst.</text></g>
    </g>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M733 140 H 823" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#bv-pijl)"/>
    <g class="fragment" data-fragment-index="2">
      <text x="778" y="112" text-anchor="middle" font-size="22">één taak</text>
      <rect x="833" y="40" width="308" height="200" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="833" y="40" width="308" height="8"/>
      <g font-size="24" font-weight="700"><text x="854" y="92">#6 Zoekbalk op de</text><text x="854" y="122">overzichtspagina</text></g>
      <text x="854" y="222" style="font-family:var(--font-mono);font-weight:600" font-size="22">Bron: 05-test.md</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="3" pathLength="1" d="M16 252 V 266 H 1126 V 252" fill="none" stroke="currentColor" stroke-width="3"/>
    <text class="fragment" data-fragment-index="3" x="571" y="294" text-anchor="middle" font-size="24" font-weight="700">De bron blijft in elke stap staan</text>
  </g>
</svg>

<div class="defbox" style="margin-top:14px"><span class="k">Testbare eis</span><p>Iemand anders kan zien of het werkt — zonder jou iets te vragen.</p></div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">08</span></div>

Note: Laat het voorbeeld van links naar rechts zien (3 klikken). Een bevinding is wat je hebt gezien of gehoord. Klik 1: de bevinding wordt een eis; een eis zegt wat het systeem moet doen, met een test erbij. Klik 2: de eis wordt een issue, de taak voor een developer. Klik 3: de beugel onderaan laat zien dat de bron blijft meelopen. Wijs op de defbox: dit is de definitie die ze zo meteen nodig hebben. Tijd: 12:30–14:30.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Check-in · 2,5 minuten · Klik om te controleren</p>

## Welke twee eisen zijn testbaar?

<div class="cards">
  <div class="glr-card">
    <span class="k">Eis 1 <span class="fragment" data-fragment-index="2">· ✗ niet meetbaar</span></span>
    <p>“De zoekfunctie is snel.”</p>
  </div>
  <div class="glr-card glr-card--accent fragment custom" data-fragment-index="0">
    <span class="k">Eis 2</span>
    <p>“Zoeken op ‘ladder’ laat binnen 1 seconde de ladder zien.”</p>
  </div>
  <div class="glr-card">
    <span class="k">Eis 3 <span class="fragment" data-fragment-index="2">· ✗ niet meetbaar</span></span>
    <p>“De website ziet er mooi uit.”</p>
  </div>
  <div class="glr-card glr-card--accent fragment custom" data-fragment-index="1">
    <span class="k">Eis 4</span>
    <p>“Knoppen zijn minstens 44 × 44 pixels groot.”</p>
  </div>
</div>

<p class="body fragment" data-fragment-index="3" style="margin-top:22px"><strong>Vuistregel:</strong> een getal of duidelijke handeling maakt een eis testbaar.</p>

<p class="lede fragment strike-replace" data-fragment-index="4" style="margin-top:14px"><span class="was">“De website ziet er mooi uit.”</span><span class="now">“De hoofdtekst is minstens 24 px en zwart op wit.”</span></p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">09</span></div>

Note: Denk-deel: 30 seconden alleen, 30 seconden met de buurman, dan klassikaal. Klik 1: eis 2 krijgt een groen kader en het label "goed". Klik 2: eis 4. Klik 3: bij eis 1 en 3 verschijnt de reden "niet meetbaar", zodat de betekenis nooit alleen aan kleur hangt. Klik 4: de vuistregel. Klik 5: eis 3 wordt doorgestreept en hersteld tot een eis met een meetbare grens: zo zien ze hoe je een vage eis repareert. De titel is bewust een vraag, zodat het antwoord niet vooraf verklapt wordt. "Snel" en "mooi" kun je niet meten; dus is niemand het eens over wanneer het af is. Tijd: 14:30–17:00.

---

<p class="kicker">Blok A · Waar komt het vandaan?</p>

## Een bron bij elk issue laat zien waarom je het bouwt

<div class="row" style="margin-top:6px;align-items:center">
<div class="col" style="flex:1 1 34%">
<div class="glr-card" style="margin-top:20px">
<span class="k">Zonder bron</span>
<p style="font-size:22px">“Maak een zoekbalk.”</p>
<p style="margin-top:10px">Waarom? Voor wie? Mag het weg als de tijd op is?</p>
</div>
<p class="body" style="margin-top:22px">Met een bron kun je <strong>uitleggen waarom</strong> je iets bouwt. En je weet wat je mag schrappen als de tijd opraakt.</p>
</div>
<div class="col" style="flex:1 1 66%">
<div class="evidence-stage fragment" data-fragment-index="1">
<svg viewBox="0 0 640 300" role="img" aria-labelledby="bn-t bn-d" style="width:100%;height:auto;display:block">
  <title id="bn-t">Issue met bron</title>
  <desc id="bn-d">Een issue op GitHub met titel Zoekbalk op de overzichtspagina, een user story en een gemarkeerde regel Bron die verwijst naar 05-test.md.</desc>
  <g fill="currentColor">
    <rect x="2" y="2" width="636" height="296" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.3" stroke-width="2"/>
    <text x="26" y="46" font-size="27" font-weight="700">Zoekbalk op de overzichtspagina</text>
    <text x="612" y="46" text-anchor="end" font-size="27" fill-opacity="0.6">#6</text>
    <rect x="26" y="64" width="74" height="32" rx="16"/>
    <text x="63" y="86" text-anchor="middle" font-size="19" font-weight="700" style="fill:var(--sheet)">Open</text>
    <path d="M2 112 H 638" stroke="currentColor" stroke-opacity="0.3" stroke-width="2"/>
    <text x="26" y="146" font-size="22"><tspan font-weight="700">Als</tspan> buurtbewoner <tspan font-weight="700">wil ik</tspan> zoeken op naam,</text>
    <text x="26" y="176" font-size="22"><tspan font-weight="700">zodat</tspan> ik snel een ladder vind.</text>
    <rect x="14" y="196" width="612" height="86" style="fill:var(--mark)"/>
    <text x="30" y="228" font-size="22" font-weight="700" style="fill:var(--key)">Bron: 05-test.md</text>
    <text x="30" y="260" font-size="22" style="fill:var(--key)">Testpersoon 2 kon de ladder niet vinden.</text>
  </g>
</svg>
<span class="callout-tag fragment callout-pop" data-fragment-index="2" style="--x:45%;--y:68%;font-size:19px">Dit is de reden</span>
<span class="callout-tag fragment callout-pop" data-fragment-index="3" style="--x:18%;--y:21.5%;font-size:19px">Onderbouwd: blijft</span>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">10</span></div>

Note: Bronvermelding kost tien seconden per issue en levert veel op. Bij de beoordeling laat je zien dat je bouwt wat uit het onderzoek volgt. Als de scope krimpt, zie je direct welke issues door onderzoek onderbouwd zijn en welke "leuk-om-te-hebben". Het formaat: een regel "Bron:" bovenaan de beschrijving. Acceptatiecriteria en afhankelijkheden komen in les 2 aan bod; vandaag gaat het alleen om de bron. Klik 1: het issue verschijnt. Klik 2: label bij de bron. Klik 3: label bij de status: dit issue is onderbouwd en blijft, ook als de tijd opraakt. Tijd: 17:00–19:30.

---

<p class="kicker">Blok A · Zo ziet je oogsttabel eruit</p>

## Je oogsttabel koppelt elke eis aan een bron en een epic

```markdown [1-2|3|4|5|6]
| Bron         | Eis (testbaar)                                  | Epic       |
|--------------|-------------------------------------------------|------------|
| 01-empathize | Buurtbewoner ziet of een ladder vrij is         | Spullen    |
| 02-define    | Registreren kan met e-mail en wachtwoord        | Account    |
| 05-test      | Zoeken op “ladder” toont de ladder binnen 1 s   | Spullen    |
| ERD          | Tabel reservations bewaart begin- en einddatum  | Reserveren |
```
<!-- .element: class="code-lg" -->

<p class="lede" style="margin-top:22px">Epic = een groot onderdeel van je project. Daar komen straks meerdere issues onder.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">11</span></div>

Note: Dit is het eindproduct van werkblok 1, en tegelijk het formaat dat studenten zo meteen in hun kladbestand gebruiken (later komt het in docs/06-eisen.md in de repo), precies in deze Markdown-vorm. Loop met de pijltjes of klikken door de regels: eerst de kop, dan per rij. Laat zien dat elke regel drie dingen heeft: waar het vandaan komt, wat er moet gebeuren (testbaar), en bij welk groot onderdeel het hoort. Na deze slide gaan teams zelf aan de slag. Tijd: 19:30–22:00.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Werkblok 1 · Oogsten · 12 minuten</p>
<h2 class="title title--sm">Werkblok 1: verdeel de bronnen en oogst testbare eisen</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li><strong>Verdeel</strong> in je team de <strong>zeven bronnen</strong> (01 t/m 05, moodboard, ERD) zonder overlap.</li>
  <li>Loop <strong>individueel</strong> jouw eigen bron(nen) langs in een <strong>kladbestand</strong>.</li>
  <li>Schrijf individueel minstens <strong>drie testbare eisen</strong> op met <strong>Bron · Eis · Epic</strong>.</li>
</ul>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="12:00" role="group" aria-label="Werk-timer 12 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">12:00</span><span class="t-label">Oogsten</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">12</span></div>

Note: Start de timer en de werkfase. Teams verdelen eerst de zeven bronnen zonder overlap (1 à 2 minuten), daarna oogst iedereen individueel minstens drie testbare eisen uit de eigen bron(nen) in een kladbestand. Zo ontstaat geen dubbel werk of merge-conflict: docs/06-eisen.md maken ze pas in de projectwerktijd aan. Het formaat stond op de vorige slide; teams kunnen dat terugbladeren (pijl links). Loop rond en stel steeds dezelfde twee vragen: waar komt deze eis vandaan? En: hoe test je dit? Let op eisen als "mooi" of "snel". Rond 28:00 (na ongeveer zes minuten) kort checken of elk team de bronnen heeft verdeeld en iedereen een kladbestand heeft. Tijd: 22:00–34:00.

---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step" data-id="r1">1 · Oogsten</div>
  <div class="step is-active" data-id="r2">2 · Knippen</div>
  <div class="step" data-id="r3">3 · Ready maken</div>
  <div class="step" data-id="r4">4 · Verdelen</div>
  <div class="step" data-id="r5">5 · Bouwen</div>
</div>

## Per laag werkt er pas aan het eind iets <!-- .element: data-id="title" -->

<div style="display:flex;flex-direction:column;gap:16px;margin-top:14px">
  <div style="display:flex;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s1" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · A</div>
    <div data-id="b-s2" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · B</div>
    <div data-id="b-s3" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · C</div>
  </div>
  <div style="display:flex;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-p1" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · A</div>
    <div data-id="b-p2" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · B</div>
    <div data-id="b-p3" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · C</div>
  </div>
  <div style="display:flex;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-t1" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · A</div>
    <div data-id="b-t2" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · B</div>
    <div data-id="b-t3" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · C</div>
  </div>
</div>

<svg viewBox="0 0 1142 80" role="img" aria-labelledby="la-t la-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:14px">
  <title id="la-t">Bouwvolgorde per laag</title>
  <desc id="la-d">Drie lagen met elk drie onderdelen A, B en C. Je bouwt eerst de tabel-laag, dan de PHP-laag, dan de scherm-laag. Pas bij de derde stap werkt er iets.</desc>
  <g fill="currentColor">
    <rect x="0" y="0" width="368" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <text x="18" y="32" font-size="24" font-weight="700">1 · Tabel-laag</text>
    <text x="18" y="62" font-size="22">nog niets te zien</text>
    <rect x="387" y="0" width="368" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <text x="405" y="32" font-size="24" font-weight="700">2 · PHP-laag</text>
    <text x="405" y="62" font-size="22">nog niets te zien</text>
    <rect x="774" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="792" y="32" font-size="24" font-weight="700" style="fill:var(--key)">3 · Scherm-laag</text>
    <text x="792" y="62" font-size="22" style="fill:var(--key)">nu pas werkt iets</text>
  </g>
</svg>

<div class="footer" data-id="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">13</span></div>

Note: Eerst de abstracte uitleg, zonder voorbeeld. Stap 2 van de route is knippen. Teken eventueel op het bord een taart: horizontaal snijden geeft lagen (alleen bodem, alleen room). De negen blokjes zijn drie onderdelen (A, B, C) in drie lagen: scherm, PHP en tabel. Per laag bouwen betekent: eerst alle tabellen, dan alle PHP, dan alle schermen. Pas in de laatste stap werkt er iets. Iedereen wacht op de laag eronder. Klik niet: de volgende slide laat dezelfde blokjes schuiven. Tijd: 34:00–34:45.
---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step" data-id="r1">1 · Oogsten</div>
  <div class="step is-active" data-id="r2">2 · Knippen</div>
  <div class="step" data-id="r3">3 · Ready maken</div>
  <div class="step" data-id="r4">4 · Verdelen</div>
  <div class="step" data-id="r5">5 · Bouwen</div>
</div>

## Per taartpunt werkt er na elke punt iets <!-- .element: data-id="title" -->

<div style="display:flex;gap:16px;margin-top:14px">
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s1" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · A</div>
    <div data-id="b-p1" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · A</div>
    <div data-id="b-t1" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · A</div>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s2" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · B</div>
    <div data-id="b-p2" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · B</div>
    <div data-id="b-t2" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · B</div>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s3" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · C</div>
    <div data-id="b-p3" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · C</div>
    <div data-id="b-t3" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · C</div>
  </div>
</div>

<svg viewBox="0 0 1142 80" role="img" aria-labelledby="pa-t pa-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:14px">
  <title id="pa-t">Bouwvolgorde per taartpunt</title>
  <desc id="pa-d">Onderdeel A, B en C zijn elk een taartpunt met scherm, PHP en tabel. Na elke punt werkt er iets dat je kunt laten zien.</desc>
  <g fill="currentColor">
    <rect x="0" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="18" y="32" font-size="24" font-weight="700" style="fill:var(--key)">1 · A</text>
    <text x="18" y="62" font-size="22" style="fill:var(--key)">✓ werkt, te laten zien</text>
    <rect x="387" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="405" y="32" font-size="24" font-weight="700" style="fill:var(--key)">2 · B</text>
    <text x="405" y="62" font-size="22" style="fill:var(--key)">✓ werkt, te laten zien</text>
    <rect x="774" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="792" y="32" font-size="24" font-weight="700" style="fill:var(--key)">3 · C</text>
    <text x="792" y="62" font-size="22" style="fill:var(--key)">✓ werkt, te laten zien</text>
  </g>
</svg>

<div class="footer" data-id="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">14</span></div>

Note: Dezelfde negen blokjes schuiven naar een andere groepering: verticaal snijden geeft punten waar je alles van proeft. Een taartpunt raakt scherm, PHP en tabel, maar alleen het stukje dat nodig is. Na elke punt werkt er iets dat je kunt laten zien, ook als de tijd op is. Terug en weer vooruit (pijl links, pijl rechts) toont de verschuiving opnieuw. Straks doen we dit nog eens met Buurtbieb erin. Tijd: 34:45–35:30.
---

<!-- .slide: data-auto-animate data-auto-animate-restart -->

<div class="context-strip">
  <div class="step" data-id="r1">1 · Oogsten</div>
  <div class="step is-active" data-id="r2">2 · Knippen</div>
  <div class="step" data-id="r3">3 · Ready maken</div>
  <div class="step" data-id="r4">4 · Verdelen</div>
  <div class="step" data-id="r5">5 · Bouwen</div>
</div>

## Buurtbieb per laag: pas laat werkt er iets <!-- .element: data-id="title" -->

<div style="display:flex;flex-direction:column;gap:16px;margin-top:14px">
  <div style="display:flex;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s1" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · Toevoegen</div>
    <div data-id="b-s2" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · Bekijken</div>
    <div data-id="b-s3" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · Reserveren</div>
  </div>
  <div style="display:flex;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-p1" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · Toevoegen</div>
    <div data-id="b-p2" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · Bekijken</div>
    <div data-id="b-p3" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · Reserveren</div>
  </div>
  <div style="display:flex;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-t1" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · Toevoegen</div>
    <div data-id="b-t2" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · Bekijken</div>
    <div data-id="b-t3" style="flex:1;padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · Reserveren</div>
  </div>
</div>

<svg viewBox="0 0 1142 80" role="img" aria-labelledby="ln-t ln-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:14px">
  <title id="ln-t">Bouwvolgorde per laag</title>
  <desc id="ln-d">Bij Buurtbieb eerst alle tabellen, dan alle PHP, dan alle schermen. Pas bij de derde stap werkt er iets dat je kunt laten zien.</desc>
  <g fill="currentColor">
    <rect x="0" y="0" width="368" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <text x="18" y="32" font-size="24" font-weight="700">1 · Alle tabellen</text>
    <text x="18" y="62" font-size="22">nog niets te zien</text>
    <rect x="387" y="0" width="368" height="76" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <text x="405" y="32" font-size="24" font-weight="700">2 · Alle PHP-logica</text>
    <text x="405" y="62" font-size="22">nog niets te zien</text>
    <rect x="774" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="792" y="32" font-size="24" font-weight="700" style="fill:var(--key)">3 · Alle schermen</text>
    <text x="792" y="62" font-size="22" style="fill:var(--key)">nu pas werkt iets</text>
  </g>
</svg>

<div class="footer" data-id="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">15</span></div>

Note: Nu dezelfde uitleg met Buurtbieb erin. De negen blokjes zijn drie functies (toevoegen, bekijken, reserveren) in drie lagen. Per laag bouwen betekent: eerst alle tabellen (users, items, reservations), dan alle PHP, dan alle schermen. Pas in de laatste stap kun je iets laten zien. Vraag: wat heb je na de PHP-laag als de tijd op is? Klik niet: de volgende slide laat dezelfde blokjes schuiven. Tijd: 35:30–36:15.
---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step" data-id="r1">1 · Oogsten</div>
  <div class="step is-active" data-id="r2">2 · Knippen</div>
  <div class="step" data-id="r3">3 · Ready maken</div>
  <div class="step" data-id="r4">4 · Verdelen</div>
  <div class="step" data-id="r5">5 · Bouwen</div>
</div>

## Buurtbieb per taartpunt: elke punt werkt <!-- .element: data-id="title" -->

<div style="display:flex;gap:16px;margin-top:14px">
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s1" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · Toevoegen</div>
    <div data-id="b-p1" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · Toevoegen</div>
    <div data-id="b-t1" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · Toevoegen</div>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s2" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · Bekijken</div>
    <div data-id="b-p2" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · Bekijken</div>
    <div data-id="b-t2" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · Bekijken</div>
  </div>
  <div style="flex:1;display:flex;flex-direction:column;gap:10px;padding:10px;border:4px solid var(--mark)">
    <div data-id="b-s3" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--sheet);color:var(--key);border:2px solid var(--key)">scherm · Reserveren</div>
    <div data-id="b-p3" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--stock);color:var(--key);border:2px solid var(--key)">PHP · Reserveren</div>
    <div data-id="b-t3" style="padding:12px 16px;font-family:var(--font-mono);font-weight:600;font-size:22px;line-height:1.1;background:var(--film);color:#fff;border:2px solid var(--key)">tabel · Reserveren</div>
  </div>
</div>

<svg viewBox="0 0 1142 80" role="img" aria-labelledby="pt-t pt-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:14px">
  <title id="pt-t">Bouwvolgorde per taartpunt</title>
  <desc id="pt-d">Toevoegen, bekijken en reserveren zijn elk een taartpunt met scherm, PHP en tabel. Na elke punt werkt er iets dat je kunt laten zien.</desc>
  <g fill="currentColor">
    <rect x="0" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="18" y="32" font-size="24" font-weight="700" style="fill:var(--key)">1 · Toevoegen</text>
    <text x="18" y="62" font-size="22" style="fill:var(--key)">✓ werkt, te laten zien</text>
    <rect x="387" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="405" y="32" font-size="24" font-weight="700" style="fill:var(--key)">2 · Bekijken</text>
    <text x="405" y="62" font-size="22" style="fill:var(--key)">✓ werkt, te laten zien</text>
    <rect x="774" y="0" width="368" height="76" style="fill:var(--mark)"/>
    <text x="792" y="32" font-size="24" font-weight="700" style="fill:var(--key)">3 · Reserveren</text>
    <text x="792" y="62" font-size="22" style="fill:var(--key)">✓ werkt, te laten zien</text>
  </g>
</svg>

<div class="footer" data-id="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">16</span></div>

Note: Zelfde blokjes, nu per taartpunt: toevoegen, bekijken en reserveren zijn elk een stukje scherm + PHP + tabel. Na elke punt werkt er iets dat je kunt laten zien, ook als de tijd op is. Nuance: één verticaal issue bouwt één persoon, dus front-end en back-end hoeven niet over twee mensen verdeeld te worden. Dat komt terug in les 3. Terug en weer vooruit (pijl links, pijl rechts) toont de verschuiving opnieuw. Tijd: 36:15–37:00.

---

<p class="kicker">Blok B · Vier manieren om te knippen</p>

## Een te grote eis knip je op vier manieren

<svg viewBox="0 0 1142 334" role="img" aria-labelledby="vm-t vm-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:22px">
  <title id="vm-t">Vier manieren om een eis te knippen</title>
  <desc id="vm-d">Per scherm: lijst, detail, formulier. Per actie: toevoegen is iets anders dan verwijderen. Eerst als alles goed gaat: datum bezet komt later. Per variant: zoeken op naam of categorie.</desc>
  <g class="spotlight-stage" fill="currentColor">
    <g class="fragment spotlight" data-fragment-index="1" style="outline:none">
      <rect x="0" y="0" width="565" height="158" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="3" y="3" width="559" height="152"/>
      <text x="28" y="68" style="font-family:var(--font-display);font-weight:800" font-size="32">1 · Per scherm</text>
      <text x="28" y="116" font-size="24">Lijst, detail, formulier</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="2" style="outline:none">
      <rect x="577" y="0" width="565" height="158" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="580" y="3" width="559" height="152"/>
      <text x="605" y="68" style="font-family:var(--font-display);font-weight:800" font-size="32">2 · Per actie</text>
      <text x="605" y="116" font-size="24">Toevoegen is niet verwijderen</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="3" style="outline:none">
      <rect x="0" y="176" width="565" height="158" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="3" y="179" width="559" height="152"/>
      <text x="28" y="244" style="font-family:var(--font-display);font-weight:800" font-size="32">3 · Eerst als alles goed gaat</text>
      <text x="28" y="292" font-size="24">“Datum bezet” komt later</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="4" style="outline:none">
      <rect x="577" y="176" width="565" height="158" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="580" y="179" width="559" height="152"/>
      <text x="605" y="244" style="font-family:var(--font-display);font-weight:800" font-size="32">4 · Per variant</text>
      <text x="605" y="292" font-size="24">Zoeken op naam of categorie</text>
    </g>
  </g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">17</span></div>

Note: Vier gereedschappen. Je hoeft ze niet allemaal te gebruiken. Per klik licht één kwadrant op en dimmen de andere (4 klikken). Geef bij elke manier het Buurtbieb-voorbeeld. 1 Per scherm: lijst, detailpagina en formulier zijn drie issues (spullen-lijst, spullen-detail, spullen-formulier). 2 Per actie: toevoegen, bekijken, wijzigen en verwijderen zijn aparte issues; een spul toevoegen is iets anders dan verwijderen. 3 Eerst als alles goed gaat: fouten en uitzonderingen komen later; reserveren als de datum vrij is, en "datum bezet" is een eigen issue. 4 Per variant: elke manier van doen is een issue; zoeken op naam en zoeken op categorie. Laat studenten nu al nadenken welke manier bij hun eigen project past; dat hebben ze zo nodig in werkblok 1B. Tijd: 37:00–40:00.

---

<p class="kicker">Blok B · De toets</p>

## Een goed issue is onafhankelijk, klein en testbaar

<div class="cards">
  <div class="glr-card">
    <span class="k">Onafhankelijk</span>
    <h3>Je wacht op niemand</h3>
    <p class="fragment strike-replace" data-fragment-index="1" style="font-size:21px;margin-top:10px"><span class="was">✗ “Reserveren” zonder detailpagina.</span><span class="now">✓ “Spullen-overzicht” met dummy-data.</span></p>
  </div>
  <div class="glr-card">
    <span class="k">Klein</span>
    <h3>Maximaal één dag</h3>
    <p class="fragment strike-replace" data-fragment-index="2" style="font-size:21px;margin-top:10px"><span class="was">✗ “Het hele accountsysteem.”</span><span class="now">✓ “Registreren met e-mail en wachtwoord.”</span></p>
  </div>
  <div class="glr-card glr-card--accent">
    <span class="k">Testbaar</span>
    <h3>Je kunt “af” aanwijzen</h3>
    <p class="fragment strike-replace" data-fragment-index="3" style="font-size:21px;margin-top:10px"><span class="was">✗ “Maak het mooi.”</span><span class="now">✓ “Knoppen zijn minstens 44 × 44 px.”</span></p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">18</span></div>

Note: Een lichte versie van INVEST, het bekende Agile-acroniem. Houd het bij deze drie. Als een issue één van de drie niet haalt, is het nog niet goed geknipt. Per klik (3 klikken) wordt het slechte voorbeeld doorgestreept en verschijnt de verbeterde versie. Onafhankelijk: je kunt beginnen zonder dat een ander eerst klaar is. Klein: past het niet in een dag, knip dan nog een keer. Testbaar: iemand anders ziet of het werkt. Vooral "testbaar" wordt vaak vergeten. De ✗ en ✓ zijn bewust tekens naast de kleur, zodat de betekenis ook zonder kleur te lezen is. Tijd: 40:00–42:30.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Check-in · Denk – deel · 4 minuten</p>
<h2 class="title title--sm">Knip “spullen lenen” in minstens vier taartpunten</h2>
<div class="row" style="align-items:center;margin-top:6px">
<div class="col" style="flex:1 1 58%">
<p class="lede">“Als buurtbewoner wil ik spullen kunnen lenen.” Schrijf alleen of met z’n tweeën minstens <strong>vier</strong> verticale issues op. Controleer elk issue: onafhankelijk, klein, testbaar?</p>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="04:00" role="group" aria-label="Werk-timer 4 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">04:00</span><span class="t-label">Knippen</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">19</span></div>

Note: Start de timer (4 minuten werken). Loop rond en let op studenten die in lagen knippen ("database maken"). Gebruik daarna ongeveer 1 minuut: vraag 2 of 3 tweetallen hun lijst voor te lezen. Het antwoord staat op de volgende slide. Tijd: 42:30–47:30.

---

<p class="kicker">Check-in · Uitwerking</p>

## Vijf taartpunten maken “spullen lenen” bouwbaar

<svg viewBox="0 0 1142 290" role="img" aria-labelledby="uw-t uw-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:18px">
  <title id="uw-t">Vijf verticale issues voor “spullen lenen”</title>
  <desc id="uw-d">Vijf issues voor lenen: spullen-overzicht, spullen-detail, reservering aanvragen, aanvraag goedkeuren en, later, datum al bezet. Elk issue bevat een scherm, PHP en een tabel.</desc>
  <g fill="currentColor">
    <g class="fragment" data-fragment-index="1">
      <rect x="0" y="0" width="205" height="230" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <text x="16" y="42" style="font-family:var(--font-display);font-weight:800" font-size="30">1</text>
      <text x="16" y="82" font-size="24" font-weight="700">Spullen-</text><text x="16" y="110" font-size="24" font-weight="700">overzicht</text>
      <text x="16" y="146" font-size="22">alle spullen</text>
      <rect x="16" y="168" width="173" height="16" fill="var(--sheet)" stroke="currentColor" stroke-width="2"/>
      <rect x="16" y="188" width="173" height="16" fill-opacity="0.25"/>
      <rect x="16" y="208" width="173" height="16"/>
    </g>
    <g class="fragment" data-fragment-index="2">
      <rect x="234" y="0" width="205" height="230" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <text x="250" y="42" style="font-family:var(--font-display);font-weight:800" font-size="30">2</text>
      <text x="250" y="82" font-size="24" font-weight="700">Spullen-</text><text x="250" y="110" font-size="24" font-weight="700">detail</text>
      <text x="250" y="146" font-size="22">foto + eigenaar</text>
      <rect x="250" y="168" width="173" height="16" fill="var(--sheet)" stroke="currentColor" stroke-width="2"/>
      <rect x="250" y="188" width="173" height="16" fill-opacity="0.25"/>
      <rect x="250" y="208" width="173" height="16"/>
    </g>
    <g class="fragment" data-fragment-index="3">
      <rect x="468" y="0" width="205" height="230" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <text x="484" y="42" style="font-family:var(--font-display);font-weight:800" font-size="30">3</text>
      <text x="484" y="82" font-size="24" font-weight="700">Reservering</text><text x="484" y="110" font-size="24" font-weight="700">aanvragen</text>
      <text x="484" y="146" font-size="22">knop + datums</text>
      <rect x="484" y="168" width="173" height="16" fill="var(--sheet)" stroke="currentColor" stroke-width="2"/>
      <rect x="484" y="188" width="173" height="16" fill-opacity="0.25"/>
      <rect x="484" y="208" width="173" height="16"/>
    </g>
    <g class="fragment" data-fragment-index="4">
      <rect x="702" y="0" width="205" height="230" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <text x="718" y="42" style="font-family:var(--font-display);font-weight:800" font-size="30">4</text>
      <text x="718" y="82" font-size="24" font-weight="700">Aanvraag</text><text x="718" y="110" font-size="24" font-weight="700">goedkeuren</text>
      <text x="718" y="146" font-size="22">eigenaar keurt</text>
      <rect x="718" y="168" width="173" height="16" fill="var(--sheet)" stroke="currentColor" stroke-width="2"/>
      <rect x="718" y="188" width="173" height="16" fill-opacity="0.25"/>
      <rect x="718" y="208" width="173" height="16"/>
    </g>
    <g class="fragment" data-fragment-index="5">
      <rect x="937" y="0" width="205" height="230" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
      <text x="953" y="42" style="font-family:var(--font-display);font-weight:800" font-size="30">5</text>
      <text x="953" y="82" font-size="24" font-weight="700">Datum al</text><text x="953" y="110" font-size="24" font-weight="700">bezet</text>
      <text x="953" y="146" font-size="22">foutmelding</text>
      <text x="953" y="200" style="font-family:var(--font-mono);font-weight:600" font-size="22">○ later</text>
    </g>
    <text x="0" y="272" font-size="22">Elk punt = scherm + PHP + tabel. Er zijn meer goede knips.</text>
  </g>
</svg>

<p class="lede fragment strike-replace" data-fragment-index="6" style="margin-top:14px"><span class="was">Veelgemaakte fout: “Reserveringstabel maken” als losse stap.</span><span class="now">De tabel zit ín punt 3.</span></p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">20</span></div>

Note: Dit is één mogelijke knip, geen enige juiste. Vergelijk met wat studenten bedachten (5 klikken, één taartpunt per klik; de drie balkjes zijn scherm, PHP en tabel, net als de blokjes op de vorige slides). Let op dat "Datum al bezet" bewust apart staat: het is een uitzondering, dus later. Klik 6: de veelgemaakte fout wordt doorgestreept. "Reserveringstabel maken" als losse stap is een laag; de tabel hoort in taartpunt 3. Houd het tempo hoog: na deze slide gaan teams meteen zelf knippen. Tijd: 47:30–50:00.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Werkblok 1B · Knippen · 8 minuten</p>
<h2 class="title title--sm">Werkblok 1B: knip één grote eis in drie à vier taartpunten</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li>Kies met je team <strong>één grote eis of epic</strong> uit jullie zojuist geoogste eisen.</li>
  <li>Knip die samen op in <strong>3 tot 4 verticale taartpunten</strong>: scherm, PHP en tabel in één punt.</li>
  <li>Toets elk punt: <strong>onafhankelijk, klein, testbaar</strong>?</li>
</ul>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="08:00" role="group" aria-label="Werk-timer 8 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">08:00</span><span class="t-label">Knippen</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">21</span></div>

Note: Nu op het eigen project. Teams kiezen samen één epic uit de zojuist geoogste eisen (uit de kladbestanden) en knippen die grof in 3 tot 4 taartpunten, als lijstje in een kladbestand. Het hoeft nog geen volledig issue te zijn; uitschrijven doen ze in les 2. Loop rond en let op lagen ("database maken", "alle schermen stylen"). Teams die snel klaar zijn, doen een tweede epic. Tijd: 50:00–58:00.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Exit-check · Vingers 1 – 2 – 3 · 1 minuut</p>

## Exit-check: welk issue is een taartpunt?

<div class="cards">
  <div class="glr-card">
    <span class="k">Issue A <span class="fragment" data-fragment-index="1">· ✗ laag</span></span>
    <p style="font-size:21px">“Tabel items aanmaken.”</p>
    <p class="fragment" data-fragment-index="1" style="font-size:20px;margin-top:10px">Alleen de database: nog geen scherm om te laten zien.</p>
  </div>
  <div class="glr-card glr-card--accent fragment custom" data-fragment-index="0">
    <span class="k">Issue B</span>
    <p style="font-size:21px">“Spullen-detail met foto en eigenaar.”</p>
    <p class="fragment" data-fragment-index="0" style="font-size:20px;margin-top:10px">Scherm + PHP + tabel in één punt: je kunt het laten zien.</p>
  </div>
  <div class="glr-card">
    <span class="k">Issue C <span class="fragment" data-fragment-index="1">· ✗ laag</span></span>
    <p style="font-size:21px">“Alle formulieren stylen.”</p>
    <p class="fragment" data-fragment-index="1" style="font-size:20px;margin-top:10px">Alleen opmaak: dwars door alle features heen.</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">22</span></div>

Note: Vingers 1-2-3 tegelijk: A, B of C. Tel de vingers en vraag een student met een afwijkend antwoord het te beargumenteren. Klik 1: B krijgt een groen kader, het label "goed" en de uitleg. Klik 2: bij A en C verschijnt "laag" met de reden. Dit is de formatieve check op leerdoel B. Zie je veel fouten, benadruk dan in de projectwerktijd nogmaals "scherm + PHP + tabel in één punt". Tijd: 58:00–59:00.

---

<!-- .slide: class="slide-hero-scrim scrim-bottom" data-background-image="../../../../../../shared/img/uploads/1796864086845-Gemini_Generated_Image_c5wvvbc5wvvbc5wv.jpeg" data-background-size="cover" -->

<p class="kicker kicker--lime">Brug naar de projectwerktijd</p>
<h2 class="title title--sm">Een eis is testbaar en heeft een bron, een taartpunt heeft scherm, PHP en tabel</h2>
<ul class="check">
  <li><strong>Setup op main:</strong> één teamlid zet <code>docs/06-eisen.md</code> klaar met vaste kopjes per bron en epic.</li>
  <li><strong>Oogsten (branch + PR):</strong> vul jouw toegewezen bronnen in en laat een teamgenoot je PR toetsen op testbaarheid.</li>
  <li><strong>Knippen (branch + PR):</strong> verdeel de epics, knip jouw epic op in taartpunten en merge na peer review.</li>
</ul>
<p class="lede">Volgende les: jullie taartpunten ready maken in GitHub.</p>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">23</span></div>

Note: Sluit af en koppel terug aan de leerdoelen A en B: de kop is de samenvatting van de les. De opdracht voor de aansluitende projectwerktijd is concreet: een GitHub Flow-groepsopdracht zonder merge-conflicts. Eén teamlid zet op main docs/06-eisen.md klaar met vaste kopjes per bron en epic. Daarna oogst iedereen zijn eigen bronnen op een branch met PR, die een teamgenoot toetst op testbaarheid. Tot slot verdelen teams de epics en knippen ze die op in taartpunten, weer via branch en PR met peer review. Dit is ook de voorbereiding op les 2, waar we de taartpunten omzetten naar issues die ready zijn. Studenten die niets mergen, hebben in les 2 niets om mee te werken. Tijd: 59:00–60:00.
