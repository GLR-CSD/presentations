<!-- frontmatter
title: "Van design naar issues — en dan parallel bouwen"
cohort: "2026-2027"
leerjaar: 2
module: 2
periode: 1
auteur: "Docententeam CSD"
tags: ["Beroeps", "Agile", "Design Thinking", "GitHub Projects", "Issues", "User Stories", "Definition of Ready", "Teamwork"]
-->

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:150px"></div>
<p class="kicker kicker--lime">Beroeps 2 · Workshop · 2 lesuren</p>
<h1 class="title title--xl" style="color:#fff">Van ontwerp naar bouwen — zonder dat iemand zit te wachten</h1>
<p class="lede" style="color:#EDEDED;font-size:30px">Je Design Thinking-documenten worden issues. Daarna verdeel je ze, zodat jullie met het hele team tegelijk bouwen.</p>
<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">01</span></div>

Note: Welkom. Vandaag is een workshop: je wisselt steeds af tussen uitleg en werken aan het eigen project. Laat studenten bij binnenkomst bij hun team zitten met laptop, repo en GitHub Project open. Ook de Design Thinking-documenten (docs/) moeten open staan. Dit is een verdieping op de les "De bouwworkflow in 5 stappen": die liet de route zien, vandaag leren we de lastige stukken tussen de stappen. Tijdlijn: opening 00:00–00:10 · blok A + werkblok 1 tot 00:32 · blok B tot 00:47 · blok C + werkblok 2 tot 01:28 · blok D/E + werkblok 3 tot 01:56 · exit-ticket en afronding tot 02:00. Loopt het uit? Sla de verticale slides (pijl omlaag) over.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:40px"></div>
<p class="kicker kicker--lime">Herkenbaar? · Maandagochtend, 10:15</p>
<h2 class="title title--sm" style="color:#fff;max-width:1050px">Eén issue: “Maak de website”. Wie doet wat?</h2>
<svg viewBox="0 0 1142 360" width="100%" style="max-height:360px;margin-top:6px" role="img" aria-label="Het issue 'Maak de website' en vier developers: één bouwt de database, één wacht op tabelnamen, twee bouwen allebei de header." font-family="Hanken Grotesk, sans-serif">
<title>Eén vaag issue, vier developers, drie problemen</title>
<rect x="391" y="0" width="360" height="62" rx="8" fill="#A6E22E"/>
<text x="571" y="40" text-anchor="middle" font-size="28" font-weight="700" fill="#111111">Issue: “Maak de website”</text>
<g stroke="#6B7280" stroke-width="2" stroke-dasharray="6 6" fill="none"><path d="M571 62 L143 112"/><path d="M571 62 L428 112"/><path d="M571 62 L714 112"/><path d="M571 62 L999 112"/></g>
<g fill="#FFFFFF"><circle cx="143" cy="140" r="28"/><circle cx="428" cy="140" r="28"/><circle cx="714" cy="140" r="28"/><circle cx="999" cy="140" r="28"/></g>
<g font-size="26" font-weight="700" fill="#111111" text-anchor="middle"><text x="143" y="149">S</text><text x="428" y="149">N</text><text x="714" y="149">D</text><text x="999" y="149">L</text></g>
<g fill="#1C1C1C" stroke="#444444" stroke-width="2"><rect x="13" y="184" width="260" height="84" rx="8"/><rect x="298" y="184" width="260" height="84" rx="8"/><rect x="584" y="184" width="260" height="84" rx="8"/><rect x="869" y="184" width="260" height="84" rx="8"/></g>
<g font-size="23" fill="#FFFFFF" text-anchor="middle"><text x="143" y="219">Bouwt de</text><text x="143" y="248" font-weight="700">database</text><text x="428" y="219">Wacht op de</text><text x="428" y="248" font-weight="700">tabelnamen</text><text x="714" y="219">Bouwt de</text><text x="714" y="248" font-weight="700">header</text><text x="999" y="219">Bouwt óók de</text><text x="999" y="248" font-weight="700">header</text></g>
<g class="fragment"><rect x="298" y="184" width="260" height="84" rx="8" fill="none" stroke="#FF8A7D" stroke-width="4"/><text x="428" y="305" text-anchor="middle" font-size="24" font-weight="700" fill="#FF8A7D">1 · Wachten</text></g>
<g class="fragment"><path d="M584 280 L1129 280" stroke="#FF8A7D" stroke-width="4"/><text x="857" y="312" text-anchor="middle" font-size="24" font-weight="700" fill="#FF8A7D">2 · Dubbel werk = merge-conflict</text></g>
<g class="fragment"><text x="571" y="351" text-anchor="middle" font-size="26" font-weight="700" fill="#A6E22E">3 · Niemand weet wanneer de website “af” is</text></g>
</svg>
<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">02</span></div>

Note: Aandacht trekken met een herkenbaar probleem. Vraag: wie heeft dit zelf meegemaakt? Laat 2 of 3 studenten reageren. Onthul de drie gevolgen per klik: wachten, dubbel werk, niemand weet wanneer het af is. Sluit af met: hoe komt dat? Het ontwerp is er wél, maar het is niet vertaald naar werk dat je kunt verdelen. Dat repareren we vandaag. Tijd: 00:02–00:06.

---

<p class="kicker">Leerdoelen</p>

## Aan het einde van deze les kun je …

<div class="rows">
  <div class="listrow"><span class="n">A</span><div><h3>bevindingen uit je ontwerp omzetten naar eisen die je kunt testen</h3><p>En erbij zetten waar ze vandaan komen.</p></div></div>
  <div class="listrow"><span class="n">B</span><div><h3>een eis opknippen in kleine issues die los van elkaar werken</h3><p>Elk issue levert iets op dat je kunt laten zien.</p></div></div>
  <div class="listrow"><span class="n">C</span><div><h3>controleren of een issue <span class="highlight">ready</span> is om te bouwen</h3><p>Met de Definition of Ready.</p></div></div>
  <div class="listrow"><span class="n">D</span><div><h3>zien wat eerst moet en het werk zo verdelen dat niemand wacht</h3><p>Fundament eerst, daarna per feature.</p></div></div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">03</span></div>

Note: Doelen benoemen. Elke letter is een blok in de les. Na elk blok gaan jullie de stof meteen toepassen op het eigen project. De exit-ticket aan het eind laat zien of de doelen gehaald zijn.

---

<p class="kicker">Waar zitten we · Terug naar de route</p>

## Vandaag oefen je de eerste vier stappen

<svg viewBox="0 0 1142 250" width="100%" style="max-height:250px;margin-top:20px" role="img" aria-label="Route in vijf stappen: oogsten, knippen, ready maken, verdelen en bouwen. De eerste vier doe je vandaag, bouwen is de volgende les." font-family="Hanken Grotesk, sans-serif">
<title>Route: oogsten, knippen, ready maken, verdelen, bouwen</title>
<g><rect x="0" y="30" width="202" height="130" rx="8" fill="#F4F4F6"/><rect x="0" y="30" width="202" height="10" rx="4" fill="#A6E22E"/><text x="18" y="82" font-size="30" font-weight="700" fill="#416900">1</text><text x="18" y="114" font-size="26" font-weight="700" fill="#111111">Oogsten</text><text x="18" y="143" font-size="19" fill="#6B7280">Eisen uit je docs</text></g>
<g><rect x="235" y="30" width="202" height="130" rx="8" fill="#F4F4F6"/><rect x="235" y="30" width="202" height="10" rx="4" fill="#A6E22E"/><text x="253" y="82" font-size="30" font-weight="700" fill="#416900">2</text><text x="253" y="114" font-size="26" font-weight="700" fill="#111111">Knippen</text><text x="253" y="143" font-size="19" fill="#6B7280">Kleine issues</text></g>
<g><rect x="470" y="30" width="202" height="130" rx="8" fill="#F4F4F6"/><rect x="470" y="30" width="202" height="10" rx="4" fill="#A6E22E"/><text x="488" y="82" font-size="30" font-weight="700" fill="#416900">3</text><text x="488" y="114" font-size="26" font-weight="700" fill="#111111">Ready maken</text><text x="488" y="143" font-size="19" fill="#6B7280">Klaar om te bouwen</text></g>
<g><rect x="705" y="30" width="202" height="130" rx="8" fill="#A6E22E"/><text x="723" y="82" font-size="30" font-weight="700" fill="#243A06">4</text><text x="723" y="114" font-size="26" font-weight="700" fill="#111111">Verdelen</text><text x="723" y="143" font-size="19" fill="#243A06">Iedereen eigen werk</text></g>
<g><rect x="940" y="30" width="202" height="130" rx="8" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="2" stroke-dasharray="8 6"/><text x="958" y="82" font-size="30" font-weight="700" fill="#6B7280">5</text><text x="958" y="114" font-size="26" font-weight="700" fill="#6B7280">Bouwen</text><text x="958" y="143" font-size="19" fill="#6B7280">Branch, code, PR</text></g>
<g fill="#111111"><path d="M208 95 L229 95 L222 88 M229 95 L222 102" stroke="#111111" stroke-width="3" fill="none"/><path d="M443 95 L464 95 L457 88 M464 95 L457 102" stroke="#111111" stroke-width="3" fill="none"/><path d="M678 95 L699 95 L692 88 M699 95 L692 102" stroke="#111111" stroke-width="3" fill="none"/><path d="M913 95 L934 95 L927 88 M934 95 L927 102" stroke="#111111" stroke-width="3" fill="none"/></g>
<path d="M0 195 L907 195" stroke="#76B800" stroke-width="5"/><text x="0" y="232" font-size="24" font-weight="700" fill="#416900">Vandaag</text>
<path d="M940 195 L1142 195" stroke="#9CA3AF" stroke-width="5" stroke-dasharray="8 6"/><text x="940" y="232" font-size="24" font-weight="700" fill="#6B7280">Volgende les</text>
</svg>

