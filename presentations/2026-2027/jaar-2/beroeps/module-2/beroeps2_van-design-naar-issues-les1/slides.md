<!-- frontmatter
title: "Van design naar issues — Les 1: Van ontwerp naar eisen en taartpunten"
cohort: "2026-2027"
leerjaar: 2
module: 2
periode: 1
auteur: "Docententeam CSD"
tags: ["Beroeps", "Agile", "Design Thinking", "Eisen", "User Stories", "Vertical Slicing", "Issues", "Teamwork"]
-->

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:150px"></div>
<p class="kicker kicker--lime">Beroeps 2 · Les 1 van 3 · 60 min</p>
<h1 class="title title--xl" style="color:#fff">Van ontwerp naar eisen die je in taartpunten knipt</h1>
<p class="lede" style="color:#EDEDED;font-size:30px">Je Design Thinking-documenten worden testbare eisen. Daarna knip je ze in stukjes waar iedereen los aan kan bouwen.</p>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">01</span></div>

Note: Welkom bij les 1 van 3. Elke les is 60 minuten en eindigt met een opdracht voor de projectwerktijd die direct volgt; wat studenten leren passen ze meteen toe op hun eigen groepsproject. Laat studenten bij binnenkomst bij hun team zitten met laptop, repo en de Design Thinking-documenten (docs/) open. Les 1 gaat over stap 1 (Oogsten) en stap 2 (Knippen) van de bouwroute. Les 2 gaat over Ready maken, les 3 over Verdelen. Tijdlijn: 00:00–10:00 opening, haak, leerdoelen, route en casus · 10:00–22:00 blok A (van document naar eis) · 22:00–34:00 werkblok 1 (oogsten) · 34:00–50:00 blok B (knippen, check-in en uitwerking) · 50:00–58:00 werkblok 1B (knippen op eigen project) · 58:00–60:00 exit-check en brug naar de projectwerktijd. Alle slides zijn ingepland, ook de verticale: sla niets over. Tijd: 00:00–01:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:40px"></div>
<p class="kicker kicker--lime">Herkenbaar? · Maandagochtend, 10:15</p>
<h2 class="title title--sm" style="color:#fff;max-width:1050px">Eén issue “Maak de website” laat vier developers vastlopen</h2>
<svg viewBox="0 0 1142 360" width="100%" style="max-height:360px;margin-top:6px" role="img" aria-label="Het issue 'Maak de website' en vier developers: één bouwt de database, één wacht op tabelnamen, twee bouwen allebei de header." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Eén vaag issue, vier developers, drie problemen</title>
<rect x="391" y="0" width="360" height="62" rx="0" fill="#8FE507"/>
<text x="571" y="40" text-anchor="middle" font-size="28" font-weight="700" fill="#111111">Issue: “Maak de website”</text>
<g stroke="#6B7280" stroke-width="2" stroke-dasharray="6 6" fill="none"><path d="M571 62 L143 112"/><path d="M571 62 L428 112"/><path d="M571 62 L714 112"/><path d="M571 62 L999 112"/></g>
<g fill="#FFFFFF"><circle cx="143" cy="140" r="28"/><circle cx="428" cy="140" r="28"/><circle cx="714" cy="140" r="28"/><circle cx="999" cy="140" r="28"/></g>
<g font-size="26" font-weight="700" fill="#111111" text-anchor="middle"><text x="143" y="149">S</text><text x="428" y="149">N</text><text x="714" y="149">D</text><text x="999" y="149">L</text></g>
<g fill="#1C1C1C" stroke="#6B7280" stroke-width="2"><rect x="13" y="184" width="260" height="84" rx="0"/><rect x="298" y="184" width="260" height="84" rx="0"/><rect x="584" y="184" width="260" height="84" rx="0"/><rect x="869" y="184" width="260" height="84" rx="0"/></g>
<g font-size="23" fill="#FFFFFF" text-anchor="middle"><text x="143" y="219">Bouwt de</text><text x="143" y="248" font-weight="700">database</text><text x="428" y="219">Wacht op de</text><text x="428" y="248" font-weight="700">tabelnamen</text><text x="714" y="219">Bouwt de</text><text x="714" y="248" font-weight="700">header</text><text x="999" y="219">Bouwt óók de</text><text x="999" y="248" font-weight="700">header</text></g>
<g class="fragment"><rect x="298" y="184" width="260" height="84" rx="0" fill="none" stroke="#FF8A7D" stroke-width="4"/><text x="428" y="305" text-anchor="middle" font-size="24" font-weight="700" fill="#FF8A7D">1 · Wachten</text></g>
<g class="fragment"><path d="M584 280 L1129 280" stroke="#FF8A7D" stroke-width="4"/><text x="857" y="312" text-anchor="middle" font-size="24" font-weight="700" fill="#FF8A7D">2 · Dubbel werk = merge-conflict</text></g>
<g class="fragment"><text x="571" y="351" text-anchor="middle" font-size="26" font-weight="700" fill="#8FE507">3 · Niemand weet wanneer de website “af” is</text></g>
</svg>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">02</span></div>