<p class="lede">Het gevaar zit tussen de stappen: een slechte overgang geeft vage issues, en dan staan developers te wachten.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">04</span></div>

Note: Voorkennis activeren. Vraag: wat weten jullie nog van de bouwworkflow? Laat een student de stappen noemen. De route kennen ze; vandaag zoomen we in op de overgangen. Bouwen op een branch is de volgende les. Tijd: 00:07–00:09.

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
<svg viewBox="0 0 520 380" width="100%" style="max-height:400px" role="img" aria-label="ERD van Buurtbieb: users, items en reservations. Een user heeft meerdere items, een item heeft meerdere reserveringen en een user doet meerdere reserveringen." font-family="Hanken Grotesk, sans-serif">
<title>ERD Buurtbieb</title>
<path d="M220 70 L300 70" stroke="#111111" stroke-width="3" fill="none"/><text x="226" y="60" font-size="17" fill="#6B7280">1</text><text x="282" y="60" font-size="17" fill="#6B7280">n</text>
<path d="M400 160 L400 215 L380 235" stroke="#111111" stroke-width="3" fill="none"/>
<path d="M120 160 L120 270 L170 270" stroke="#111111" stroke-width="3" fill="none"/>
<g><rect x="20" y="10" width="200" height="150" rx="8" fill="#F4F4F6"/><rect x="20" y="10" width="200" height="42" rx="8" fill="#A6E22E"/><text x="36" y="39" font-size="22" font-weight="700" fill="#111111">users</text><g font-size="20" fill="#424936"><text x="36" y="84">id</text><text x="36" y="112">naam</text><text x="36" y="140">email</text></g></g>
<g><rect x="300" y="10" width="200" height="150" rx="8" fill="#F4F4F6"/><rect x="300" y="10" width="200" height="42" rx="8" fill="#A6E22E"/><text x="316" y="39" font-size="22" font-weight="700" fill="#111111">items</text><g font-size="20" fill="#424936"><text x="316" y="84">id</text><text x="316" y="112">user_id</text><text x="316" y="140">title · photo</text></g></g>
<g><rect x="170" y="215" width="240" height="150" rx="8" fill="#F4F4F6"/><rect x="170" y="215" width="240" height="42" rx="8" fill="#A6E22E"/><text x="186" y="244" font-size="22" font-weight="700" fill="#111111">reservations</text><g font-size="20" fill="#424936"><text x="186" y="289">item_id · user_id</text><text x="186" y="317">begin · eind</text><text x="186" y="345">status</text></g></g>
</svg>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">05</span></div>

Note: Rode-draad-voorbeeld voor de theorie. Het is bewust niet jullie eigen project, zodat we vrij kunnen oefenen. Drie epics (grote onderdelen), drie tabellen. Het is een verzonnen casus. Tijd: 00:09–00:12.

---

<p class="kicker">Blok A · Van document naar eis</p>

## Elk document levert ander werk op

<svg viewBox="0 0 1142 390" width="100%" style="max-height:390px;margin-top:14px" role="img" aria-label="Vier documenten uit je ontwerp en het soort issues dat ze opleveren: user stories, schermen, wat eerst moet en stijl en database." font-family="Hanken Grotesk, sans-serif">
<title>Documenten en de issues die ze opleveren</title>
<g class="fragment" data-fragment-index="0"><rect x="0" y="0" width="330" height="84" rx="8" fill="#111111"/><text x="22" y="50" font-size="24" font-weight="700" fill="#FFFFFF">01-empathize · 02-define</text><path d="M340 42 L388 42 M376 32 L388 42 L376 52" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="0" width="742" height="84" rx="8" fill="#F4F4F6"/><text x="422" y="36" font-size="25" font-weight="700" fill="#111111">User stories</text><text x="422" y="66" font-size="20" fill="#424936">Buurtbieb: “Als buurtbewoner wil ik zien of een ladder vrij is”</text></g>
<g class="fragment" data-fragment-index="1"><rect x="0" y="102" width="330" height="84" rx="8" fill="#111111"/><text x="22" y="152" font-size="24" font-weight="700" fill="#FFFFFF">03-ideate · 04-prototype</text><path d="M340 144 L388 144 M376 134 L388 144 L376 154" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="102" width="742" height="84" rx="8" fill="#F4F4F6"/><text x="422" y="138" font-size="25" font-weight="700" fill="#111111">Schermen</text><text x="422" y="168" font-size="20" fill="#424936">Buurtbieb: overzicht, detailpagina en formulier zijn drie issues</text></g>
<g class="fragment" data-fragment-index="2"><rect x="0" y="204" width="330" height="84" rx="8" fill="#111111"/><text x="22" y="254" font-size="24" font-weight="700" fill="#FFFFFF">05-test</text><path d="M340 246 L388 246 M376 236 L388 246 L376 256" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="204" width="742" height="84" rx="8" fill="#A6E22E"/><text x="422" y="240" font-size="25" font-weight="700" fill="#111111">Wat eerst moet</text><text x="422" y="270" font-size="20" fill="#243A06">Buurtbieb: testpersoon vond de ladder niet → zoekbalk bovenaan</text></g>
<g class="fragment" data-fragment-index="3"><rect x="0" y="306" width="330" height="84" rx="8" fill="#111111"/><text x="22" y="356" font-size="24" font-weight="700" fill="#FFFFFF">Moodboard · ERD</text><path d="M340 348 L388 348 M376 338 L388 348 L376 358" stroke="#416900" stroke-width="4" fill="none"/><rect x="400" y="306" width="742" height="84" rx="8" fill="#A6E22E"/><text x="422" y="342" font-size="25" font-weight="700" fill="#111111">Stijl en database</text><text x="422" y="372" font-size="20" fill="#243A06">Buurtbieb: kleuren als CSS-variabelen · tabel <tspan font-weight="700">reservations</tspan></text></g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">06</span></div>

Note: Elk document levert een ander soort werk op. Handig om niets te vergeten: loop je docs langs en vraag per document: welke issues komen hieruit? Voorbeeld Buurtbieb: uit 01-empathize "buren willen weten of een ladder echt beschikbaar is" komt een story over beschikbaarheid. Uit het ERD komt een issue "Tabel reservations aanmaken". Tijd: 00:12–00:16.

---

<p class="kicker">Blok A · Van bevinding naar issue</p>

## Elke bevinding wordt een eis die je kunt testen

<svg viewBox="0 0 1142 270" width="100%" style="max-height:270px;margin-top:20px" role="img" aria-label="Een bevinding uit de test wordt een testbare eis en daarna een issue met bron." font-family="Hanken Grotesk, sans-serif">
<title>Bevinding, eis, issue</title>
<g font-size="18" font-weight="700" fill="#416900" letter-spacing="1.5"><text x="0" y="18">BEVINDING</text><text x="406" y="18">EIS</text><text x="812" y="18">ISSUE</text></g>
<g><rect x="0" y="32" width="330" height="200" rx="8" fill="#F4F4F6"/><text x="22" y="76" font-size="24" font-weight="700" fill="#111111">Testpersoon 2 kon</text><text x="22" y="106" font-size="24" font-weight="700" fill="#111111">de ladder niet vinden.</text><text x="22" y="200" font-size="19" fill="#6B7280">Bron: 05-test.md</text></g>
<g class="fragment"><path d="M340 132 L396 132 M382 120 L396 132 L382 144" stroke="#111111" stroke-width="4" fill="none"/><text x="368" y="104" text-anchor="middle" font-size="17" fill="#6B7280">testbaar</text><rect x="406" y="32" width="330" height="200" rx="8" fill="#A6E22E"/><text x="428" y="76" font-size="24" font-weight="700" fill="#111111">Je kunt zoeken op naam.</text><text x="428" y="118" font-size="20" fill="#243A06">Test: typ “ladder” →</text><text x="428" y="146" font-size="20" fill="#243A06">de ladder staat in de lijst.</text></g>
<g class="fragment"><path d="M746 132 L802 132 M788 120 L802 132 L788 144" stroke="#111111" stroke-width="4" fill="none"/><text x="774" y="104" text-anchor="middle" font-size="17" fill="#6B7280">één taak</text><rect x="812" y="32" width="330" height="200" rx="8" fill="#111111"/><text x="834" y="76" font-size="24" font-weight="700" fill="#A6E22E">#6 Zoekbalk op de</text><text x="834" y="106" font-size="24" font-weight="700" fill="#A6E22E">overzichtspagina</text><text x="834" y="200" font-size="19" fill="#E4E4E4">Bron: 05-test.md</text></g>
</svg>

<div class="defbox" style="margin-top:16px"><span class="k">Testbare eis</span><p>Iemand anders kan zien of het werkt — zonder jou iets te vragen.</p></div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">07</span></div>

Note: Laat het voorbeeld van links naar rechts zien. Een bevinding is wat je hebt gezien of gehoord. Een eis zegt wat het systeem moet doen, met een test erbij. Een issue is de taak voor een developer. Let op: de bron blijft meelopen. Tijd: 00:16–00:19.

---

<p class="kicker">Check-in · 2 minuten · Klik om te controleren</p>

## Welke twee eisen zijn testbaar?

<div class="cards">
  <div class="glr-card">
    <span class="k">Eis 1</span>
    <p>“De zoekfunctie is snel.”</p>
  </div>
  <div class="glr-card glr-card--accent fragment custom">
    <span class="k">Eis 2</span>
    <p>“Zoeken op ‘ladder’ laat binnen 1 seconde de ladder zien.”</p>
  </div>
  <div class="glr-card">
    <span class="k">Eis 3</span>
    <p>“De website ziet er mooi uit.”</p>
  </div>
  <div class="glr-card glr-card--accent fragment custom">
    <span class="k">Eis 4</span>
    <p>“Knoppen zijn minstens 44 × 44 pixels groot.”</p>
  </div>
</div>

<p class="body" style="margin-top:24px">Wat maakt de andere twee <em>niet</em> testbaar? Wat is “snel” of “mooi”?</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">08</span></div>

Note: Denk-deel: 30 seconden alleen, 30 seconden met de buurman, dan klassikaal. Klik twee keer: eis 2 en eis 4 lichten op. "Snel" en "mooi" kun je niet meten; dus is niemand het eens over wanneer het af is. Een getal, een tekst of een duidelijke handeling maakt een eis testbaar. Tijd: 00:19–00:22.

---

<p class="kicker">Blok A · Waar komt het vandaan?</p>

## Zet bij elk issue waar het vandaan komt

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
<svg viewBox="0 0 640 330" width="100%" style="max-height:340px" role="img" aria-label="Een issue op GitHub met titel, user story en een gemarkeerde regel Bron die verwijst naar 05-test.md." font-family="Hanken Grotesk, sans-serif">
<title>Issue met bron</title>
<rect x="2" y="2" width="636" height="326" rx="10" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/>
<text x="26" y="48" font-size="27" font-weight="700" fill="#111111">Zoekbalk op de overzichtspagina</text><text x="600" y="48" text-anchor="end" font-size="27" fill="#6B7280">#6</text>
<rect x="26" y="66" width="74" height="30" rx="15" fill="#1A7F37"/><text x="63" y="87" text-anchor="middle" font-size="17" font-weight="700" fill="#FFFFFF">Open</text>
<path d="M2 116 L638 116" stroke="#D0D7DE" stroke-width="2"/>
<text x="26" y="156" font-size="21" fill="#424936"><tspan font-weight="700">Als</tspan> buurtbewoner <tspan font-weight="700">wil ik</tspan> zoeken op naam,</text>
<text x="26" y="186" font-size="21" fill="#424936"><tspan font-weight="700">zodat</tspan> ik snel een ladder vind.</text>
<rect x="14" y="208" width="612" height="74" rx="6" fill="#A6E22E"/>
<text x="28" y="238" font-size="21" font-weight="700" fill="#111111">Bron: 05-test.md</text>
<text x="28" y="266" font-size="20" fill="#243A06">Testpersoon 2 kon de ladder niet vinden.</text>
<text x="26" y="312" font-size="17" fill="#6B7280">Acceptatiecriteria en afhankelijkheden volgen verderop.</text>
</svg>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">09</span></div>

Note: Bronvermelding kost tien seconden per issue en levert veel op. Bij de beoordeling laat je zien dat je bouwt wat uit het onderzoek volgt. Als de scope krimpt, zie je direct welke issues door onderzoek onderbouwd zijn en welke "leuk-om-te-hebben". Het formaat: een regel "Bron:" bovenaan de beschrijving. Tijd: 00:22–00:25.

---

<p class="kicker">Blok A · Zo ziet je oogsttabel eruit</p>

## Per document minstens twee eisen, met bron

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

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">10</span></div>

Note: Dit is het eindproduct van werkblok 1. Laat zien dat elke regel drie dingen heeft: waar het vandaan komt, wat er moet gebeuren (testbaar), en bij welk groot onderdeel het hoort. Na deze slide gaan teams zelf aan de slag. Tijd: 00:25–00:27.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 1 · Oogsten · 10 minuten</p>
<h2 class="title title--sm" style="color:#fff">Maak de oogsttabel van jullie eigen project</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li style="color:#EDEDED">Loop elk document langs: <strong style="color:#fff">01 t/m 05</strong>, moodboard en ERD.</li>
  <li style="color:#EDEDED">Schrijf per document minstens <strong style="color:#fff">twee testbare eisen</strong> op, met bron.</li>
  <li style="color:#EDEDED">Groepeer de eisen in <strong style="color:#fff">epics</strong>.</li>
</ul>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="10:00" role="group" aria-label="Werk-timer 10 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">10:00</span><span class="t-label">Oogsten</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">11</span></div>

Note: Start de werkfase. Teams zonder tabel schrijven die in docs/06-eisen.md in de repo of in een gedeeld document. Loop rond en stel steeds dezelfde vraag: waar komt deze eis vandaan? En: hoe test je dit? Tijd: 00:22–00:32.

---

<p class="kicker">Blok B · Opknippen</p>

## Knip in taartpunten, niet in lagen

<svg viewBox="0 0 1142 370" width="100%" style="max-height:370px;margin-top:10px" role="img" aria-label="Links een taart in lagen: eerst de database, dan PHP, dan schermen; pas aan het einde werkt er iets. Rechts een taart in punten: elke punt heeft een scherm, PHP en een tabel en werkt direct." font-family="Hanken Grotesk, sans-serif">
<title>Lagen versus taartpunten</title>
<text x="60" y="28" font-size="25" font-weight="700" fill="#111111">Per laag</text>
<g><rect x="60" y="48" width="440" height="70" rx="6" fill="#A6E22E"/><text x="82" y="92" font-size="23" font-weight="700" fill="#111111">3 · Alle schermen</text><rect x="60" y="124" width="440" height="70" rx="6" fill="#76B800"/><text x="82" y="168" font-size="23" font-weight="700" fill="#111111">2 · Alle PHP-logica</text><rect x="60" y="200" width="440" height="70" rx="6" fill="#416900"/><text x="82" y="244" font-size="23" font-weight="700" fill="#FFFFFF">1 · De hele database</text></g>
<text x="60" y="318" font-size="22" fill="#B42318" font-weight="700">Niets werkt tot het einde.</text>
<text x="60" y="348" font-size="20" fill="#6B7280">Iedereen wacht op de laag eronder.</text>
<g class="fragment">
<text x="640" y="28" font-size="25" font-weight="700" fill="#111111">Per taartpunt</text>
<g><rect x="640" y="48" width="150" height="70" rx="6" fill="#A6E22E"/><rect x="640" y="124" width="150" height="70" rx="6" fill="#76B800"/><rect x="640" y="200" width="150" height="70" rx="6" fill="#416900"/></g>
<g><rect x="800" y="48" width="150" height="70" rx="6" fill="#A6E22E"/><rect x="800" y="124" width="150" height="70" rx="6" fill="#76B800"/><rect x="800" y="200" width="150" height="70" rx="6" fill="#416900"/></g>
<g><rect x="960" y="48" width="150" height="70" rx="6" fill="#A6E22E"/><rect x="960" y="124" width="150" height="70" rx="6" fill="#76B800"/><rect x="960" y="200" width="150" height="70" rx="6" fill="#416900"/></g>
<g font-size="19" fill="#111111" text-anchor="middle"><text x="715" y="90">scherm</text><text x="875" y="90">scherm</text><text x="1035" y="90">scherm</text><text x="715" y="166">PHP</text><text x="875" y="166">PHP</text><text x="1035" y="166">PHP</text></g>
<g font-size="19" fill="#FFFFFF" text-anchor="middle"><text x="715" y="242">tabel</text><text x="875" y="242">tabel</text><text x="1035" y="242">tabel</text></g>
<g font-size="20" font-weight="700" fill="#111111" text-anchor="middle"><text x="715" y="300">Toevoegen</text><text x="875" y="300">Bekijken</text><text x="1035" y="300">Reserveren</text></g>
<text x="640" y="348" font-size="22" font-weight="700" fill="#416900">Na elke punt werkt er iets dat je kunt laten zien.</text>
</g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">12</span></div>