Note: Aandacht trekken met een herkenbaar probleem. Vraag: wie heeft dit zelf meegemaakt in het groepsproject? Laat 2 of 3 studenten reageren (ongeveer 1 minuut). Onthul daarna de drie gevolgen per klik: wachten, dubbel werk, niemand weet wanneer het af is. Sluit af met: hoe komt dat? Het ontwerp is er wél, maar het is niet vertaald naar werk dat je kunt verdelen. Dat repareren we in drie lessen; vandaag het eerste deel. Tijd: 01:00–04:00.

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

<p class="kicker">Waar zitten we · De route in vijf stappen</p>

## Vandaag oefen je stap 1 en 2 van de route

<svg viewBox="0 0 1142 250" width="100%" style="max-height:250px;margin-top:20px" role="img" aria-label="Route in vijf stappen: oogsten, knippen, ready maken, verdelen en bouwen. Oogsten en knippen oefen je vandaag in les 1, ready maken is les 2, verdelen is les 3 en bouwen doe je in de projectwerktijd." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Route: oogsten, knippen, ready maken, verdelen, bouwen</title>
<g><rect x="0" y="30" width="202" height="130" rx="0" fill="#8FE507"/><text x="18" y="82" font-size="30" font-weight="700" fill="#111111">1</text><text x="18" y="114" font-size="26" font-weight="700" fill="#111111">Oogsten</text><text x="18" y="143" font-size="19" fill="#243A06">Eisen uit je docs</text></g>
<g><rect x="235" y="30" width="202" height="130" rx="0" fill="#8FE507"/><text x="253" y="82" font-size="30" font-weight="700" fill="#111111">2</text><text x="253" y="114" font-size="26" font-weight="700" fill="#111111">Knippen</text><text x="253" y="143" font-size="19" fill="#243A06">Kleine issues</text></g>
<g><rect x="470" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="488" y="82" font-size="30" font-weight="700" fill="#4B5563">3</text><text x="488" y="114" font-size="26" font-weight="700" fill="#111111">Ready maken</text><text x="488" y="143" font-size="19" fill="#4B5563">Klaar om te bouwen</text></g>
<g><rect x="705" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="723" y="82" font-size="30" font-weight="700" fill="#4B5563">4</text><text x="723" y="114" font-size="26" font-weight="700" fill="#111111">Verdelen</text><text x="723" y="143" font-size="19" fill="#4B5563">Iedereen eigen werk</text></g>
<g><rect x="940" y="30" width="202" height="130" rx="0" fill="#FFFFFF" stroke="#6B7280" stroke-width="2" stroke-dasharray="8 6"/><text x="958" y="82" font-size="30" font-weight="700" fill="#4B5563">5</text><text x="958" y="114" font-size="26" font-weight="700" fill="#4B5563">Bouwen</text><text x="958" y="143" font-size="19" fill="#4B5563">Branch, code, PR</text></g>
<g stroke="#111111" stroke-width="3" fill="none"><path d="M208 95 L229 95 L222 88 M229 95 L222 102"/><path d="M443 95 L464 95 L457 88 M464 95 L457 102"/><path d="M678 95 L699 95 L692 88 M699 95 L692 102"/><path d="M913 95 L934 95 L927 88 M934 95 L927 102"/></g>
<path d="M0 195 L437 195" stroke="#416900" stroke-width="5"/><text x="0" y="232" font-size="24" font-weight="700" fill="#416900">Vandaag · Les 1</text>
<path d="M470 195 L672 195" stroke="#6B7280" stroke-width="5"/><text x="470" y="232" font-size="22" font-weight="700" fill="#4B5563">Les 2</text>
<path d="M705 195 L907 195" stroke="#6B7280" stroke-width="5"/><text x="705" y="232" font-size="22" font-weight="700" fill="#4B5563">Les 3</text>
<path d="M940 195 L1142 195" stroke="#6B7280" stroke-width="5" stroke-dasharray="8 6"/><text x="940" y="232" font-size="22" font-weight="700" fill="#4B5563">Projectwerktijd</text>
</svg>

<p class="lede">Het gevaar zit tussen de stappen: een slechte overgang geeft vage issues, en dan staan developers te wachten.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">04</span></div>

Note: Voorkennis activeren. Vraag: wat weten jullie nog van de bouwworkflow in 5 stappen? Laat een student de stappen noemen. De route kennen ze; we zoomen in op de overgangen. Vandaag: oogsten en knippen. Ready maken is les 2, verdelen is les 3. Bouwen op een feature-branch gebeurt daarna in de projectwerktijd. Tijd: 05:30–07:30.

---

<p class="kicker">Ons voorbeeld · Buurtbieb</p>

## Buurtbieb: buren lenen spullen van elkaar