Note: Het belangrijkste inzicht van de les. Teken eventueel op het bord een taart: horizontaal snijden geeft lagen (alleen bodem, alleen room), verticaal snijden geeft punten waar je alles van proeft. Een verticaal issue raakt scherm, PHP en database, maar alleen het stukje dat nodig is. Nuance: één verticaal issue bouwt één persoon, dus front-end en back-end hoeven niet over twee mensen verdeeld. Dat komt terug in blok D/E. Tijd: 00:32–00:36.

---

<p class="kicker">Blok B · Vier manieren om te knippen</p>

## Te groot? Knip op een van deze manieren

<div class="rows">
  <div class="listrow fragment"><span class="n">1</span><div><h3>Per scherm</h3><p>Lijst, detailpagina en formulier zijn drie issues. <em>Buurtbieb: spullen-lijst, spullen-detail, spullen-formulier.</em></p></div></div>
  <div class="listrow fragment"><span class="n">2</span><div><h3>Per actie</h3><p>Toevoegen, bekijken, wijzigen en verwijderen zijn aparte issues. <em>Buurtbieb: een spul toevoegen is iets anders dan verwijderen.</em></p></div></div>
  <div class="listrow fragment"><span class="n">3</span><div><h3>Eerst als alles goed gaat</h3><p>Fouten en uitzonderingen komen later. <em>Buurtbieb: reserveren als de datum vrij is. “Datum bezet” is een eigen issue.</em></p></div></div>
  <div class="listrow fragment"><span class="n">4</span><div><h3>Per variant</h3><p>Elke manier van doen is een issue. <em>Buurtbieb: zoeken op naam en zoeken op categorie.</em></p></div></div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">13</span></div>

Note: Vier gereedschappen. Je hoeft ze niet allemaal te gebruiken. Geef bij elke regel het Buurtbieb-voorbeeld dat op de slide staat. Laat studenten nu al nadenken welke regel bij hun eigen project past. Tijd: 00:36–00:40.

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
    <p style="font-size:21px;margin-top:14px;color:#8A1F14"><strong>✗</strong> “Maak het mooi.”</p>
    <p style="font-size:21px;margin-top:8px"><strong>✓</strong> “Knoppen zijn minstens 44 × 44 px.”</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">14</span></div>

Note: Een lichte versie van INVEST, het bekende Agile-acroniem. Houd het bij deze drie. Als een issue één van de drie niet haalt, is het nog niet goed geknipt. Vooral "testbaar" wordt vaak vergeten. Tijd: 00:40–00:43.

---

<p class="kicker">Check-in · Denk – deel · 4 minuten</p>

## Knip: “Als buurtbewoner wil ik spullen kunnen lenen”

<p class="lede">Schrijf alleen of met z’n tweeën minstens <strong>vier</strong> verticale issues op. Controleer elk issue: onafhankelijk, klein, testbaar?</p>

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

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">15</span></div>

Note: Start de timer. Loop rond en let op studenten die in lagen knippen ("database maken"). Vraag daarna 2 of 3 tweetallen hun lijst voor te lezen. Antwoord op de volgende slide (pijl omlaag). Tijd: 00:43–00:48.

--

<p class="kicker">Check-in · Uitwerking</p>

## Een mogelijke knip: vijf taartpunten

<svg viewBox="0 0 1142 290" width="100%" style="max-height:290px;margin-top:20px" role="img" aria-label="Vijf issues voor lenen: spullen-overzicht, spullen-detail, reservering aanvragen, aanvraag goedkeuren en, later, datum al bezet. Elk issue bevat een scherm, PHP en een tabel." font-family="Hanken Grotesk, sans-serif">
<title>Vijf verticale issues voor “spullen lenen”</title>
<g class="fragment"><rect x="0" y="0" width="205" height="230" rx="8" fill="#F4F4F6"/><text x="16" y="42" font-size="30" font-weight="700" fill="#416900">1</text><text x="16" y="82" font-size="23" font-weight="700" fill="#111111">Spullen-</text><text x="16" y="108" font-size="23" font-weight="700" fill="#111111">overzicht</text><text x="16" y="140" font-size="18" fill="#6B7280">lijst met alle spullen</text><rect x="16" y="168" width="173" height="14" rx="3" fill="#A6E22E"/><rect x="16" y="186" width="173" height="14" rx="3" fill="#76B800"/><rect x="16" y="204" width="173" height="14" rx="3" fill="#416900"/></g>
<g class="fragment"><rect x="234" y="0" width="205" height="230" rx="8" fill="#F4F4F6"/><text x="250" y="42" font-size="30" font-weight="700" fill="#416900">2</text><text x="250" y="82" font-size="23" font-weight="700" fill="#111111">Spullen-</text><text x="250" y="108" font-size="23" font-weight="700" fill="#111111">detail</text><text x="250" y="140" font-size="18" fill="#6B7280">foto, tekst, eigenaar</text><rect x="250" y="168" width="173" height="14" rx="3" fill="#A6E22E"/><rect x="250" y="186" width="173" height="14" rx="3" fill="#76B800"/><rect x="250" y="204" width="173" height="14" rx="3" fill="#416900"/></g>
<g class="fragment"><rect x="468" y="0" width="205" height="230" rx="8" fill="#F4F4F6"/><text x="484" y="42" font-size="30" font-weight="700" fill="#416900">3</text><text x="484" y="82" font-size="23" font-weight="700" fill="#111111">Reservering</text><text x="484" y="108" font-size="23" font-weight="700" fill="#111111">aanvragen</text><text x="484" y="140" font-size="18" fill="#6B7280">knop + twee datums</text><rect x="484" y="168" width="173" height="14" rx="3" fill="#A6E22E"/><rect x="484" y="186" width="173" height="14" rx="3" fill="#76B800"/><rect x="484" y="204" width="173" height="14" rx="3" fill="#416900"/></g>
<g class="fragment"><rect x="702" y="0" width="205" height="230" rx="8" fill="#F4F4F6"/><text x="718" y="42" font-size="30" font-weight="700" fill="#416900">4</text><text x="718" y="82" font-size="23" font-weight="700" fill="#111111">Aanvraag</text><text x="718" y="108" font-size="23" font-weight="700" fill="#111111">goedkeuren</text><text x="718" y="140" font-size="18" fill="#6B7280">eigenaar ziet aanvragen</text><rect x="718" y="168" width="173" height="14" rx="3" fill="#A6E22E"/><rect x="718" y="186" width="173" height="14" rx="3" fill="#76B800"/><rect x="718" y="204" width="173" height="14" rx="3" fill="#416900"/></g>
<g class="fragment"><rect x="937" y="0" width="205" height="230" rx="8" fill="#FFFFFF" stroke="#9CA3AF" stroke-width="2" stroke-dasharray="8 6"/><text x="953" y="42" font-size="30" font-weight="700" fill="#6B7280">5</text><text x="953" y="82" font-size="23" font-weight="700" fill="#111111">Datum al</text><text x="953" y="108" font-size="23" font-weight="700" fill="#111111">bezet</text><text x="953" y="140" font-size="18" fill="#6B7280">foutmelding · later</text></g>
<text x="0" y="272" font-size="21" fill="#424936">Elke punt = scherm + PHP + tabel. Er zijn meer goede knips.</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">16</span></div>

Note: Dit is één mogelijke knip, geen enige juiste. Vergelijk met wat studenten bedachten. Let op dat "Datum al bezet" bewust apart staat: het is een uitzondering, dus later. Veelgemaakte fout: "Reserveringstabel maken" als losse stap; dat is een laag. Tijd: 00:48–00:53.

---

<p class="kicker">Blok C · Definition of Ready</p>

## Alleen een issue dat ready is, gaat naar “Ready”

<p class="lede" style="margin-top:8px">Ready = iemand kan het oppakken <strong>zonder een vraag te stellen</strong>.</p>