<div class="row" style="margin-top:6px;align-items:center">
<div class="col" style="flex:1 1 46%">
<div class="rows" style="margin-top:10px">
  <div class="listrow"><span class="n">1</span><div><h3>Account</h3><p>Registreren, inloggen, profiel.</p></div></div>
  <div class="listrow"><span class="n">2</span><div><h3>Spullen aanbieden en zoeken</h3><p>Een boormachine of ladder toevoegen en vinden.</p></div></div>
  <div class="listrow"><span class="n">3</span><div><h3>Reserveren en teruggeven</h3><p>Aanvragen, goedkeuren, terugmelden.</p></div></div>
</div>
<p class="small" style="margin-top:18px">PHP + MySQL · drie tabellen uit het ERD.</p>
</div>
<div class="col" style="flex:1 1 54%">
<svg viewBox="0 0 520 380" width="100%" style="max-height:400px" role="img" aria-label="ERD van Buurtbieb: users, items en reservations. Een user heeft meerdere items, een item heeft meerdere reserveringen en een user doet meerdere reserveringen." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>ERD Buurtbieb</title>
<path d="M220 70 L300 70" stroke="#111111" stroke-width="3" fill="none"/><text x="226" y="60" font-size="17" fill="#4B5563">1</text><text x="282" y="60" font-size="17" fill="#4B5563">n</text>
<path d="M400 160 L400 215 L380 235" stroke="#111111" stroke-width="3" fill="none"/>
<path d="M120 160 L120 270 L170 270" stroke="#111111" stroke-width="3" fill="none"/>
<g><rect x="20" y="10" width="200" height="150" rx="0" fill="#F4F4F6"/><rect x="20" y="10" width="200" height="42" rx="0" fill="#8FE507"/><text x="36" y="39" font-size="22" font-weight="700" fill="#111111">users</text><g font-size="20" fill="#424936"><text x="36" y="84">id</text><text x="36" y="112">naam</text><text x="36" y="140">email</text></g></g>
<g><rect x="300" y="10" width="200" height="150" rx="0" fill="#F4F4F6"/><rect x="300" y="10" width="200" height="42" rx="0" fill="#8FE507"/><text x="316" y="39" font-size="22" font-weight="700" fill="#111111">items</text><g font-size="20" fill="#424936"><text x="316" y="84">id</text><text x="316" y="112">user_id</text><text x="316" y="140">title · photo</text></g></g>
<g><rect x="170" y="215" width="240" height="150" rx="0" fill="#F4F4F6"/><rect x="170" y="215" width="240" height="42" rx="0" fill="#8FE507"/><text x="186" y="244" font-size="22" font-weight="700" fill="#111111">reservations</text><g font-size="20" fill="#424936"><text x="186" y="289">item_id · user_id</text><text x="186" y="317">begin · eind</text><text x="186" y="345">status</text></g></g>
</svg>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">05</span></div>

Note: Rode-draad-voorbeeld voor de theorie. Het is bewust niet jullie eigen project, zodat we vrij kunnen oefenen en jullie het daarna op het eigen project toepassen. Drie epics (grote onderdelen), drie tabellen. Het is een verzonnen casus. Tijd: 07:30–10:00.

---

<p class="kicker">Blok A · Van document naar eis</p>

## Elk ontwerpdocument levert een ander soort werk op

<svg viewBox="0 0 1142 390" width="100%" style="max-height:390px;margin-top:14px" role="img" aria-label="Vier documenten uit je ontwerp en het soort issues dat ze opleveren: user stories, schermen, wat eerst moet en stijl en database." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Documenten en de issues die ze opleveren</title>
<g class="fragment" data-fragment-index="0"><rect x="0" y="0" width="330" height="84" rx="0" fill="#111111"/><text x="22" y="50" font-size="24" font-weight="700" fill="#FFFFFF">01-empathize · 02-define</text><path d="M340 42 L388 42 M376 32 L388 42 L376 52" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="0" width="742" height="84" rx="0" fill="#F4F4F6"/><text x="422" y="36" font-size="25" font-weight="700" fill="#111111">User stories</text><text x="422" y="66" font-size="20" fill="#424936">Buurtbieb: “Als buurtbewoner wil ik zien of een ladder vrij is”</text></g>
<g class="fragment" data-fragment-index="1"><rect x="0" y="102" width="330" height="84" rx="0" fill="#111111"/><text x="22" y="152" font-size="24" font-weight="700" fill="#FFFFFF">03-ideate · 04-prototype</text><path d="M340 144 L388 144 M376 134 L388 144 L376 154" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="102" width="742" height="84" rx="0" fill="#F4F4F6"/><text x="422" y="138" font-size="25" font-weight="700" fill="#111111">Schermen</text><text x="422" y="168" font-size="20" fill="#424936">Buurtbieb: overzicht, detailpagina en formulier zijn drie issues</text></g>
<g class="fragment" data-fragment-index="2"><rect x="0" y="204" width="330" height="84" rx="0" fill="#111111"/><text x="22" y="254" font-size="24" font-weight="700" fill="#FFFFFF">05-test</text><path d="M340 246 L388 246 M376 236 L388 246 L376 256" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="204" width="742" height="84" rx="0" fill="#8FE507"/><text x="422" y="240" font-size="25" font-weight="700" fill="#111111">Wat eerst moet</text><text x="422" y="270" font-size="20" fill="#243A06">Buurtbieb: testpersoon vond de ladder niet → zoekbalk bovenaan</text></g>
<g class="fragment" data-fragment-index="3"><rect x="0" y="306" width="330" height="84" rx="0" fill="#111111"/><text x="22" y="356" font-size="24" font-weight="700" fill="#FFFFFF">Moodboard · ERD</text><path d="M340 348 L388 348 M376 338 L388 348 L376 358" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="306" width="742" height="84" rx="0" fill="#8FE507"/><text x="422" y="342" font-size="25" font-weight="700" fill="#111111">Stijl en database</text><text x="422" y="372" font-size="20" fill="#243A06">Buurtbieb: kleuren als CSS-variabelen · tabel <tspan font-weight="700">reservations</tspan></text></g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">06</span></div>

Note: Elk document levert een ander soort werk op. Handig om niets te vergeten: loop je docs langs en vraag per document: welke issues komen hieruit? Voorbeeld Buurtbieb: uit 01-empathize "buren willen weten of een ladder echt beschikbaar is" komt een story over beschikbaarheid. Uit het ERD komt een issue "Tabel reservations aanmaken". Onthul de vier rijen één voor één (4 klikken). Tijd: 10:00–12:30.

---

<p class="kicker">Blok A · Van bevinding naar issue</p>

## Elke bevinding wordt een eis die je kunt testen

<svg viewBox="0 0 1142 270" width="100%" style="max-height:270px;margin-top:20px" role="img" aria-label="Een bevinding uit de test wordt een testbare eis en daarna een issue met bron." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Bevinding, eis, issue</title>
<g font-size="18" font-weight="700" fill="#416900" letter-spacing="1.5"><text x="0" y="18">BEVINDING</text><text x="406" y="18">EIS</text><text x="812" y="18">ISSUE</text></g>
<g><rect x="0" y="32" width="330" height="200" rx="0" fill="#F4F4F6"/><text x="22" y="76" font-size="24" font-weight="700" fill="#111111">Testpersoon 2 kon</text><text x="22" y="106" font-size="24" font-weight="700" fill="#111111">de ladder niet vinden.</text><text x="22" y="200" font-size="19" fill="#4B5563">Bron: 05-test.md</text></g>
<g class="fragment"><path d="M340 132 L396 132 M382 120 L396 132 L382 144" stroke="#111111" stroke-width="4" fill="none"/><text x="368" y="104" text-anchor="middle" font-size="17" fill="#4B5563">testbaar</text><rect x="406" y="32" width="330" height="200" rx="0" fill="#8FE507"/><text x="428" y="76" font-size="24" font-weight="700" fill="#111111">Je kunt zoeken op naam.</text><text x="428" y="118" font-size="20" fill="#243A06">Test: typ “ladder” →</text><text x="428" y="146" font-size="20" fill="#243A06">de ladder staat in de lijst.</text></g>
<g class="fragment"><path d="M746 132 L802 132 M788 120 L802 132 L788 144" stroke="#111111" stroke-width="4" fill="none"/><text x="774" y="104" text-anchor="middle" font-size="17" fill="#4B5563">één taak</text><rect x="812" y="32" width="330" height="200" rx="0" fill="#111111"/><text x="834" y="76" font-size="24" font-weight="700" fill="#8FE507">#6 Zoekbalk op de</text><text x="834" y="106" font-size="24" font-weight="700" fill="#8FE507">overzichtspagina</text><text x="834" y="200" font-size="19" fill="#E4E4E4">Bron: 05-test.md</text></g>
</svg>

<div class="defbox" style="margin-top:16px"><span class="k">Testbare eis</span><p>Iemand anders kan zien of het werkt — zonder jou iets te vragen.</p></div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">07</span></div>

Note: Laat het voorbeeld van links naar rechts zien (2 klikken). Een bevinding is wat je hebt gezien of gehoord. Een eis zegt wat het systeem moet doen, met een test erbij. Een issue is de taak voor een developer. Let op: de bron blijft meelopen. Wijs op de defbox: dit is de definitie die ze zo meteen nodig hebben. Tijd: 12:30–14:30.

---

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

<p class="body fragment" data-fragment-index="3" style="margin-top:24px"><strong>Vuistregel:</strong> een getal, tekst of duidelijke handeling maakt een eis testbaar — “snel” en “mooi” niet.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">08</span></div>