<svg viewBox="0 0 1142 320" width="100%" style="max-height:320px;margin-top:10px" role="img" aria-label="Een bord met kolommen Backlog, Ready, In progress, Review en Done. Tussen Backlog en Ready staat een poort: de Definition of Ready. Vage issues blijven in de backlog, goede issues gaan door." font-family="Hanken Grotesk, sans-serif">
<title>De Definition of Ready als poort op het bord</title>
<g font-size="19" font-weight="700" fill="#111111" letter-spacing="1"><text x="0" y="22">BACKLOG</text><text x="330" y="22">READY</text><text x="560" y="22">IN PROGRESS</text><text x="790" y="22">REVIEW</text><text x="970" y="22">DONE</text></g>
<g fill="#F4F4F6"><rect x="0" y="34" width="250" height="250" rx="8"/><rect x="320" y="34" width="220" height="250" rx="8"/><rect x="550" y="34" width="220" height="250" rx="8"/><rect x="780" y="34" width="170" height="250" rx="8"/><rect x="960" y="34" width="182" height="250" rx="8"/></g>
<g fill="#FFFFFF" stroke="#B42318" stroke-width="2" stroke-dasharray="6 5"><rect x="12" y="46" width="226" height="56" rx="6"/><rect x="12" y="112" width="226" height="56" rx="6"/><rect x="12" y="178" width="226" height="56" rx="6"/></g>
<g font-size="19" fill="#111111"><text x="26" y="80">Reserveren maken</text><text x="26" y="146">Alles mooi maken</text><text x="26" y="212">Database + login</text></g>
<g font-size="17" font-weight="700" fill="#B42318"><text x="26" y="98">geen story</text><text x="26" y="164">niet testbaar</text><text x="26" y="230">te groot</text></g>
<g fill="#A6E22E"><rect x="332" y="46" width="196" height="56" rx="6"/><rect x="332" y="112" width="196" height="56" rx="6"/></g>
<g font-size="19" font-weight="700" fill="#111111"><text x="346" y="80">#4 Registreren</text><text x="346" y="146">#6 Spullen-overzicht</text></g>
<rect x="562" y="46" width="196" height="56" rx="6" fill="#FFFFFF" stroke="#76B800" stroke-width="2"/><text x="576" y="72" font-size="19" font-weight="700" fill="#111111">#5 Spullen toevoegen</text><text x="576" y="94" font-size="16" fill="#6B7280">Sam</text>
<rect x="262" y="34" width="46" height="250" rx="8" fill="#111111"/><text transform="translate(292 160) rotate(-90)" text-anchor="middle" font-size="22" font-weight="700" fill="#A6E22E" letter-spacing="2">READY?</text>
<path d="M240 264 L256 264 M250 258 L258 264 L250 270" stroke="#416900" stroke-width="3" fill="none"/>
<text x="285" y="312" text-anchor="middle" font-size="19" font-weight="700" fill="#416900">Definition of Ready</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">17</span></div>

Note: De Definition of Ready is de poort tussen "Backlog" en "Ready". Alleen issues die erdoor komen mogen opgepakt worden. De testvraag: kan een teamgenoot dit oppakken terwijl jij niet in de buurt bent? Zo nee, dan ontbreekt er iets. Dit voorkomt dat mensen halverwege bij je aankloppen met "wat bedoel je eigenlijk?" Tijd: 00:53–00:57.

---

<p class="kicker">Blok C · De checklist</p>

## Een issue is ready als dit erin staat

<ul class="check">
  <li class="fragment"><strong>Titel en user story:</strong> “Als … wil ik … zodat …”.</li>
  <li class="fragment"><strong>Bron en ontwerp:</strong> uit welk document komt het, en waar staat het scherm, moodboard of ERD?</li>
  <li class="fragment"><strong>Acceptatiecriteria:</strong> wanneer is het af? Concreet en testbaar.</li>
  <li class="fragment"><strong>Wat moet eerst?</strong> “Geblokkeerd door #…”. Plus <strong>grootte</strong> (S, M of L) en <strong>golf</strong>.</li>
  <li class="fragment"><strong>Label:</strong> <code>fundament</code> of <code>feature</code>.</li>
</ul>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">18</span></div>

Note: Dit is de lijst waarmee je elk issue toetst. Een golf is een groep issues die tegelijk gebouwd kan worden; die komt in blok D aan bod. Grootte: S = een paar uur, M = een halve tot hele dag, L = nog te groot, knip nog een keer. Tijd: 00:57–01:00.

---

<p class="kicker">Blok C · Eén template voor het hele team</p>

## Leg de structuur vast in een issue-template

```markdown [1-5|6-8|10-12|14-15]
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
- [ ] Gegeven …, als …, dan …

## Afhankelijkheden
Geblokkeerd door: #… · Grootte: S / M / L · Golf: fundament / 1 / 2
```

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">19</span></div>

Note: Loop met de pijltjes door de vier delen: eerst de kop (GitHub leest dit; tussen de twee streepjes-regels), dan de story met bron en ontwerp, dan de acceptatiecriteria, tot slot afhankelijkheden, grootte en golf. Eén template betekent dat iedereen issues op dezelfde manier schrijft. Wie het template vandaag nog niet heeft: dit is werkblok 2. Volgende slide (pijl omlaag): wat betekent "Gegeven, als, dan"? Tijd: 01:00–01:03.

--

<p class="kicker">Blok C · Acceptatiecriteria</p>

## Gegeven – Als – Dan: criteria die je kunt afvinken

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

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">20</span></div>

Note: Veel studenten schrijven criteria als "het werkt". Met Gegeven-Als-Dan dwing je jezelf een concrete situatie, een handeling en een resultaat te benoemen. Laat een student een eigen voorbeeld bedenken bij Buurtbieb: bijvoorbeeld inloggen met een fout wachtwoord.

--

<p class="kicker">Blok C · Waar zet je het?</p>

## Zet het template in je repo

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

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">21</span></div>

Note: Het bestand moet precies in .github/ISSUE_TEMPLATE/ staan en op de standaardbranch (main). Het voorbeeldbeeld toont de keuzepagina van een repo met meerdere templates; bij jullie staat daar "Feature". Tijd: 01:03.

---

<p class="kicker">Blok C · Voor en na</p>

## Van vage kreet naar ready issue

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
    <p style="margin-top:8px"><strong>Geblokkeerd door:</strong> #5, #6 · <strong>Grootte:</strong> M · <strong>Golf:</strong> 2</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">22</span></div>

Note: Laat eerst de linkerkant zien en vraag wat er mist. Onthul dan de rechterkant. Wijs de onderdelen aan: story, bron, criteria die je letterlijk kunt aanvinken, geblokkeerd door #5 (spullen toevoegen) en #6 (spullen-overzicht) omdat je pas kunt reserveren als er spullen zijn om te bekijken, en een grootte en golf. Met dit issue kan iemand beginnen zonder vragen.

---

<p class="kicker">Check-in · Is dit ready? · 3 minuten</p>

## Welk issue is ready? Wat mist er?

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

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">23</span></div>

Note: Denk-deel-herstem: stel de vraag, geef 1 minuut stilte, 1 minuut overleg met de buurman, dan klassikaal. Antwoord op de volgende slide.

--

<p class="kicker">Check-in · Antwoord</p>

## Alleen B is ready

<ul class="check">
  <li class="fragment"><strong>A</strong> mist een story en criteria die je kunt testen. “Mooi” kun je niet controleren. Schrijf op welke kleuren, lettertypes en afmetingen.</li>
  <li class="fragment"><strong>C</strong> is drie issues in één, dus te groot. Database, login en profiel zijn aparte taken.</li>
  <li class="fragment"><strong>B</strong> heeft story, criteria, bron, grootte en een afhankelijkheid.</li>
</ul>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">24</span></div>

Note: Koppel terug: C is "horizontaal en te groot", A is niet testbaar. B mag naar de Ready-kolom. Daarna volgt werkblok 2. Tijd: 01:03.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 2 · Issues ready maken · 25 minuten</p>
<h2 class="title title--sm" style="color:#fff">Schrijf de issues en controleer elkaars werk</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li style="color:#EDEDED">Zet het <strong style="color:#fff">issue-template</strong> in je repo: <code>.github/ISSUE_TEMPLATE/feature.md</code>.</li>
  <li style="color:#EDEDED">Knip jullie eisen in <strong style="color:#fff">verticale issues</strong> en schrijf ze uit met het template.</li>
  <li style="color:#EDEDED">Wissel van laptop. Toets elkaars issues aan de <strong style="color:#fff">Definition of Ready</strong> en vul aan wat mist.</li>
</ul>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="25:00" role="group" aria-label="Werk-timer 25 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">25:00</span><span class="t-label">Issues</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">25</span></div>

Note: Dit is het hart van de workshop. Streef niet naar alle issues, maar naar genoeg voor de eerste twee weken: ongeveer twee per teamlid plus het fundament. Loop rond en gebruik de drie testvragen: onafhankelijk, klein, testbaar. Pak studenten die in lagen knippen bij de kladden. Eventueel een korte pauze halverwege. Tijd: 01:03–01:28.

---

<p class="kicker">Blok D · Wat moet eerst?</p>

## Bouw eerst het fundament, met z’n allen en snel

<svg viewBox="0 0 1142 330" width="100%" style="max-height:330px;margin-top:14px" role="img" aria-label="Drie features (registreren, spullen toevoegen, spullen-overzicht) rusten op drie fundamentblokken: database-schema, layout en stijl, pagina-structuur." font-family="Hanken Grotesk, sans-serif">
<title>Features staan op het fundament</title>
<g fill="#F4F4F6" stroke="#D0D7DE" stroke-width="2"><rect x="0" y="0" width="360" height="86" rx="8"/><rect x="391" y="0" width="360" height="86" rx="8"/><rect x="782" y="0" width="360" height="86" rx="8"/></g>
<g font-size="25" font-weight="700" fill="#111111" text-anchor="middle"><text x="180" y="40">#4 Registreren</text><text x="571" y="40">#5 Spullen toevoegen</text><text x="962" y="40">#6 Spullen-overzicht</text></g>
<g font-size="19" fill="#6B7280" text-anchor="middle"><text x="180" y="68">daarna: per feature</text><text x="571" y="68">daarna: per feature</text><text x="962" y="68">daarna: per feature</text></g>
<g stroke="#111111" stroke-width="3" fill="none"><path d="M180 96 L180 132 M170 122 L180 134 L190 122"/><path d="M571 96 L571 132 M561 122 L571 134 L581 122"/><path d="M962 96 L962 132 M952 122 L962 134 L972 122"/></g>
<g fill="#416900"><rect x="0" y="144" width="360" height="130" rx="8"/><rect x="391" y="144" width="360" height="130" rx="8"/><rect x="782" y="144" width="360" height="130" rx="8"/></g>
<g font-size="26" font-weight="700" fill="#A6E22E" text-anchor="middle"><text x="180" y="190">#1 Database-schema</text><text x="571" y="190">#2 Layout &amp; stijl</text><text x="962" y="190">#3 Pagina-structuur</text></g>
<g font-size="20" fill="#FFFFFF" text-anchor="middle"><text x="180" y="226"><tspan>db.php + tabellen</tspan></text><text x="180" y="252">met testrijen</text><text x="571" y="226">header, footer en</text><text x="571" y="252">CSS-variabelen</text><text x="962" y="226">mappen, routing</text><text x="962" y="252">en naamafspraken</text></g>
<text x="0" y="316" font-size="23" font-weight="700" fill="#416900">Fundament = het enige “laag”-werk. Maximaal een dagdeel.</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">26</span></div>

Note: Dit is de enige plek waar een laag-issue goed is: het fundament, want iedereen heeft het nodig. Hou het klein, een dagdeel. Verdeel het fundament over het hele team zodat het snel klaar is (één doet de database, één de layout, één de structuur); daarna gaat iedereen naar een eigen feature. Valkuil: een fundament dat een week duurt; dan wacht iedereen weer. Tijd: 01:28–01:32.

---

<p class="kicker">Blok D · Eerst afspreken, dan bouwen</p>

## Spreek af waar jullie code elkaar raakt

<svg viewBox="0 0 1142 340" width="100%" style="max-height:340px;margin-top:14px" role="img" aria-label="Sam bouwt de lijstpagina met dummy-data. Noor schrijft de query erachter. In het midden staat hun afspraak: de functie getItems() geeft id, title en photo terug in items.php. Daarna koppelen ze het aan elkaar." font-family="Hanken Grotesk, sans-serif">
<title>Afspraak tussen twee developers</title>
<g><rect x="0" y="30" width="320" height="190" rx="8" fill="#F4F4F6"/><circle cx="46" cy="76" r="24" fill="#111111"/><text x="46" y="85" text-anchor="middle" font-size="24" font-weight="700" fill="#FFFFFF">S</text><text x="86" y="84" font-size="26" font-weight="700" fill="#111111">Sam</text><text x="24" y="136" font-size="22" fill="#424936">Bouwt de lijstpagina</text><text x="24" y="168" font-size="22" font-weight="700" fill="#111111">met dummy-data</text></g>
<g><rect x="822" y="30" width="320" height="190" rx="8" fill="#F4F4F6"/><circle cx="868" cy="76" r="24" fill="#111111"/><text x="868" y="85" text-anchor="middle" font-size="24" font-weight="700" fill="#FFFFFF">N</text><text x="908" y="84" font-size="26" font-weight="700" fill="#111111">Noor</text><text x="846" y="136" font-size="22" fill="#424936">Schrijft de query</text><text x="846" y="168" font-size="22" font-weight="700" fill="#111111">erachter</text></g>
<g class="fragment"><rect x="361" y="0" width="420" height="250" rx="8" fill="#A6E22E"/><text x="571" y="44" text-anchor="middle" font-size="22" font-weight="700" fill="#243A06" letter-spacing="2">DE AFSPRAAK</text><g font-size="23" fill="#111111"><text x="387" y="96">Functie: <tspan font-weight="700">getItems()</tspan></text><text x="387" y="138">Geeft terug: <tspan font-weight="700">id, title, photo</tspan></text><text x="387" y="180">Bestand: <tspan font-weight="700">items.php</tspan></text></g><g stroke="#111111" stroke-width="4" fill="none"><path d="M330 125 L355 125 M345 115 L357 125 L345 135"/><path d="M812 125 L787 125 M797 115 L785 125 L797 135"/></g></g>
<g class="fragment"><rect x="0" y="278" width="1142" height="52" rx="8" fill="#111111"/><text x="571" y="312" text-anchor="middle" font-size="25" font-weight="700" fill="#A6E22E">Daarna klik je het aan elkaar. Niemand heeft gewacht.</text></g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">27</span></div>

Note: Als twee issues aan elkaar raken, spreek dan af waar ze elkaar raken. Voorbeeld: "getItems() geeft een array terug met id, title en photo". Nu kan de ene persoon met een nep-array het scherm bouwen en de ander de echte query. Zo verdwijnt wachten. Zet de afspraak in de beschrijving van beide issues of in TEAM.md. Volgende slide (pijl omlaag): hoe dat er in PHP uitziet. Tijd: 01:32–01:35.

--

<p class="kicker">Blok D · Hoe ziet dat er in code uit?</p>

## Dezelfde functie, eerst nep en later echt

<div class="code-sm">

```php
// Sam, vandaag: nep-data, zelfde vorm als de afspraak
function getItems() {
  return [
    ['id' => 1, 'title' => 'Boormachine', 'photo' => 'boor.jpg'],
    ['id' => 2, 'title' => 'Ladder',      'photo' => 'ladder.jpg'],
  ];
}
```

```php
// Noor, later: de echte query, zelfde vorm
function getItems() {
  global $pdo;
  return $pdo->query('SELECT id, title, photo FROM items')->fetchAll();
}
```

</div>

<p class="lede">Het scherm van Sam hoeft niet te veranderen. Je vervangt alleen de functie.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">28</span></div>

Note: Laat zien dat het scherm niet merkt of de data nep of echt is, zolang de vorm (id, title, photo) klopt. Dat is de afspraak. Wie een andere databaseverbinding gebruikt dan $pdo past dat aan; het gaat om het principe.

---

<p class="kicker">Blok D · Wat moet eerst?</p>

## Zet issues in golven

<svg viewBox="0 0 1142 400" width="100%" style="max-height:400px;margin-top:6px" role="img" aria-label="Drie golven. Fundament met issues 1 tot 3. Golf 1 met 4 registreren, 5 spullen toevoegen en 6 spullen-overzicht. Golf 2 met 8 inloggen na 4, 7 reservering aanvragen na 5 en 6, en 9 spullen zoeken na 6." font-family="Hanken Grotesk, sans-serif">
<title>Afhankelijkheden in golven</title>
<defs><marker id="arrW" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#111111"/></marker></defs>
<g font-size="19" font-weight="700" fill="#416900" letter-spacing="1.5"><text x="0" y="22">FUNDAMENT</text><text x="420" y="22">GOLF 1 · TEGELIJK</text><text x="830" y="22">GOLF 2 · BOUWT VOORT</text></g>
<rect x="0" y="40" width="310" height="300" rx="8" fill="#A6E22E"/>
<g fill="#FFFFFF"><rect x="16" y="56" width="278" height="76" rx="6"/><rect x="16" y="150" width="278" height="76" rx="6"/><rect x="16" y="244" width="278" height="76" rx="6"/></g>
<g font-size="22" font-weight="700" fill="#111111"><text x="30" y="90">#1 Database</text><text x="30" y="184">#2 Layout</text><text x="30" y="278">#3 Structuur</text></g>
<g font-size="18" fill="#6B7280"><text x="30" y="114">M</text><text x="30" y="208">M</text><text x="30" y="302">S</text></g>
<path d="M312 190 L408 190" stroke="#111111" stroke-width="5" marker-end="url(#arrW)"/>
<g fill="#F4F4F6" stroke="#D0D7DE" stroke-width="2"><rect x="420" y="44" width="290" height="84" rx="8"/><rect x="420" y="150" width="290" height="84" rx="8"/><rect x="420" y="256" width="290" height="84" rx="8"/></g>
<g font-size="22" font-weight="700" fill="#111111"><text x="438" y="80">#4 Registreren</text><text x="438" y="186">#5 Spullen toevoegen</text><text x="438" y="292">#6 Spullen-overzicht</text></g>
<g font-size="18" fill="#6B7280"><text x="438" y="108">M</text><text x="438" y="214">M</text><text x="438" y="320">S</text></g>
<g class="fragment">
<g stroke="#111111" stroke-width="3" fill="none"><path d="M712 86 L818 86" marker-end="url(#arrW)"/><path d="M712 192 L818 192" marker-end="url(#arrW)"/><path d="M712 298 L818 298" marker-end="url(#arrW)"/><path d="M712 280 L818 214" marker-end="url(#arrW)"/></g>
<g fill="#FFFFFF" stroke="#416900" stroke-width="3"><rect x="830" y="44" width="312" height="84" rx="8"/><rect x="830" y="150" width="312" height="84" rx="8"/><rect x="830" y="256" width="312" height="84" rx="8"/></g>
<g font-size="22" font-weight="700" fill="#111111"><text x="848" y="80">#8 Inloggen</text><text x="848" y="186">#7 Reservering aanvragen</text><text x="848" y="292">#9 Spullen zoeken</text></g>
<g font-size="18" fill="#6B7280"><text x="848" y="108">S · na #4</text><text x="848" y="214">M · na #5 en #6</text><text x="848" y="320">M · na #6</text></g>
</g>
<text x="0" y="385" font-size="22" font-weight="700" fill="#111111">Alles in één kolom kan tegelijk. Daarna: golf 3, #10 Aanvraag goedkeuren (na #7).</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">29</span></div>