Note: Denk-deel: 30 seconden alleen, 30 seconden met de buurman, dan klassikaal. Klik 1: eis 2 krijgt een groen kader en het label "goed". Klik 2: eis 4. Klik 3: bij eis 1 en 3 verschijnt de reden "niet meetbaar", zodat de betekenis nooit alleen aan kleur hangt. Klik 4: de vuistregel. De titel is bewust een vraag, zodat het antwoord niet vooraf verklapt wordt. "Snel" en "mooi" kun je niet meten; dus is niemand het eens over wanneer het af is. Tijd: 14:30–17:00.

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
<div class="col fragment" style="flex:1 1 66%">
<svg viewBox="0 0 640 330" width="100%" style="max-height:340px" role="img" aria-label="Een issue op GitHub met titel, user story en een gemarkeerde regel Bron die verwijst naar 05-test.md." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Issue met bron</title>
<rect x="2" y="2" width="636" height="326" rx="10" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/>
<text x="26" y="48" font-size="27" font-weight="700" fill="#111111">Zoekbalk op de overzichtspagina</text><text x="600" y="48" text-anchor="end" font-size="27" fill="#4B5563">#6</text>
<rect x="26" y="66" width="74" height="30" rx="15" fill="#1A7F37"/><text x="63" y="87" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">Open</text>
<path d="M2 116 L638 116" stroke="#D0D7DE" stroke-width="2"/>
<text x="26" y="156" font-size="21" fill="#424936"><tspan font-weight="700">Als</tspan> buurtbewoner <tspan font-weight="700">wil ik</tspan> zoeken op naam,</text>
<text x="26" y="186" font-size="21" fill="#424936"><tspan font-weight="700">zodat</tspan> ik snel een ladder vind.</text>
<rect x="14" y="208" width="612" height="74" rx="0" fill="#8FE507"/>
<text x="28" y="238" font-size="21" font-weight="700" fill="#111111">Bron: 05-test.md</text>
<text x="28" y="266" font-size="20" fill="#243A06">Testpersoon 2 kon de ladder niet vinden.</text>
<text x="26" y="312" font-size="17" fill="#4B5563">Criteria en afhankelijkheden voeg je toe in les 2.</text>
</svg>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">09</span></div>

Note: Bronvermelding kost tien seconden per issue en levert veel op. Bij de beoordeling laat je zien dat je bouwt wat uit het onderzoek volgt. Als de scope krimpt, zie je direct welke issues door onderzoek onderbouwd zijn en welke "leuk-om-te-hebben". Het formaat: een regel "Bron:" bovenaan de beschrijving. Acceptatiecriteria en afhankelijkheden komen in les 2 aan bod; vandaag gaat het alleen om de bron. Eén klik onthult het issue. Tijd: 17:00–19:30.

---

<p class="kicker">Blok A · Zo ziet je oogsttabel eruit</p>

## Je oogsttabel koppelt elke eis aan een bron en een epic

<table style="width:100%;margin-top:26px">
<thead><tr><th>Bron</th><th>Eis (testbaar)</th><th>Epic</th></tr></thead>
<tbody>
<tr><td><code>01-empathize</code></td><td>Een buurtbewoner ziet of een ladder nu vrij is.</td><td>Spullen</td></tr>
<tr><td><code>02-define</code></td><td>Je kunt je registreren met e-mail en wachtwoord.</td><td>Account</td></tr>
<tr><td><code>05-test</code></td><td>Zoeken op “ladder” laat binnen 1 seconde de ladder zien.</td><td>Spullen</td></tr>
<tr><td><code>ERD</code></td><td>Tabel <code>reservations</code> bewaart begin- en einddatum.</td><td>Reserveren</td></tr>
</tbody>
</table>

<p class="lede" style="margin-top:26px">Epic = een groot onderdeel van je project. Daar komen straks meerdere issues onder.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">10</span></div>

Note: Dit is het eindproduct van werkblok 1. Laat zien dat elke regel drie dingen heeft: waar het vandaan komt, wat er moet gebeuren (testbaar), en bij welk groot onderdeel het hoort. Zeg erbij dat studenten zo meteen dit bestand zelf aanmaken: docs/06-eisen.md in hun repo. Na deze slide gaan teams zelf aan de slag. Tijd: 19:30–22:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 1 · Oogsten · 12 minuten</p>
<h2 class="title title--sm" style="color:#fff">Werkblok 1: oogst zes testbare eisen uit drie documenten</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li style="color:#EDEDED">Maak <code>docs/06-eisen.md</code> aan met de kolommen <strong style="color:#fff">Bron · Eis · Epic</strong>.</li>
  <li style="color:#EDEDED">Loop minstens <strong style="color:#fff">drie documenten</strong> langs: <strong style="color:#fff">01 t/m 05</strong>, moodboard of ERD.</li>
  <li style="color:#EDEDED">Schrijf minstens <strong style="color:#fff">zes testbare eisen</strong> op, elk met bron en epic.</li>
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

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">11</span></div>

Note: Start de timer en de werkfase. Het doel is bewust beperkt: zes eisen uit minstens drie documenten, niet alle zeven documenten. De rest maken teams af in de projectwerktijd. Loop rond en stel steeds dezelfde twee vragen: waar komt deze eis vandaan? En: hoe test je dit? Let op eisen als "mooi" of "snel". Rond 28:00 (na ongeveer zes minuten) kort checken of elk team het bestand heeft aangemaakt. Tijd: 22:00–34:00.

---

<p class="kicker">Blok B · Opknippen</p>

## Knip in taartpunten, niet in lagen