Note: Dit is de kaart van "wat moet eerst". Alles in een kolom kan tegelijk. Pas als de blokkerende issues uit de vorige golf klaar zijn begint de volgende. Het doel is dat in elke golf minstens zoveel issues staan als er developers zijn; zo niet, knip dan anders. In GitHub: schrijf "Geblokkeerd door #5" in de beschrijving (minimum), of gebruik sub-issues, het veld "Blocked by" of de velden Grootte en Golf in Projects. Tijd: 01:35–01:38.

---

<p class="kicker">Blok E · Verdelen</p>

## Verdeel per feature, niet per laag

<svg viewBox="0 0 1142 390" width="100%" style="max-height:390px;margin-top:8px" role="img" aria-label="Tijdlijn per laag: front-end en back-end wachten elk op elkaar. Tijdlijn per feature: twee developers bouwen elk een eigen feature van begin tot eind zonder wachten." font-family="Hanken Grotesk, sans-serif">
<title>Per laag versus per feature</title>
<defs><pattern id="hatchW" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#FDECEA"/><path d="M0 0 L0 10" stroke="#E8A29A" stroke-width="3"/></pattern></defs>
<text x="0" y="24" font-size="24" font-weight="700" fill="#111111">Per laag</text>
<g font-size="20" fill="#424936"><text x="0" y="68">Front-end</text><text x="0" y="128">Back-end</text></g>
<rect x="150" y="40" width="400" height="44" rx="6" fill="url(#hatchW)" stroke="#B42318" stroke-width="2"/><text x="350" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="#B42318">wacht op de back-end</text>
<rect x="550" y="40" width="592" height="44" rx="6" fill="#A6E22E"/><text x="846" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">bouwt alle schermen</text>
<rect x="150" y="100" width="400" height="44" rx="6" fill="#A6E22E"/><text x="350" y="128" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">bouwt database en PHP</text>
<rect x="550" y="100" width="592" height="44" rx="6" fill="url(#hatchW)" stroke="#B42318" stroke-width="2"/><text x="846" y="128" text-anchor="middle" font-size="19" font-weight="700" fill="#B42318">wacht op de schermen</text>
<g class="fragment">
<text x="0" y="214" font-size="24" font-weight="700" fill="#111111">Per feature</text>
<g font-size="20" fill="#424936"><text x="0" y="258">Sam</text><text x="0" y="318">Noor</text></g>
<rect x="150" y="230" width="500" height="44" rx="6" fill="#A6E22E"/><text x="400" y="258" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">Spullen toevoegen (scherm + PHP + tabel)</text>
<rect x="654" y="230" width="488" height="44" rx="6" fill="#76B800"/><text x="898" y="258" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">Spullen zoeken</text>
<rect x="150" y="290" width="400" height="44" rx="6" fill="#A6E22E"/><text x="350" y="318" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">Registreren</text>
<rect x="554" y="290" width="588" height="44" rx="6" fill="#76B800"/><text x="848" y="318" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">Inloggen</text>
<text x="0" y="376" font-size="23" font-weight="700" fill="#416900">Eén eigenaar per taartpunt: niemand wacht, iedereen leert alles.</text>
</g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">30</span></div>

Note: Veel teams delen "wie front-end, wie back-end". Dat voelt logisch maar zorgt voor wachten en voor mensen die maar de helft van het project begrijpen. Verdeel per feature: één eigenaar per verticaal stuk. Bij de individuele beoordeling is breed werk ook een voordeel. Tijd: 01:38–01:41.

---

<p class="kicker">Blok E · Vier verdeelregels</p>

## Zo blijft de verdeling eerlijk en zonder conflicten

<div class="rows">
  <div class="listrow fragment"><span class="n">1</span><div><h3>Eén issue tegelijk bezig</h3><p>Niemand heeft twee issues op “In progress”. Eerst afmaken, dan het volgende.</p></div></div>
  <div class="listrow fragment"><span class="n">2</span><div><h3>Eerlijke mix van S, M en L</h3><p>Niet één persoon met alle grote issues en een ander met alle kleine.</p></div></div>
  <div class="listrow fragment"><span class="n">3</span><div><h3>Niet tegelijk in hetzelfde bestand</h3><p>Raken twee issues dezelfde file? Geef ze aan één persoon of werk om de beurt.</p></div></div>
  <div class="listrow fragment"><span class="n">4</span><div><h3>Wissel tussen front-end en back-end</h3><p>Iedereen raakt beide kanten, zodat niemand een eilandje wordt.</p></div></div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">31</span></div>

Note: Regel 3 voorkomt de meeste merge-conflicten: kijk bij het verdelen welke bestanden elk issue gaat raken. Regel 1 is de WIP-limiet (work in progress) uit de eerdere les over het bord met te veel kaarten in "In progress". Regel 4 sluit aan bij de individuele beoordeling: de docent wil bij iedereen zowel front-end als back-end zien. Tijd: 01:41–01:43.

---

<p class="kicker">Blok E · GitHub Projects · Wie heeft wat?</p>

## Eén blik op het bord laat zien of de verdeling klopt

<figure class="img-auto" style="--img-w:100%;margin-top:14px">
<img src="assets/quickstart-projects-table-view.png" alt="Een GitHub Project in tabelweergave met kolommen Title, Assignees, Status, Labels en Notes. Twee items hebben een assignee, twee niet.">
<figcaption class="small" style="margin-top:6px">Tabelweergave met de kolom Assignees: twee issues hebben nog geen eigenaar. Beeld: GitHub Docs, CC BY 4.0.</figcaption>
</figure>

<div class="grid2" style="margin-top:14px">
  <div class="glr-card">
    <span class="k">Velden die je toevoegt</span>
    <p><strong>Status</strong>: Backlog · Ready · In progress · Review · Done</p>
    <p><strong>Grootte</strong>: S / M / L · <strong>Golf</strong>: fundament / 1 / 2</p>
  </div>
  <div class="glr-card glr-card--accent">
    <span class="k">View “per persoon”</span>
    <p>Kies <em>Group by → Assignees</em> in de tabel. Je ziet meteen: wie heeft te veel, wie niets, wie wacht?</p>
  </div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">32</span></div>

Note: Doe dit eventueel live voor in een voorbeeldproject. Voeg de velden Grootte en Golf toe via het plusje in de tabelkop. Maak een tweede view met Group by Assignees. Het beeld is een voorbeeld uit de GitHub-documentatie. Tijd: 01:43–01:45.

--

<p class="kicker">Blok E · GitHub Projects · Het bord</p>

## De kolom “Ready” is de belangrijkste

<div class="row" style="margin-top:10px;align-items:center">
<div class="col" style="flex:1 1 62%">
<figure class="img-auto" style="--img-w:100%">
<img src="assets/example-board.png" alt="Een GitHub Project in bordweergave met kolommen zoals Triage, Not Started, Planning en Building. Elke kolom bevat kaarten met issuetitels, labels en avatars van de toegewezen personen.">
<figcaption class="small" style="margin-top:6px">Bordweergave met kolommen. Beeld: GitHub Docs, CC BY 4.0.</figcaption>
</figure>
</div>
<div class="col" style="flex:1 1 38%">
<div class="rows" style="margin-top:0">
  <div class="listrow"><span class="n">1</span><div><h3>Ready</h3><p>Alleen issues die de Definition of Ready halen.</p></div></div>
  <div class="listrow"><span class="n">2</span><div><h3>In progress</h3><p>Maximaal één kaart per persoon.</p></div></div>
  <div class="listrow"><span class="n">3</span><div><h3>Review → Done</h3><p>Een teamgenoot kijkt mee voor het af is.</p></div></div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">33</span></div>

Note: Jullie bord heeft de kolommen Backlog, Ready, In progress, Review en Done; het voorbeeld heeft andere namen, maar het principe is gelijk. De kolom Ready is de belangrijkste: daar pakt iedereen uit. Tijd: 01:45.

---

<p class="kicker">Check-in · Teamopdracht · 5 minuten</p>

## Verdeel 9 issues over 3 personen

<div class="cards">
  <div class="glr-card glr-card--accent">
    <span class="k">Fundament</span>
    <p style="font-size:21px">#1 Database <em>(M)</em></p>
    <p style="font-size:21px">#2 Layout <em>(M)</em></p>
    <p style="font-size:21px">#3 Structuur <em>(S)</em></p>
  </div>
  <div class="glr-card">
    <span class="k">Golf 1 · tegelijk</span>
    <p style="font-size:21px">#4 Registreren <em>(M)</em></p>
    <p style="font-size:21px">#5 Spullen toevoegen <em>(M)</em></p>
    <p style="font-size:21px">#6 Spullen-overzicht <em>(S)</em></p>
  </div>
  <div class="glr-card">
    <span class="k">Golf 2 · bouwt voort</span>
    <p style="font-size:21px">#7 Reservering aanvragen <em>(M, na #5 en #6)</em></p>
    <p style="font-size:21px">#8 Inloggen <em>(S, na #4)</em></p>
    <p style="font-size:21px">#9 Spullen zoeken <em>(M, na #6)</em></p>
  </div>
</div>

<p class="body" style="margin-top:22px">Regels: <span class="pill">één tegelijk</span> <span class="pill">eerlijke mix S/M</span> <span class="pill">per feature</span> <span class="pill">niemand wacht</span></p>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">34</span></div>

Note: Teams van 3 wijzen binnen 5 minuten aan wie welk issue pakt. Laat daarna 2 teams hun verdeling zien. Antwoord op de volgende slide. Tijd: 01:45–01:50 (kort houden; werkblok 3 begint rond 01:46 als het krap wordt, dan alleen klassikaal bespreken).

--

<p class="kicker">Check-in · Een mogelijke verdeling</p>

## Iedereen heeft vanaf minuut één iets te doen

<svg viewBox="0 0 1142 300" width="100%" style="max-height:300px;margin-top:14px" role="img" aria-label="Verdeling over drie personen. Persoon A: 3 structuur, dan 5 spullen toevoegen, dan 7 reservering aanvragen. Persoon B: 2 layout, dan 6 spullen-overzicht, dan 9 spullen zoeken. Persoon C: 1 database, dan 4 registreren, dan 8 inloggen." font-family="Hanken Grotesk, sans-serif">
<title>Swimlanes per persoon</title>
<g font-size="19" font-weight="700" fill="#416900" letter-spacing="1.5"><text x="200" y="20">FUNDAMENT</text><text x="514" y="20">GOLF 1</text><text x="828" y="20">GOLF 2</text></g>
<g font-size="24" font-weight="700" fill="#111111"><text x="0" y="82">Persoon A</text><text x="0" y="176">Persoon B</text><text x="0" y="270">Persoon C</text></g>
<g fill="#A6E22E"><rect x="200" y="34" width="290" height="68" rx="8"/><rect x="200" y="128" width="290" height="68" rx="8"/><rect x="200" y="222" width="290" height="68" rx="8"/></g>
<g fill="#F4F4F6" stroke="#D0D7DE" stroke-width="2"><rect x="514" y="34" width="290" height="68" rx="8"/><rect x="514" y="128" width="290" height="68" rx="8"/><rect x="514" y="222" width="290" height="68" rx="8"/></g>
<g fill="#FFFFFF" stroke="#416900" stroke-width="3"><rect x="828" y="34" width="314" height="68" rx="8"/><rect x="828" y="128" width="314" height="68" rx="8"/><rect x="828" y="222" width="314" height="68" rx="8"/></g>
<g font-size="22" font-weight="700" fill="#111111"><text x="218" y="66">#3 Structuur</text><text x="532" y="66">#5 Spullen toevoegen</text><text x="846" y="66">#7 Reservering aanvragen</text><text x="218" y="160">#2 Layout</text><text x="532" y="160">#6 Spullen-overzicht</text><text x="846" y="160">#9 Spullen zoeken</text><text x="218" y="254">#1 Database</text><text x="532" y="254">#4 Registreren</text><text x="846" y="254">#8 Inloggen</text></g>
<g font-size="18" fill="#243A06"><text x="218" y="90">S</text><text x="218" y="184">M</text><text x="218" y="278">M</text></g>
<g font-size="18" fill="#6B7280"><text x="532" y="90">M</text><text x="532" y="184">S</text><text x="532" y="278">M</text><text x="846" y="90">M · na #5 en #6</text><text x="846" y="184">M · na #6</text><text x="846" y="278">S · na #4</text></g>
</svg>

<p class="body" style="margin-top:12px">Ieder heeft S + M + M, een eigen feature-lijn en een bekende volgorde. Wie vroeg klaar is, helpt een ander. Daarna: #10 Aanvraag goedkeuren.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">35</span></div>

Note: Er zijn meer goede verdelingen. Controle: in het fundament start iedereen tegelijk. In golf 1 is niemand afhankelijk van een ander. Pas in golf 2 is er een volgorde (#7 wacht op #5 en #6), en die is van tevoren bekend. Wie met een S-issue vroeg klaar is, helpt een teamgenoot of pakt alvast het volgende Ready-issue. Sluit af: nu doen jullie dit voor jullie eigen project. Tijd: 01:46.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 3 · Wat moet eerst? En wie pakt wat? · 10 minuten</p>
<h2 class="title title--sm" style="color:#fff">Zet issues in golven en wijs ze toe</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 58%">
<ul class="check">
  <li style="color:#EDEDED">Verdeel de <strong style="color:#fff">fundament-issues</strong> over het hele team.</li>
  <li style="color:#EDEDED">Zet bij elk issue <strong style="color:#fff">grootte en golf</strong>. Noteer wat door wat wordt geblokkeerd.</li>
  <li style="color:#EDEDED">Verdeel <strong style="color:#fff">per feature</strong> met de vier regels en maak de view “per persoon”.</li>
</ul>
</div>
<div class="col" style="flex:1 1 42%;align-items:center">
<div class="timer" data-timer="10:00" role="group" aria-label="Werk-timer 10 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">10:00</span><span class="t-label">Verdelen</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">36</span></div>

Note: Teams moeten consequent zijn: één persoon mag niet alle fundament-issues pakken. Kijk of elk teamlid minstens één issue "In progress" heeft en één in de Ready-kolom. Tijd: 01:46–01:56.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Exit-ticket · Laat je bord zien</p>
<h2 class="title title--sm" style="color:#fff">Niemand verlaat het lokaal zonder deze vijf vinkjes</h2>

<ul class="check">
  <li style="color:#EDEDED">Minstens één <strong style="color:#fff">fundament-issue</strong> staat op “In progress”.</li>
  <li style="color:#EDEDED">Elk teamlid heeft <strong style="color:#fff">één issue In progress</strong> en <strong style="color:#fff">één Ready</strong> klaarstaan.</li>
  <li style="color:#EDEDED">Elk issue heeft een <strong style="color:#fff">bron</strong> en <strong style="color:#fff">acceptatiecriteria</strong>.</li>
  <li style="color:#EDEDED">Wat door wat geblokkeerd wordt staat in de beschrijving (<strong style="color:#fff">Geblokkeerd door</strong>).</li>
  <li style="color:#EDEDED">Het bord heeft een view <strong style="color:#fff">per persoon</strong>.</li>
</ul>

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">37</span></div>

Note: Prestatie beoordelen. Loop langs de teams en bekijk het bord op het scherm. Dit is niet beoordeeld, maar wel verplicht; teams die niet klaar zijn maken het af voor de volgende les. Tijd: 01:56–01:59.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar"></div>
<p class="kicker kicker--lime">Afronding · Onthoud dit</p>

## Van ontwerp naar parallel bouwen, in vier stappen

<div class="cards">
  <div class="glr-card">
    <span class="k">1</span>
    <h3>Oogsten</h3>
    <p>Elke bevinding wordt een testbare eis, met bron.</p>
  </div>
  <div class="glr-card">
    <span class="k">2</span>
    <h3>Knippen</h3>
    <p>In taartpunten: onafhankelijk, klein, testbaar.</p>
  </div>
  <div class="glr-card">
    <span class="k">3</span>
    <h3>Ready maken</h3>
    <p>Pas als de checklist klopt mag iemand beginnen.</p>
  </div>
  <div class="glr-card glr-card--accent">
    <span class="k">4</span>
    <h3>Verdelen</h3>
    <p>Fundament samen, daarna per feature in golven.</p>
  </div>
</div>

**Volgende les:** iedereen pakt het eerste Ready-issue, maakt een feature-branch en bouwt. Zonder te wachten.

<div class="footer"><span>Beroeps 2 · Van design naar issues</span><span class="num">38</span></div>

Note: Retentie en transfer. Loop de vier stappen langs en koppel terug aan de leerdoelen A t/m D. Transfervraag: bij welk volgend project ga je dit weer gebruiken? Vervolgstap is concreet: volgende les claimt iedereen het eerste Ready-issue, maakt een feature-branch en bouwt. Tijd: 01:59–02:00.