<svg viewBox="0 0 1142 370" width="100%" style="max-height:370px;margin-top:10px" role="img" aria-label="Links een taart in lagen: eerst de database, dan PHP, dan schermen; pas aan het einde werkt er iets. Rechts een taart in punten: elke punt heeft een scherm, PHP en een tabel en werkt direct." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Lagen versus taartpunten</title>
<text x="60" y="28" font-size="25" font-weight="700" fill="#111111">Per laag</text>
<g><rect x="60" y="48" width="440" height="70" rx="0" fill="#8FE507"/><text x="82" y="92" font-size="23" font-weight="700" fill="#111111">3 · Alle schermen</text><rect x="60" y="124" width="440" height="70" rx="0" fill="#76B800"/><text x="82" y="168" font-size="23" font-weight="700" fill="#111111">2 · Alle PHP-logica</text><rect x="60" y="200" width="440" height="70" rx="0" fill="#416900"/><text x="82" y="244" font-size="23" font-weight="700" fill="#FFFFFF">1 · De hele database</text></g>
<text x="60" y="318" font-size="22" fill="#B42318" font-weight="700">Niets werkt tot het einde.</text>
<text x="60" y="348" font-size="20" fill="#4B5563">Iedereen wacht op de laag eronder.</text>
<g class="fragment">
<text x="640" y="28" font-size="25" font-weight="700" fill="#111111">Per taartpunt</text>
<g><rect x="640" y="48" width="150" height="70" rx="0" fill="#8FE507"/><rect x="640" y="124" width="150" height="70" rx="0" fill="#76B800"/><rect x="640" y="200" width="150" height="70" rx="0" fill="#416900"/></g>
<g><rect x="800" y="48" width="150" height="70" rx="0" fill="#8FE507"/><rect x="800" y="124" width="150" height="70" rx="0" fill="#76B800"/><rect x="800" y="200" width="150" height="70" rx="0" fill="#416900"/></g>
<g><rect x="960" y="48" width="150" height="70" rx="0" fill="#8FE507"/><rect x="960" y="124" width="150" height="70" rx="0" fill="#76B800"/><rect x="960" y="200" width="150" height="70" rx="0" fill="#416900"/></g>
<g font-size="19" fill="#111111" text-anchor="middle"><text x="715" y="90">scherm</text><text x="875" y="90">scherm</text><text x="1035" y="90">scherm</text><text x="715" y="166">PHP</text><text x="875" y="166">PHP</text><text x="1035" y="166">PHP</text></g>
<g font-size="19" fill="#FFFFFF" text-anchor="middle"><text x="715" y="242">tabel</text><text x="875" y="242">tabel</text><text x="1035" y="242">tabel</text></g>
<g font-size="20" font-weight="700" fill="#111111" text-anchor="middle"><text x="715" y="300">Toevoegen</text><text x="875" y="300">Bekijken</text><text x="1035" y="300">Reserveren</text></g>
<text x="640" y="348" font-size="22" font-weight="700" fill="#416900">Na elke punt werkt er iets dat je kunt laten zien.</text>
</g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">12</span></div>

Note: Het belangrijkste inzicht van de les. Teken eventueel op het bord een taart: horizontaal snijden geeft lagen (alleen bodem, alleen room), verticaal snijden geeft punten waar je alles van proeft. Een verticaal issue raakt scherm, PHP en database, maar alleen het stukje dat nodig is. Nuance: één verticaal issue bouwt één persoon, dus front-end en back-end hoeven niet over twee mensen verdeeld te worden. Dat komt terug in les 3. Eén klik toont de rechterkant. Tijd: 34:00–37:00.

---

<p class="kicker">Blok B · Vier manieren om te knippen</p>

## Een te grote eis knip je op vier manieren

<div class="rows">
  <div class="listrow fragment"><span class="n">1</span><div><h3>Per scherm</h3><p>Lijst, detailpagina en formulier zijn drie issues. <em>Buurtbieb: spullen-lijst, spullen-detail, spullen-formulier.</em></p></div></div>
  <div class="listrow fragment"><span class="n">2</span><div><h3>Per actie</h3><p>Toevoegen, bekijken, wijzigen en verwijderen zijn aparte issues. <em>Buurtbieb: een spul toevoegen is iets anders dan verwijderen.</em></p></div></div>
  <div class="listrow fragment"><span class="n">3</span><div><h3>Eerst als alles goed gaat</h3><p>Fouten en uitzonderingen komen later. <em>Buurtbieb: reserveren als de datum vrij is. “Datum bezet” is een eigen issue.</em></p></div></div>
  <div class="listrow fragment"><span class="n">4</span><div><h3>Per variant</h3><p>Elke manier van doen is een issue. <em>Buurtbieb: zoeken op naam en zoeken op categorie.</em></p></div></div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">13</span></div>

Note: Vier gereedschappen. Je hoeft ze niet allemaal te gebruiken. Onthul ze één voor één (4 klikken) en geef bij elke regel het Buurtbieb-voorbeeld dat op de slide staat. Laat studenten nu al nadenken welke regel bij hun eigen project past; dat hebben ze zo nodig in werkblok 1B. Tijd: 37:00–40:00.

---

<p class="kicker">Blok B · De toets</p>

## Een goed issue is onafhankelijk, klein en testbaar

<div class="cards">
  <div class="glr-card">
    <span class="k">Onafhankelijk</span>
    <h3>Staat op zichzelf</h3>
    <p style="font-size:21px">Je kunt beginnen zonder dat een ander eerst klaar is.</p>
    <p style="font-size:21px;margin-top:14px;color:#B42318"><strong>✗</strong> “Reserveren” terwijl de detailpagina nog niet bestaat.</p>
    <p style="font-size:21px;margin-top:8px;color:#416900"><strong>✓</strong> “Spullen-overzicht” met dummy-data.</p>
  </div>
  <div class="glr-card">
    <span class="k">Klein</span>
    <h3>Maximaal één dag</h3>
    <p style="font-size:21px">Past het niet in een dag? Knip nog een keer.</p>
    <p style="font-size:21px;margin-top:14px;color:#B42318"><strong>✗</strong> “Het hele accountsysteem.”</p>
    <p style="font-size:21px;margin-top:8px;color:#416900"><strong>✓</strong> “Registreren met e-mail en wachtwoord.”</p>
  </div>
  <div class="glr-card glr-card--accent">
    <span class="k">Testbaar</span>
    <h3>Je kunt “af” aanwijzen</h3>
    <p style="font-size:21px">Iemand anders ziet of het werkt.</p>
    <p style="font-size:21px;margin-top:14px"><strong>✗</strong> “Maak het mooi.”</p>
    <p style="font-size:21px;margin-top:8px"><strong>✓</strong> “Knoppen zijn minstens 44 × 44 px.”</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">14</span></div>

Note: Een lichte versie van INVEST, het bekende Agile-acroniem. Houd het bij deze drie. Als een issue één van de drie niet haalt, is het nog niet goed geknipt. Vooral "testbaar" wordt vaak vergeten. De ✗ en ✓ zijn bewust tekens naast de kleur, zodat de betekenis ook zonder kleur te lezen is. Tijd: 40:00–42:30.

---

<p class="kicker">Check-in · Denk – deel · 4 minuten</p>

## Knip “spullen lenen” in minstens vier taartpunten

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

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">15</span></div>

Note: Start de timer (4 minuten werken). Loop rond en let op studenten die in lagen knippen ("database maken"). Gebruik daarna ongeveer 1 minuut: vraag 2 of 3 tweetallen hun lijst voor te lezen. Het antwoord staat op de volgende slide (pijl omlaag). Tijd: 42:30–47:30.

---

<p class="kicker">Check-in · Uitwerking</p>

## Vijf taartpunten maken “spullen lenen” bouwbaar

<svg viewBox="0 0 1142 290" width="100%" style="max-height:290px;margin-top:20px" role="img" aria-label="Vijf issues voor lenen: spullen-overzicht, spullen-detail, reservering aanvragen, aanvraag goedkeuren en, later, datum al bezet. Elk issue bevat een scherm, PHP en een tabel." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Vijf verticale issues voor “spullen lenen”</title>
<g class="fragment"><rect x="0" y="0" width="205" height="230" rx="0" fill="#F4F4F6"/><text x="16" y="42" font-size="30" font-weight="700" fill="#416900">1</text><text x="16" y="82" font-size="23" font-weight="700" fill="#111111">Spullen-</text><text x="16" y="108" font-size="23" font-weight="700" fill="#111111">overzicht</text><text x="16" y="140" font-size="18" fill="#4B5563">lijst met alle spullen</text><rect x="16" y="168" width="173" height="14" rx="0" fill="#8FE507"/><rect x="16" y="186" width="173" height="14" rx="0" fill="#76B800"/><rect x="16" y="204" width="173" height="14" rx="0" fill="#416900"/></g>
<g class="fragment"><rect x="234" y="0" width="205" height="230" rx="0" fill="#F4F4F6"/><text x="250" y="42" font-size="30" font-weight="700" fill="#416900">2</text><text x="250" y="82" font-size="23" font-weight="700" fill="#111111">Spullen-</text><text x="250" y="108" font-size="23" font-weight="700" fill="#111111">detail</text><text x="250" y="140" font-size="18" fill="#4B5563">foto, tekst, eigenaar</text><rect x="250" y="168" width="173" height="14" rx="0" fill="#8FE507"/><rect x="250" y="186" width="173" height="14" rx="0" fill="#76B800"/><rect x="250" y="204" width="173" height="14" rx="0" fill="#416900"/></g>
<g class="fragment"><rect x="468" y="0" width="205" height="230" rx="0" fill="#F4F4F6"/><text x="484" y="42" font-size="30" font-weight="700" fill="#416900">3</text><text x="484" y="82" font-size="23" font-weight="700" fill="#111111">Reservering</text><text x="484" y="108" font-size="23" font-weight="700" fill="#111111">aanvragen</text><text x="484" y="140" font-size="18" fill="#4B5563">knop + twee datums</text><rect x="484" y="168" width="173" height="14" rx="0" fill="#8FE507"/><rect x="484" y="186" width="173" height="14" rx="0" fill="#76B800"/><rect x="484" y="204" width="173" height="14" rx="0" fill="#416900"/></g>
<g class="fragment"><rect x="702" y="0" width="205" height="230" rx="0" fill="#F4F4F6"/><text x="718" y="42" font-size="30" font-weight="700" fill="#416900">4</text><text x="718" y="82" font-size="23" font-weight="700" fill="#111111">Aanvraag</text><text x="718" y="108" font-size="23" font-weight="700" fill="#111111">goedkeuren</text><text x="718" y="140" font-size="18" fill="#4B5563">eigenaar ziet aanvragen</text><rect x="718" y="168" width="173" height="14" rx="0" fill="#8FE507"/><rect x="718" y="186" width="173" height="14" rx="0" fill="#76B800"/><rect x="718" y="204" width="173" height="14" rx="0" fill="#416900"/></g>
<g class="fragment"><rect x="937" y="0" width="205" height="230" rx="0" fill="#FFFFFF" stroke="#6B7280" stroke-width="2" stroke-dasharray="8 6"/><text x="953" y="42" font-size="30" font-weight="700" fill="#4B5563">5</text><text x="953" y="82" font-size="23" font-weight="700" fill="#111111">Datum al</text><text x="953" y="108" font-size="23" font-weight="700" fill="#111111">bezet</text><text x="953" y="140" font-size="18" fill="#4B5563">foutmelding · later</text></g>
<text x="0" y="272" font-size="21" fill="#424936">Elke punt = scherm + PHP + tabel. Er zijn meer goede knips.</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">16</span></div>

Note: Dit is één mogelijke knip, geen enige juiste. Vergelijk met wat studenten bedachten (5 klikken, één taartpunt per klik). Let op dat "Datum al bezet" bewust apart staat: het is een uitzondering, dus later. Veelgemaakte fout: "Reserveringstabel maken" als losse stap; dat is een laag. Houd het tempo hoog: na deze slide gaan teams meteen zelf knippen. Tijd: 47:30–50:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 1B · Knippen · 8 minuten</p>
<h2 class="title title--sm" style="color:#fff">Werkblok 1B: knip één grote eis in drie à vier taartpunten</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li style="color:#EDEDED">Kies met je team <strong style="color:#fff">één grote eis of epic</strong> uit jullie verse <code>docs/06-eisen.md</code>.</li>
  <li style="color:#EDEDED">Knip die onder de tabel in <strong style="color:#fff">3 tot 4 verticale taartpunten</strong>: scherm, PHP en tabel in één punt.</li>
  <li style="color:#EDEDED">Toets elk punt: <strong style="color:#fff">onafhankelijk, klein, testbaar</strong>?</li>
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

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">17</span></div>

Note: Nu op het eigen project. Teams kiezen één epic uit hun eigen oogsttabel en knippen die grof in 3 tot 4 taartpunten, als lijstje onder de tabel in docs/06-eisen.md. Het hoeft nog geen volledig issue te zijn; uitschrijven doen ze in les 2. Loop rond en let op lagen ("database maken", "alle schermen stylen"). Teams die snel klaar zijn, doen een tweede epic. Tijd: 50:00–58:00.

---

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

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">18</span></div>

Note: Vingers 1-2-3 tegelijk: A, B of C. Tel de vingers en vraag een student met een afwijkend antwoord het te beargumenteren. Klik 1: B krijgt een groen kader, het label "goed" en de uitleg. Klik 2: bij A en C verschijnt "laag" met de reden. Dit is de formatieve check op leerdoel B. Zie je veel fouten, benadruk dan in de projectwerktijd nogmaals "scherm + PHP + tabel in één punt". Tijd: 58:00–59:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Brug naar de projectwerktijd</p>
<h2 class="title title--sm" style="color:#fff">In de projectwerktijd maak je oogsttabel en knip compleet</h2>

<ul class="check">
  <li style="color:#EDEDED">Vul <code>docs/06-eisen.md</code> aan voor <strong style="color:#fff">alle zeven bronnen</strong>: 01 t/m 05, moodboard en ERD.</li>
  <li style="color:#EDEDED">Knip <strong style="color:#fff">elke epic grof</strong> op in taartpunten.</li>
  <li style="color:#EDEDED"><strong style="color:#fff">Commit en push</strong> naar de repo.</li>
</ul>

<p class="lede" style="color:#EDEDED;margin-top:20px">Volgende les: jullie taartpunten ready maken in GitHub.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 1/3</span><span class="num">19</span></div>

Note: Sluit af en koppel terug aan de leerdoelen A en B. De opdracht voor de aansluitende projectwerktijd is concreet: docs/06-eisen.md compleet voor alle zeven bronnen, elke epic grof geknipt, gecommit en gepusht. Dit is ook de voorbereiding op les 2, waar we de taartpunten omzetten naar issues die ready zijn. Studenten die niets pushen, hebben in les 2 niets om mee te werken. Tijd: 59:00–60:00.
