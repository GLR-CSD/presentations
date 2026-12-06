<!-- frontmatter
title: "Van design naar issues — Les 3: Fundament, golven en parallel verdelen"
cohort: "2026-2027"
leerjaar: 2
module: 2
periode: 1
auteur: "Docententeam CSD"
tags: ["Beroeps", "Agile", "GitHub Projects", "Issues", "Afhankelijkheden", "Golven", "Teamwork", "Parallel bouwen"]
-->

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:150px"></div>
<p class="kicker kicker--lime">Beroeps 2 · Les 3 van 3 · 60 min</p>
<h1 class="title title--xl" style="color:#fff">Van ready backlog naar een team dat tegelijk bouwt</h1>
<p class="lede" style="color:#EDEDED;font-size:30px">Jullie issues zijn ready. Vandaag bepaal je wat eerst moet en wie wat pakt, zodat niemand zit te wachten.</p>
<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">01</span></div>

Note: Welkom bij les 3 van 3. Teams zitten klaar met hun GitHub-repo, hun GitHub Project en de Ready-issues uit les 2. Les 3 gaat over stap 4 van de route: Verdelen. Daarna gaan teams in de aansluitende projectwerktijd direct bouwen. Tijdlijn: 00:00–05:00 opening, terugblik, leerdoel en route · 05:00–22:00 blok D en E (fundament, golven, code-afspraak, per feature verdelen, vier regels) · 22:00–27:00 GitHub Projects (tabel en bord) · 27:00–34:00 check-in teamopdracht en uitwerking · 34:00–50:00 werkblok 3 (bord inrichten en verdelen) · 50:00–58:00 exit-ticket · 58:00–60:00 afronding en start bouwen. Alle slides zijn ingepland, ook de verticale. Tijd: 00:00–01:00.

---

<p class="kicker">Herkenbaar? · Terugblik les 2</p>

## Ready issues zonder verdeling geven nog steeds wachten en dubbel werk

<svg viewBox="0 0 1142 300" width="100%" style="max-height:300px;margin-top:14px" role="img" aria-label="Drie problemen ondanks ready issues: Sam pakt issue 7 maar issue 6 bestaat nog niet, Noor en Daan bewerken allebei hetzelfde bestand items.php en veroorzaken een merge-conflict, en niemand weet wie wat doet." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Ready issues zonder verdeling: wachten, merge-conflict, onduidelijkheid</title>
<g><rect x="0" y="0" width="360" height="170" rx="0" fill="#F4F4F6"/><circle cx="40" cy="42" r="22" fill="#111111"/><text x="40" y="50" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF">S</text><text x="82" y="50" font-size="24" font-weight="700" fill="#111111">Sam</text><text x="22" y="100" font-size="22" fill="#424936">Pakt #7 Reservering,</text><text x="22" y="132" font-size="22" font-weight="700" fill="#111111">maar #6 bestaat nog niet</text></g>
<g><rect x="391" y="0" width="360" height="170" rx="0" fill="#F4F4F6"/><circle cx="431" cy="42" r="22" fill="#111111"/><text x="431" y="50" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF">N</text><circle cx="475" cy="42" r="22" fill="#111111"/><text x="475" y="50" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF">D</text><text x="413" y="100" font-size="22" fill="#424936">Bewerken allebei</text><text x="413" y="132" font-size="22" font-weight="700" fill="#111111">hetzelfde bestand</text></g>
<g><rect x="782" y="0" width="360" height="170" rx="0" fill="#F4F4F6"/><text x="804" y="50" font-size="40" font-weight="700" fill="#4B5563">?</text><text x="804" y="100" font-size="22" fill="#424936">Niemand weet</text><text x="804" y="132" font-size="22" font-weight="700" fill="#111111">wie wat doet</text></g>
<g class="fragment"><text x="180" y="220" text-anchor="middle" font-size="24" font-weight="700" fill="#B42318">1 · Wachten</text></g>
<g class="fragment"><text x="571" y="220" text-anchor="middle" font-size="24" font-weight="700" fill="#B42318">2 · Merge-conflict</text></g>
<g class="fragment"><text x="962" y="220" text-anchor="middle" font-size="24" font-weight="700" fill="#B42318">3 · Dubbel werk of niets</text></g>
<text x="0" y="278" font-size="23" font-weight="700" fill="#416900">Ready is niet genoeg: je hebt ook een volgorde en een eigenaar nodig.</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">02</span></div>

Note: Terugblik op les 2: jullie hebben nu mooie Ready-issues met bron, criteria en grootte. Vraag: wat kan er nog misgaan als drie mensen tegelijk beginnen? Laat 2 studenten reageren. Onthul daarna de drie gevolgen één voor één (3 klikken): wachten, merge-conflict, dubbel werk of niets. Conclusie: Ready is niet genoeg. Vandaag voegen we volgorde en eigenaren toe. Tijd: 01:00–03:00.

---

<p class="kicker">Leerdoelen · Les 3</p>

## Aan het einde van deze les kun je …

<div class="rows">
  <div class="listrow"><span class="n">D</span><div><h3>zien wat eerst moet en het werk zo verdelen dat niemand wacht</h3><p>Fundament eerst, daarna per feature in golven.</p></div></div>
</div>

<p class="small" style="margin-top:22px"><strong>A + B:</strong> les 1 · <strong>C:</strong> les 2 · <strong>Hierna:</strong> direct bouwen in de projectwerktijd.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">03</span></div>

Note: Eén leerdoel vandaag: D. Aan het eind controleren we met een exit-ticket aan jullie eigen bord of het gehaald is. Daarna begint het bouwen, in de aansluitende projectwerktijd. Tijd: 03:00–04:00.

---

<p class="kicker">Waar zitten we · De route in vijf stappen</p>

## Vandaag verdeel je het werk; direct daarna start het bouwen

<svg viewBox="0 0 1142 250" width="100%" style="max-height:250px;margin-top:20px" role="img" aria-label="Route in vijf stappen: oogsten en knippen deed je in les 1, ready maken in les 2, verdelen doe je vandaag in les 3 en bouwen start straks in de projectwerktijd." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Route: oogsten, knippen, ready maken, verdelen, bouwen</title>
<g><rect x="0" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="18" y="82" font-size="30" font-weight="700" fill="#4B5563">✓ 1</text><text x="18" y="114" font-size="26" font-weight="700" fill="#111111">Oogsten</text><text x="18" y="143" font-size="19" fill="#4B5563">Eisen uit je docs</text></g>
<g><rect x="235" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="253" y="82" font-size="30" font-weight="700" fill="#4B5563">✓ 2</text><text x="253" y="114" font-size="26" font-weight="700" fill="#111111">Knippen</text><text x="253" y="143" font-size="19" fill="#4B5563">Kleine issues</text></g>
<g><rect x="470" y="30" width="202" height="130" rx="0" fill="#F4F4F6"/><text x="488" y="82" font-size="30" font-weight="700" fill="#4B5563">✓ 3</text><text x="488" y="114" font-size="26" font-weight="700" fill="#111111">Ready maken</text><text x="488" y="143" font-size="19" fill="#4B5563">Klaar om te bouwen</text></g>
<g><rect x="705" y="30" width="202" height="130" rx="0" fill="#8FE507"/><text x="723" y="82" font-size="30" font-weight="700" fill="#111111">4</text><text x="723" y="114" font-size="26" font-weight="700" fill="#111111">Verdelen</text><text x="723" y="143" font-size="19" fill="#243A06">Iedereen eigen werk</text></g>
<g><rect x="940" y="30" width="202" height="130" rx="0" fill="#FFFFFF" stroke="#6B7280" stroke-width="2" stroke-dasharray="8 6"/><text x="958" y="82" font-size="30" font-weight="700" fill="#4B5563">5</text><text x="958" y="114" font-size="26" font-weight="700" fill="#4B5563">Bouwen</text><text x="958" y="143" font-size="19" fill="#4B5563">Branch, code, PR</text></g>
<g stroke="#111111" stroke-width="3" fill="none"><path d="M208 95 L229 95 L222 88 M229 95 L222 102"/><path d="M443 95 L464 95 L457 88 M464 95 L457 102"/><path d="M678 95 L699 95 L692 88 M699 95 L692 102"/><path d="M913 95 L934 95 L927 88 M934 95 L927 102"/></g>
<path d="M0 195 L437 195" stroke="#6B7280" stroke-width="5"/><text x="0" y="232" font-size="22" font-weight="700" fill="#4B5563">Les 1</text>
<path d="M470 195 L672 195" stroke="#6B7280" stroke-width="5"/><text x="470" y="232" font-size="22" font-weight="700" fill="#4B5563">Les 2</text>
<path d="M705 195 L907 195" stroke="#416900" stroke-width="5"/><text x="705" y="232" font-size="22" font-weight="700" fill="#416900">Vandaag · Les 3</text>
<path d="M940 195 L1142 195" stroke="#6B7280" stroke-width="5" stroke-dasharray="8 6"/><text x="940" y="232" font-size="22" font-weight="700" fill="#4B5563">Straks: project</text>
</svg>

<p class="lede">Na vandaag weet iedereen wat hij of zij als eerste bouwt.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">04</span></div>

Note: Route herhalen: stap 1 tot en met 3 zijn gedaan. Vandaag stap 4, Verdelen. Stap 5, Bouwen op een feature-branch, begint straks in de projectwerktijd: die starttijd is dus geen losse les, maar direct na deze les. Tijd: 04:00–05:00.

---

<p class="kicker">Blok D · Wat moet eerst?</p>

## Bouw eerst het fundament, met z’n allen en snel

<svg viewBox="0 0 1142 330" width="100%" style="max-height:330px;margin-top:14px" role="img" aria-label="Drie features (registreren, spullen toevoegen, spullen-overzicht) rusten op drie fundamentblokken: database-schema, layout en stijl, pagina-structuur." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Features staan op het fundament</title>
<g fill="#F4F4F6" stroke="#D0D7DE" stroke-width="2"><rect x="0" y="0" width="360" height="86" rx="0"/><rect x="391" y="0" width="360" height="86" rx="0"/><rect x="782" y="0" width="360" height="86" rx="0"/></g>
<g font-size="25" font-weight="700" fill="#111111" text-anchor="middle"><text x="180" y="40">#4 Registreren</text><text x="571" y="40">#5 Spullen toevoegen</text><text x="962" y="40">#6 Spullen-overzicht</text></g>
<g font-size="19" fill="#4B5563" text-anchor="middle"><text x="180" y="68">daarna: per feature</text><text x="571" y="68">daarna: per feature</text><text x="962" y="68">daarna: per feature</text></g>
<g stroke="#111111" stroke-width="3" fill="none"><path d="M180 96 L180 132 M170 122 L180 134 L190 122"/><path d="M571 96 L571 132 M561 122 L571 134 L581 122"/><path d="M962 96 L962 132 M952 122 L962 134 L972 122"/></g>
<g fill="#416900"><rect x="0" y="144" width="360" height="130" rx="0"/><rect x="391" y="144" width="360" height="130" rx="0"/><rect x="782" y="144" width="360" height="130" rx="0"/></g>
<g font-size="26" font-weight="700" fill="#8FE507" text-anchor="middle"><text x="180" y="190">#1 Database-schema</text><text x="571" y="190">#2 Layout &amp; stijl</text><text x="962" y="190">#3 Pagina-structuur</text></g>
<g font-size="20" fill="#FFFFFF" text-anchor="middle"><text x="180" y="226">db.php + tabellen</text><text x="180" y="252">met testrijen</text><text x="571" y="226">header, footer en</text><text x="571" y="252">CSS-variabelen</text><text x="962" y="226">mappen, routing</text><text x="962" y="252">en naamafspraken</text></g>
<text x="0" y="316" font-size="23" font-weight="700" fill="#416900">Fundament = het enige “laag”-werk. Maximaal een dagdeel.</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">05</span></div>

Note: Dit is de enige plek waar een laag-issue goed is: het fundament, want iedereen heeft het nodig. Hou het klein, maximaal één dagdeel met het hele team. Verdeel het fundament over het hele team zodat het snel klaar is (één doet de database, één de layout, één de structuur); daarna gaat iedereen naar een eigen feature. Voeg aan deze issues het label fundament toe. Valkuil: een fundament dat een week duurt; dan wacht iedereen weer. Tijd: 05:00–08:30.

---

<p class="kicker">Blok D · Wat kan tegelijk?</p>

## Golven tonen welke issues tegelijk kunnen

<svg viewBox="0 0 1142 400" width="100%" style="max-height:400px;margin-top:6px" role="img" aria-label="Drie golven. Fundament met issues 1 tot 3. Golf 1 met 4 registreren, 5 spullen toevoegen en 6 spullen-overzicht. Golf 2 met 8 inloggen na 4, 7 reservering aanvragen na 5 en 6, en 9 spullen zoeken na 6." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Afhankelijkheden in golven</title>
<defs><marker id="arrW" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#111111"/></marker></defs>
<g font-size="19" font-weight="700" fill="#416900" letter-spacing="1.5"><text x="0" y="22">FUNDAMENT</text><text x="420" y="22">GOLF 1 · TEGELIJK</text><text x="830" y="22">GOLF 2 · BOUWT VOORT</text></g>
<rect x="0" y="40" width="310" height="300" rx="0" fill="#8FE507"/>
<g fill="#FFFFFF"><rect x="16" y="56" width="278" height="76" rx="0"/><rect x="16" y="150" width="278" height="76" rx="0"/><rect x="16" y="244" width="278" height="76" rx="0"/></g>
<g font-size="22" font-weight="700" fill="#111111"><text x="30" y="90">#1 Database</text><text x="30" y="184">#2 Layout</text><text x="30" y="278">#3 Structuur</text></g>
<g font-size="18" fill="#4B5563"><text x="30" y="114">M</text><text x="30" y="208">M</text><text x="30" y="302">S</text></g>
<path d="M312 190 L408 190" stroke="#111111" stroke-width="5" marker-end="url(#arrW)"/>
<g fill="#F4F4F6" stroke="#D0D7DE" stroke-width="2"><rect x="420" y="44" width="290" height="84" rx="0"/><rect x="420" y="150" width="290" height="84" rx="0"/><rect x="420" y="256" width="290" height="84" rx="0"/></g>
<g font-size="22" font-weight="700" fill="#111111"><text x="438" y="80">#4 Registreren</text><text x="438" y="186">#5 Spullen toevoegen</text><text x="438" y="292">#6 Spullen-overzicht</text></g>
<g font-size="18" fill="#4B5563"><text x="438" y="108">M</text><text x="438" y="214">M</text><text x="438" y="320">S</text></g>
<g class="fragment">
<g stroke="#111111" stroke-width="3" fill="none"><path d="M712 86 L818 86" marker-end="url(#arrW)"/><path d="M712 192 L818 192" marker-end="url(#arrW)"/><path d="M712 298 L818 298" marker-end="url(#arrW)"/><path d="M712 280 L818 214" marker-end="url(#arrW)"/></g>
<g fill="#FFFFFF" stroke="#416900" stroke-width="3"><rect x="830" y="44" width="312" height="84" rx="0"/><rect x="830" y="150" width="312" height="84" rx="0"/><rect x="830" y="256" width="312" height="84" rx="0"/></g>
<g font-size="22" font-weight="700" fill="#111111"><text x="848" y="80">#8 Inloggen</text><text x="848" y="186">#7 Reservering aanvragen</text><text x="848" y="292">#9 Spullen zoeken</text></g>
<g font-size="18" fill="#4B5563"><text x="848" y="108">S · na #4</text><text x="848" y="214">M · na #5 en #6</text><text x="848" y="320">M · na #6</text></g>
</g>
<text x="0" y="385" font-size="22" font-weight="700" fill="#111111">Alles in één kolom kan tegelijk. Daarna: golf 3, #10 Aanvraag goedkeuren (na #7).</text>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">06</span></div>

Note: Hier komt het woord Golf voor het eerst terug: een golf is een groep issues die tegelijk gebouwd kan worden. Alles in een kolom kan tegelijk. Pas als de blokkerende issues uit de vorige golf klaar zijn begint de volgende. Het doel is dat in elke golf minstens zoveel issues staan als er developers zijn; zo niet, knip dan anders. In GitHub schrijf je "Geblokkeerd door #5" in de beschrijving (minimum), en gebruik je de velden Grootte en Golf in Projects (dat doen we zo meteen). Brugvraag naar de volgende slide: #7 Reservering aanvragen hangt af van #6 Spullen-overzicht. Moet Sam dan duimendraaien tot Noor helemaal klaar is? Tijd: 08:30–12:00.

---

<p class="kicker">Blok D · Eerst afspreken, dan bouwen</p>

## Spreek af waar twee features elkaar raken, dan wacht niemand

<svg viewBox="0 0 1142 340" width="100%" style="max-height:340px;margin-top:14px" role="img" aria-label="Noor bouwt feature 6, spullen-overzicht, met scherm, PHP en tabel. Sam bouwt feature 7, reservering aanvragen, ook met scherm, PHP en tabel. In het midden staat hun afspraak: de functie getItems() geeft id, title en photo terug, in items.php, van Noor. Twee hele features, één gedeelde functie." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Afspraak tussen twee features</title>
<g><rect x="0" y="30" width="320" height="190" rx="0" fill="#F4F4F6"/><circle cx="46" cy="76" r="24" fill="#111111"/><text x="46" y="85" text-anchor="middle" font-size="24" font-weight="700" fill="#FFFFFF">N</text><text x="86" y="84" font-size="26" font-weight="700" fill="#111111">Noor</text><text x="24" y="136" font-size="21" font-weight="700" fill="#111111">#6 Spullen-overzicht</text><text x="24" y="168" font-size="20" fill="#424936">scherm + PHP + tabel</text></g>
<g><rect x="822" y="30" width="320" height="190" rx="0" fill="#F4F4F6"/><circle cx="868" cy="76" r="24" fill="#111111"/><text x="868" y="85" text-anchor="middle" font-size="24" font-weight="700" fill="#FFFFFF">S</text><text x="908" y="84" font-size="26" font-weight="700" fill="#111111">Sam</text><text x="846" y="136" font-size="21" font-weight="700" fill="#111111">#7 Reservering aanvragen</text><text x="846" y="168" font-size="20" fill="#424936">scherm + PHP + tabel</text></g>
<g class="fragment"><rect x="361" y="0" width="420" height="250" rx="0" fill="#8FE507"/><text x="571" y="44" text-anchor="middle" font-size="22" font-weight="700" fill="#243A06" letter-spacing="2">DE AFSPRAAK</text><g font-size="22" fill="#111111"><text x="381" y="96">Functie: <tspan font-weight="700">getItems()</tspan></text><text x="381" y="138">Geeft: <tspan font-weight="700">id, title, photo</tspan></text><text x="381" y="180">Bestand: <tspan font-weight="700">items.php</tspan></text><text x="381" y="222" font-size="20">Eigenaar: Noor</text></g><g stroke="#111111" stroke-width="4" fill="none"><path d="M330 125 L355 125 M345 115 L357 125 L345 135"/><path d="M812 125 L787 125 M797 115 L785 125 L797 135"/></g></g>
<g class="fragment"><rect x="0" y="278" width="1142" height="52" rx="0" fill="#111111"/><text x="571" y="312" text-anchor="middle" font-size="25" font-weight="700" fill="#8FE507">Twee hele features, één gedeelde functie. Niemand wacht.</text></g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">07</span></div>

Note: Antwoord op de brugvraag: nee, Sam hoeft niet te wachten. Noor en Sam bouwen elk een hele feature, met scherm, PHP en tabel; dat is verticaal werken, niet per laag. Hun features raken elkaar op één punt: Sams keuzelijst met spullen roept getItems() aan, en getItems() hoort bij Noors #6. Spreek daarom af waar ze elkaar raken: functienaam, wat hij teruggeeft en in welk bestand. Zet de afspraak in de beschrijving van beide issues of in TEAM.md. Volgende slide (pijl omlaag): hoe dat er in PHP uitziet. Tijd: 12:00–14:30.

---

<p class="kicker">Blok D · Hoe ziet dat er in code uit?</p>

## Eerst een stub op main, later de echte query: Sams scherm verandert niet

<div class="row" style="margin-top:4px;align-items:flex-start">
<div class="col" style="flex:1 1 60%">
<div class="code-sm">

```php
// Noor, minuut 5: stub in items.php op main
function getItems() {
  return [
    ['id' => 1, 'title' => 'Ladder',
     'photo' => 'ladder.jpg'],
  ];
}
```

```php
// Noor, later in haar branch voor #6: echte query
function getItems() {
  return $pdo->query(
    'SELECT id, title, photo FROM items'
  )->fetchAll();
}
```

</div>
</div>
<div class="col" style="flex:1 1 40%">
<div class="code-sm">

```php
// Sam, in reserveren.php
foreach (getItems() as $item) {
  echo $item['title'];
}
```

</div>
<p class="lede" style="margin-top:14px">Sam raakt <code>items.php</code> niet aan: geen merge-conflict. Zijn scherm verandert niet als de stub vervangen wordt.</p>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">08</span></div>

Note: Laat zien dat het scherm van Sam niet merkt of de data nep of echt is, zolang de vorm (id, title, photo) klopt. Dat is de afspraak. Noor zet in de eerste minuten de stub op main, zodat Sam direct kan bouwen; later vervangt ze die in haar eigen branch voor #6 door de echte query en merget die. Sam raakt items.php niet aan; dat sluit aan op verdeelregel 3 (niet tegelijk in hetzelfde bestand). Wie een andere databaseverbinding gebruikt dan $pdo past dat aan; het gaat om het principe. Tijd: 14:30–17:00.

---

<p class="kicker">Blok E · Verdelen</p>

## Verdeel per feature, niet per laag

<svg viewBox="0 0 1142 390" width="100%" style="max-height:390px;margin-top:8px" role="img" aria-label="Tijdlijn per laag: front-end en back-end wachten elk op elkaar. Tijdlijn per feature: Sam bouwt eerst nummer 4 registreren en daarna nummer 7 reservering aanvragen, Noor bouwt eerst nummer 6 spullen-overzicht en daarna nummer 9 spullen zoeken, allebei van begin tot eind zonder wachten." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Per laag versus per feature</title>
<text x="0" y="24" font-size="24" font-weight="700" fill="#111111">Per laag</text>
<g font-size="20" fill="#424936"><text x="0" y="68">Front-end</text><text x="0" y="128">Back-end</text></g>
<rect x="150" y="40" width="400" height="44" rx="0" fill="#FDECEA" stroke="#B42318" stroke-width="2" stroke-dasharray="6 5"/><text x="350" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="#B42318">wacht op de back-end</text>
<rect x="550" y="40" width="592" height="44" rx="0" fill="#8FE507"/><text x="846" y="68" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">bouwt alle schermen</text>
<rect x="150" y="100" width="400" height="44" rx="0" fill="#8FE507"/><text x="350" y="128" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">bouwt database en PHP</text>
<rect x="550" y="100" width="592" height="44" rx="0" fill="#FDECEA" stroke="#B42318" stroke-width="2" stroke-dasharray="6 5"/><text x="846" y="128" text-anchor="middle" font-size="19" font-weight="700" fill="#B42318">wacht op de schermen</text>
<g class="fragment">
<text x="0" y="214" font-size="24" font-weight="700" fill="#111111">Per feature</text>
<g font-size="20" fill="#424936"><text x="0" y="258">Sam</text><text x="0" y="318">Noor</text></g>
<rect x="150" y="230" width="500" height="44" rx="0" fill="#8FE507"/><text x="400" y="258" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">#4 Registreren (scherm + PHP + tabel)</text>
<rect x="654" y="230" width="488" height="44" rx="0" fill="#E9F9C7" stroke="#416900" stroke-width="2"/><text x="898" y="258" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">#7 Reservering aanvragen</text>
<rect x="150" y="290" width="400" height="44" rx="0" fill="#8FE507"/><text x="350" y="318" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">#6 Spullen-overzicht</text>
<rect x="554" y="290" width="588" height="44" rx="0" fill="#E9F9C7" stroke="#416900" stroke-width="2"/><text x="848" y="318" text-anchor="middle" font-size="19" font-weight="700" fill="#111111">#9 Spullen zoeken</text>
<text x="0" y="376" font-size="23" font-weight="700" fill="#416900">Eén eigenaar per taartpunt: niemand wacht, iedereen leert alles.</text>
</g>
</svg>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">09</span></div>

Note: Veel teams delen "wie front-end, wie back-end". Dat voelt logisch maar zorgt voor wachten en voor mensen die maar de helft van het project begrijpen. Verdeel per feature: één eigenaar per verticaal stuk, dus scherm, PHP en tabel van dezelfde persoon. Dit is dezelfde Sam en Noor als op de vorige slides. Bij de individuele beoordeling is breed werk ook een voordeel. Eén klik toont de onderste helft. Tijd: 17:00–19:30.

---

<p class="kicker">Blok E · Vier verdeelregels</p>

## Vier verdeelregels houden het eerlijk en zonder conflicten

<div class="rows">
  <div class="listrow fragment"><span class="n">1</span><div><h3>Eén issue tegelijk bezig</h3><p>Niemand heeft twee issues op “In progress”. Eerst afmaken, dan het volgende.</p></div></div>
  <div class="listrow fragment"><span class="n">2</span><div><h3>Eerlijke mix van S, M en L</h3><p>Niet één persoon met alle grote issues en een ander met alle kleine.</p></div></div>
  <div class="listrow fragment"><span class="n">3</span><div><h3>Niet tegelijk in hetzelfde bestand</h3><p>Raken twee issues dezelfde file? Geef ze aan één persoon of werk om de beurt.</p></div></div>
  <div class="listrow fragment"><span class="n">4</span><div><h3>Wissel tussen front-end en back-end</h3><p>Iedereen raakt beide kanten, zodat niemand een eilandje wordt.</p></div></div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">10</span></div>

Note: Regel 3 voorkomt de meeste merge-conflicten: kijk bij het verdelen welke bestanden elk issue gaat raken, zoals items.php bij Noor en Sam. Regel 1 is de WIP-limiet (work in progress). Regel 4 sluit aan bij de individuele beoordeling: de docent wil bij iedereen zowel front-end als back-end zien. Onthul de vier regels één voor één (4 klikken). Tijd: 19:30–22:00.

---

<p class="kicker">Blok E · GitHub Projects · Wie heeft wat?</p>

## De view “Per persoon” toont wie wat heeft

<svg viewBox="0 0 1142 424" width="100%" style="max-height:430px;margin-top:0" role="img" aria-label="Nagebouwde GitHub Projects-tabel Buurtbieb in de view Per persoon, gegroepeerd op Assignees. Sam heeft drie issues: nummer 3 Structuur Done, nummer 4 Registreren In progress, nummer 7 Reservering aanvragen Ready. Noor heeft drie issues: nummer 1 Database Done, nummer 6 Spullen-overzicht Review, nummer 9 Spullen zoeken Ready. Daan heeft drie issues en is ingeklapt, en één issue heeft geen assignee." font-family="Atkinson Hyperlegible Next, sans-serif"><title>GitHub Projects tabel, view Per persoon, gegroepeerd op Assignees</title><rect x="2" y="2" width="1138" height="420" rx="8" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="24" y="40" font-size="24" font-weight="700" fill="#111111">Buurtbieb</text><g fill="none" stroke="#4B5563" stroke-width="2"><rect x="200" y="24" width="18" height="14"/><path d="M200 29 H218 M200 33 H218 M207 24 V38"/></g><text x="226" y="38" font-size="17" fill="#4B5563">Tabel</text><g fill="none" stroke="#4B5563" stroke-width="2"><rect x="310" y="24" width="5" height="14"/><rect x="317" y="24" width="5" height="10"/><rect x="324" y="24" width="5" height="12"/></g><text x="336" y="38" font-size="17" fill="#4B5563">Bord</text><g fill="none" stroke="#111111" stroke-width="2"><rect x="410" y="24" width="18" height="14"/><path d="M410 29 H428 M410 33 H428 M417 24 V38"/></g><text x="436" y="38" font-size="17" font-weight="700" fill="#111111">Per persoon</text><rect x="402" y="50" width="162" height="4" fill="#FD8C73"/><rect x="842" y="18" width="276" height="34" rx="6" fill="#FFFFFF" stroke="#8FE507" stroke-width="3"/><text x="862" y="41" font-size="17" font-weight="700" fill="#111111">Group by: Assignees</text><path d="M2 56 H1140" stroke="#D0D7DE" stroke-width="2"/><g font-size="17" font-weight="700" fill="#4B5563"><text x="24" y="78">Title</text><text x="560" y="78">Assignees</text><text x="760" y="78">Status</text><text x="920" y="78">Grootte</text><text x="1030" y="78">Golf</text></g><path d="M2 88 H1140" stroke="#D0D7DE" stroke-width="2"/><rect x="2" y="88" width="1138" height="32" fill="#F6F8FA"/><path d="M24 100 L30 107 L36 100" fill="none" stroke="#4B5563" stroke-width="2"/><text x="48" y="110" font-size="18" font-weight="700" fill="#111111">Sam</text><rect x="93" y="93" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="106" y="109" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">3</text><circle cx="32" cy="136" r="7" fill="none" stroke="#8250DF" stroke-width="2"/><text x="48" y="142" font-size="17" fill="#111111">#3 Structuur</text><circle cx="572" cy="136" r="11" fill="#111111"/><text x="572" y="141" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">S</text><text x="590" y="142" font-size="17" fill="#111111">Sam</text><rect x="760" y="124" width="72" height="24" rx="12" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><circle cx="774" cy="136" r="5" fill="#8250DF"/><text x="786" y="141" font-size="16" fill="#111111">Done</text><text x="920" y="142" font-size="17" fill="#111111">S</text><text x="1030" y="142" font-size="17" fill="#111111">Fundament</text><path d="M2 152 H1140" stroke="#EAEEF2" stroke-width="2"/><circle cx="32" cy="168" r="7" fill="none" stroke="#1A7F37" stroke-width="2"/><text x="48" y="174" font-size="17" fill="#111111">#4 Registreren</text><circle cx="572" cy="168" r="11" fill="#111111"/><text x="572" y="173" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">S</text><text x="590" y="174" font-size="17" fill="#111111">Sam</text><rect x="760" y="156" width="114" height="24" rx="12" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><circle cx="774" cy="168" r="5" fill="#BF8700"/><text x="786" y="173" font-size="16" fill="#111111">In progress</text><text x="920" y="174" font-size="17" fill="#111111">M</text><text x="1030" y="174" font-size="17" fill="#111111">1</text><path d="M2 184 H1140" stroke="#EAEEF2" stroke-width="2"/><circle cx="32" cy="200" r="7" fill="none" stroke="#1A7F37" stroke-width="2"/><text x="48" y="206" font-size="17" fill="#111111">#7 Reservering aanvragen</text><circle cx="572" cy="200" r="11" fill="#111111"/><text x="572" y="205" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">S</text><text x="590" y="206" font-size="17" fill="#111111">Sam</text><rect x="760" y="188" width="80" height="24" rx="12" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><circle cx="774" cy="200" r="5" fill="#1A7F37"/><text x="786" y="205" font-size="16" fill="#111111">Ready</text><text x="920" y="206" font-size="17" fill="#111111">M</text><text x="1030" y="206" font-size="17" fill="#111111">2</text><path d="M2 216 H1140" stroke="#EAEEF2" stroke-width="2"/><rect x="2" y="216" width="1138" height="32" fill="#F6F8FA"/><path d="M24 228 L30 235 L36 228" fill="none" stroke="#4B5563" stroke-width="2"/><text x="48" y="238" font-size="18" font-weight="700" fill="#111111">Noor</text><rect x="104" y="221" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="117" y="237" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">3</text><circle cx="32" cy="264" r="7" fill="none" stroke="#8250DF" stroke-width="2"/><text x="48" y="270" font-size="17" fill="#111111">#1 Database</text><circle cx="572" cy="264" r="11" fill="#111111"/><text x="572" y="269" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">N</text><text x="590" y="270" font-size="17" fill="#111111">Noor</text><rect x="760" y="252" width="72" height="24" rx="12" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><circle cx="774" cy="264" r="5" fill="#8250DF"/><text x="786" y="269" font-size="16" fill="#111111">Done</text><text x="920" y="270" font-size="17" fill="#111111">M</text><text x="1030" y="270" font-size="17" fill="#111111">Fundament</text><path d="M2 280 H1140" stroke="#EAEEF2" stroke-width="2"/><circle cx="32" cy="296" r="7" fill="none" stroke="#1A7F37" stroke-width="2"/><text x="48" y="302" font-size="17" fill="#111111">#6 Spullen-overzicht</text><circle cx="572" cy="296" r="11" fill="#111111"/><text x="572" y="301" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">N</text><text x="590" y="302" font-size="17" fill="#111111">Noor</text><rect x="760" y="284" width="90" height="24" rx="12" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><circle cx="774" cy="296" r="5" fill="#BF8700"/><text x="786" y="301" font-size="16" fill="#111111">Review</text><text x="920" y="302" font-size="17" fill="#111111">S</text><text x="1030" y="302" font-size="17" fill="#111111">1</text><path d="M2 312 H1140" stroke="#EAEEF2" stroke-width="2"/><circle cx="32" cy="328" r="7" fill="none" stroke="#1A7F37" stroke-width="2"/><text x="48" y="334" font-size="17" fill="#111111">#9 Spullen zoeken</text><circle cx="572" cy="328" r="11" fill="#111111"/><text x="572" y="333" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">N</text><text x="590" y="334" font-size="17" fill="#111111">Noor</text><rect x="760" y="316" width="80" height="24" rx="12" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><circle cx="774" cy="328" r="5" fill="#1A7F37"/><text x="786" y="333" font-size="16" fill="#111111">Ready</text><text x="920" y="334" font-size="17" fill="#111111">M</text><text x="1030" y="334" font-size="17" fill="#111111">2</text><path d="M2 344 H1140" stroke="#EAEEF2" stroke-width="2"/><rect x="2" y="344" width="1138" height="32" fill="#F6F8FA"/><path d="M26 353 L33 360 L26 367" fill="none" stroke="#4B5563" stroke-width="2"/><text x="48" y="366" font-size="18" font-weight="700" fill="#111111">Daan</text><rect x="104" y="349" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="117" y="365" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">3</text><rect x="2" y="376" width="1138" height="32" fill="#F6F8FA"/><path d="M26 385 L33 392 L26 399" fill="none" stroke="#4B5563" stroke-width="2"/><text x="48" y="398" font-size="18" font-weight="700" fill="#111111">No Assignees</text><rect x="192" y="381" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="205" y="397" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">1</text></svg>

<p class="small" style="margin-top:2px">Velden: <strong>Status</strong> · <strong>Grootte</strong> (S/M/L) · <strong>Golf</strong> (Fundament/1/2). Nagebouwd voorbeeld van GitHub Projects (vereenvoudigd).</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">11</span></div>

Note: Doe dit eventueel live voor in een voorbeeldproject. Voeg de velden Grootte en Golf toe via het plusje in de tabelkop (type: Single select; Grootte met S, M, L; Golf met Fundament, 1, 2). Maak een tweede view met Group by Assignees en noem hem Per persoon. Dit is een nagebouwd en vereenvoudigd voorbeeld; de echte interface is in het Engels, daarom staan Group by en Assignees ook zo op de slide. Je ziet meteen: wie heeft te veel, wie niets, wie wacht? Tijd: 22:00–25:00.

---

<p class="kicker">Blok E · GitHub Projects · Het bord</p>

## Op het bord pak je alleen uit Ready

<svg viewBox="0 0 1142 424" width="100%" style="max-height:430px;margin-top:0" role="img" aria-label="Nagebouwd GitHub Projects-bord Buurtbieb met vijf kolommen. Backlog 2 issues. Ready 3 issues, gemarkeerd met pak hier uit. In progress 2 issues: nummer 4 van Sam en nummer 5 van Daan. Review 1 issue: nummer 6 van Noor. Done 3 issues." font-family="Atkinson Hyperlegible Next, sans-serif"><title>GitHub Projects bord met kolommen Backlog, Ready, In progress, Review, Done</title><rect x="2" y="2" width="1138" height="420" rx="8" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="24" y="40" font-size="24" font-weight="700" fill="#111111">Buurtbieb</text><g fill="none" stroke="#4B5563" stroke-width="2"><rect x="200" y="24" width="18" height="14"/><path d="M200 29 H218 M200 33 H218 M207 24 V38"/></g><text x="226" y="38" font-size="17" fill="#4B5563">Tabel</text><g fill="none" stroke="#111111" stroke-width="2"><rect x="310" y="24" width="5" height="14"/><rect x="317" y="24" width="5" height="10"/><rect x="324" y="24" width="5" height="12"/></g><text x="336" y="38" font-size="17" font-weight="700" fill="#111111">Bord</text><rect x="302" y="50" width="92" height="4" fill="#FD8C73"/><g fill="none" stroke="#4B5563" stroke-width="2"><rect x="410" y="24" width="18" height="14"/><path d="M410 29 H428 M410 33 H428 M417 24 V38"/></g><text x="436" y="38" font-size="17" fill="#4B5563">Per persoon</text><path d="M2 56 H1140" stroke="#D0D7DE" stroke-width="2"/><rect x="12" y="68" width="210" height="338" rx="6" fill="#F6F8FA"/><circle cx="32" cy="96" r="7" fill="none" stroke="#4B5563" stroke-width="3"/><text x="46" y="102" font-size="18" font-weight="700" fill="#111111">Backlog</text><rect x="126" y="82" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="139" y="99" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">2</text><rect x="20" y="114" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="30" y="136" font-size="16" fill="#4B5563">#10 · S</text><text x="30" y="162" font-size="17" font-weight="700" fill="#111111">Aanvraag</text><text x="30" y="182" font-size="17" font-weight="700" fill="#111111">goedkeuren</text><rect x="20" y="202" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="30" y="224" font-size="16" fill="#4B5563">#11 · S</text><text x="30" y="250" font-size="17" font-weight="700" fill="#111111">Datum al bezet</text><text x="28" y="396" font-size="16" fill="#4B5563">+ Add item</text><rect x="239" y="68" width="210" height="338" rx="6" fill="#F6F8FA"/><rect x="237" y="66" width="214" height="342" rx="6" fill="none" stroke="#8FE507" stroke-width="4"/><circle cx="259" cy="96" r="7" fill="none" stroke="#1A7F37" stroke-width="3"/><text x="273" y="102" font-size="18" font-weight="700" fill="#111111">Ready</text><rect x="333" y="82" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="346" y="99" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">3</text><rect x="247" y="114" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="257" y="136" font-size="16" fill="#4B5563">#7 · M · Golf 2</text><circle cx="423" cy="132" r="10" fill="#111111"/><text x="423" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">S</text><text x="257" y="162" font-size="17" font-weight="700" fill="#111111">Reservering</text><text x="257" y="182" font-size="17" font-weight="700" fill="#111111">aanvragen</text><rect x="247" y="202" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="257" y="224" font-size="16" fill="#4B5563">#8 · S · Golf 2</text><circle cx="423" cy="220" r="10" fill="#111111"/><text x="423" y="225" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">D</text><text x="257" y="250" font-size="17" font-weight="700" fill="#111111">Inloggen</text><rect x="247" y="290" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="257" y="312" font-size="16" fill="#4B5563">#9 · M · Golf 2</text><circle cx="423" cy="308" r="10" fill="#111111"/><text x="423" y="313" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">N</text><text x="257" y="338" font-size="17" font-weight="700" fill="#111111">Spullen zoeken</text><text x="255" y="396" font-size="16" fill="#4B5563">+ Add item</text><rect x="337" y="56" width="108" height="24" fill="#8FE507"/><text x="345" y="73" font-size="16" font-weight="700" fill="#111111">pak hier uit</text><rect x="466" y="68" width="210" height="338" rx="6" fill="#F6F8FA"/><circle cx="486" cy="96" r="7" fill="none" stroke="#BF8700" stroke-width="3"/><text x="500" y="102" font-size="18" font-weight="700" fill="#111111">In progress</text><rect x="620" y="82" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="633" y="99" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">2</text><rect x="474" y="114" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="484" y="136" font-size="16" fill="#4B5563">#4 · M · Golf 1</text><circle cx="650" cy="132" r="10" fill="#111111"/><text x="650" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">S</text><text x="484" y="162" font-size="17" font-weight="700" fill="#111111">Registreren</text><rect x="474" y="202" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="484" y="224" font-size="16" fill="#4B5563">#5 · M · Golf 1</text><circle cx="650" cy="220" r="10" fill="#111111"/><text x="650" y="225" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">D</text><text x="484" y="250" font-size="17" font-weight="700" fill="#111111">Spullen toevoegen</text><text x="482" y="396" font-size="16" fill="#4B5563">+ Add item</text><rect x="693" y="68" width="210" height="338" rx="6" fill="#F6F8FA"/><circle cx="713" cy="96" r="7" fill="none" stroke="#BF8700" stroke-width="3"/><text x="727" y="102" font-size="18" font-weight="700" fill="#111111">Review</text><rect x="797" y="82" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="810" y="99" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">1</text><rect x="701" y="114" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="711" y="136" font-size="16" fill="#4B5563">#6 · S · Golf 1</text><circle cx="877" cy="132" r="10" fill="#111111"/><text x="877" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">N</text><text x="711" y="162" font-size="17" font-weight="700" fill="#111111">Spullen-overzicht</text><text x="709" y="396" font-size="16" fill="#4B5563">+ Add item</text><rect x="920" y="68" width="210" height="338" rx="6" fill="#F6F8FA"/><circle cx="940" cy="96" r="7" fill="none" stroke="#8250DF" stroke-width="3"/><text x="954" y="102" font-size="18" font-weight="700" fill="#111111">Done</text><rect x="1004" y="82" width="26" height="22" rx="11" fill="#DDE2E8"/><text x="1017" y="99" text-anchor="middle" font-size="16" font-weight="700" fill="#111111">3</text><rect x="928" y="114" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="938" y="136" font-size="16" fill="#4B5563">#3 · S · Fundament</text><circle cx="1104" cy="132" r="10" fill="#111111"/><text x="1104" y="137" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">S</text><text x="938" y="162" font-size="17" font-weight="700" fill="#111111">Structuur</text><rect x="928" y="202" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="938" y="224" font-size="16" fill="#4B5563">#1 · M · Fundament</text><circle cx="1104" cy="220" r="10" fill="#111111"/><text x="1104" y="225" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">N</text><text x="938" y="250" font-size="17" font-weight="700" fill="#111111">Database</text><rect x="928" y="290" width="194" height="80" rx="6" fill="#FFFFFF" stroke="#D0D7DE" stroke-width="2"/><text x="938" y="312" font-size="16" fill="#4B5563">#2 · M · Fundament</text><circle cx="1104" cy="308" r="10" fill="#111111"/><text x="1104" y="313" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">D</text><text x="938" y="338" font-size="17" font-weight="700" fill="#111111">Layout</text><text x="936" y="396" font-size="16" fill="#4B5563">+ Add item</text></svg>

<p class="small" style="margin-top:2px">Maximaal één kaart per persoon op “In progress”. Nagebouwd voorbeeld van GitHub Projects (vereenvoudigd).</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">12</span></div>

Note: Jullie bord heeft de kolommen Backlog, Ready, In progress, Review en Done. De kolom Ready is de belangrijkste: daar pakt iedereen uit, en alleen issues die de Definition of Ready halen staan daar. Wijs op de WIP-regel: Sam en Daan hebben elk precies één kaart In progress, Noor heeft één kaart in Review. Een teamgenoot kijkt mee in Review voor het naar Done gaat. Laat eventueel het echte bord zien. Tijd: 25:00–27:00.

---

<p class="kicker">Check-in · Teamopdracht · 5 minuten</p>

## Verdeel negen issues over drie personen

<div class="row" style="align-items:center;margin-top:6px">
<div class="col" style="flex:1 1 72%">
<div class="cards">
  <div class="glr-card glr-card--accent">
    <span class="k">Fundament</span>
    <p style="font-size:19px">#1 Database <em>(M)</em></p>
    <p style="font-size:19px">#2 Layout <em>(M)</em></p>
    <p style="font-size:19px">#3 Structuur <em>(S)</em></p>
  </div>
  <div class="glr-card">
    <span class="k">Golf 1 · tegelijk</span>
    <p style="font-size:19px">#4 Registreren <em>(M)</em></p>
    <p style="font-size:19px">#5 Spullen toevoegen <em>(M)</em></p>
    <p style="font-size:19px">#6 Spullen-overzicht <em>(S)</em></p>
  </div>
  <div class="glr-card">
    <span class="k">Golf 2 · bouwt voort</span>
    <p style="font-size:19px">#7 Reservering aanvragen <em>(M, na #5 en #6)</em></p>
    <p style="font-size:19px">#8 Inloggen <em>(S, na #4)</em></p>
    <p style="font-size:19px">#9 Spullen zoeken <em>(M, na #6)</em></p>
  </div>
</div>
<p class="body" style="margin-top:14px"><span class="pill">één tegelijk</span> <span class="pill">eerlijke mix S/M</span> <span class="pill">per feature</span> <span class="pill">niemand wacht</span></p>
</div>
<div class="col" style="flex:1 1 28%;align-items:center">
<div class="timer" data-timer="05:00" role="group" aria-label="Werk-timer 5 minuten" style="zoom:.8">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">05:00</span><span class="t-label">Verdelen</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">13</span></div>

Note: Start de timer: teams van 3 wijzen binnen 5 minuten aan wie welk issue pakt, met de vier regels uit de pills. De bespreking volgt op de volgende slide (pijl omlaag) met twee minuten voor 2 teams die hun verdeling laten zien. Tijd: 27:00–32:00.

---

<p class="kicker">Check-in · Een mogelijke verdeling</p>

## Sam, Noor en Daan hebben vanaf minuut één eigen werk

<svg viewBox="0 0 1142 300" width="100%" style="max-height:300px;margin-top:14px" role="img" aria-label="Verdeling over drie personen. Sam: 3 structuur, dan 4 registreren, dan 7 reservering aanvragen. Noor: 1 database, dan 6 spullen-overzicht, dan 9 spullen zoeken. Daan: 2 layout, dan 5 spullen toevoegen, dan 8 inloggen." font-family="Atkinson Hyperlegible Next, sans-serif">
<title>Swimlanes per persoon</title>
<g font-size="19" font-weight="700" fill="#416900" letter-spacing="1.5"><text x="200" y="20">FUNDAMENT</text><text x="514" y="20">GOLF 1</text><text x="828" y="20">GOLF 2</text></g>
<g font-size="24" font-weight="700" fill="#111111"><text x="0" y="82">Sam</text><text x="0" y="176">Noor</text><text x="0" y="270">Daan</text></g>
<g fill="#8FE507"><rect x="200" y="34" width="290" height="68" rx="0"/><rect x="200" y="128" width="290" height="68" rx="0"/><rect x="200" y="222" width="290" height="68" rx="0"/></g>
<g fill="#F4F4F6" stroke="#D0D7DE" stroke-width="2"><rect x="514" y="34" width="290" height="68" rx="0"/><rect x="514" y="128" width="290" height="68" rx="0"/><rect x="514" y="222" width="290" height="68" rx="0"/></g>
<g fill="#FFFFFF" stroke="#416900" stroke-width="3"><rect x="828" y="34" width="314" height="68" rx="0"/><rect x="828" y="128" width="314" height="68" rx="0"/><rect x="828" y="222" width="314" height="68" rx="0"/></g>
<g font-size="21" font-weight="700" fill="#111111"><text x="218" y="66">#3 Structuur</text><text x="532" y="66">#4 Registreren</text><text x="846" y="66">#7 Reservering aanvragen</text><text x="218" y="160">#1 Database</text><text x="532" y="160">#6 Spullen-overzicht</text><text x="846" y="160">#9 Spullen zoeken</text><text x="218" y="254">#2 Layout</text><text x="532" y="254">#5 Spullen toevoegen</text><text x="846" y="254">#8 Inloggen</text></g>
<g font-size="18" fill="#243A06"><text x="218" y="90">S</text><text x="218" y="184">M</text><text x="218" y="278">M</text></g>
<g font-size="18" fill="#4B5563"><text x="532" y="90">M</text><text x="532" y="184">S</text><text x="532" y="278">M</text><text x="846" y="90">M · na #5 en #6</text><text x="846" y="184">M · na #6</text><text x="846" y="278">S · na #4</text></g>
</svg>

<p class="body" style="margin-top:12px">Ieder heeft S + M + M, een eigen feature-lijn en een bekende volgorde. Wie vroeg klaar is, helpt een ander. Daarna: #10 Aanvraag goedkeuren.</p>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">14</span></div>

Note: Er zijn meer goede verdelingen. Controle: in het fundament start iedereen tegelijk. In golf 1 is niemand afhankelijk van een ander. Pas in golf 2 is er een volgorde (#7 wacht op #5 en #6), en die is van tevoren bekend. Noor bouwt #6 en #9, zodat #9 niet op iemand anders hoeft te wachten en items.php van één persoon blijft. Wie met een S-issue vroeg klaar is, helpt een teamgenoot of pakt alvast het volgende Ready-issue. Sluit af: nu doen jullie dit voor jullie eigen project. Tijd: 32:00–34:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Werkblok 3 · Bord inrichten &amp; verdelen · 16 minuten</p>
<h2 class="title title--sm" style="color:#fff">Zet fundament, golven en eigenaren in GitHub Projects</h2>
<div class="row" style="align-items:center;margin-top:10px">
<div class="col" style="flex:1 1 62%">
<ul class="check">
  <li style="color:#EDEDED">Maak de <strong style="color:#fff">fundament-issues</strong> aan met het label <code>fundament</code>.</li>
  <li style="color:#EDEDED">Voeg de velden <strong style="color:#fff">Grootte</strong> (S/M/L) en <strong style="color:#fff">Golf</strong> (Fundament/1/2) toe en vul ze in bij je Ready-issues.</li>
  <li style="color:#EDEDED">Zet <strong style="color:#fff">Geblokkeerd door #…</strong> in de beschrijving.</li>
  <li style="color:#EDEDED">Maak de view <strong style="color:#fff">Per persoon</strong> en wijs Fundament + Golf 1 toe.</li>
</ul>
</div>
<div class="col" style="flex:1 1 38%;align-items:center">
<div class="timer" data-timer="16:00" role="group" aria-label="Werk-timer 16 minuten">
  <div class="t-dial">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="t-track" cx="60" cy="60" r="54"></circle>
      <circle class="t-prog" cx="60" cy="60" r="54"></circle>
    </svg>
    <div class="t-face"><span class="t-time">16:00</span><span class="t-label">Verdelen</span></div>
  </div>
  <div class="t-btns">
    <button class="t-btn t-start" type="button">Start</button>
    <button class="t-btn t-reset" type="button">Reset</button>
  </div>
</div>
</div>
</div>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">15</span></div>

Note: Start de timer. Teams moeten consequent zijn: één persoon mag niet alle fundament-issues pakken. De Ready-issues uit les 2 krijgen nu hun Grootte en Golf als veld in het project; Grootte staat al in de issuebeschrijving, Golf is nieuw. Controleer of elk teamlid minstens één fundament- of Golf 1-issue heeft en dat de view Per persoon klopt. Loop rond en help met het toevoegen van de velden (plusje in de tabelkop). Tijd: 34:00–50:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:50px"></div>
<p class="kicker kicker--lime">Exit-ticket · Laat je bord zien</p>
<h2 class="title title--sm" style="color:#fff">Met deze vijf vinkjes start je direct met bouwen</h2>

<ul class="check">
  <li style="color:#EDEDED">Minstens één <strong style="color:#fff">fundament-issue</strong> is toegewezen en klaar om te starten.</li>
  <li style="color:#EDEDED">Elk teamlid heeft een <strong style="color:#fff">eigen startissue</strong> (fundament of Golf 1).</li>
  <li style="color:#EDEDED">Elk issue heeft een <strong style="color:#fff">bron</strong> en <strong style="color:#fff">acceptatiecriteria</strong>.</li>
  <li style="color:#EDEDED"><strong style="color:#fff">Grootte, Golf en Geblokkeerd door</strong> staan bij elk issue.</li>
  <li style="color:#EDEDED">Het bord heeft een view <strong style="color:#fff">Per persoon</strong>.</li>
</ul>

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">16</span></div>

Note: Loop vanaf 50:00 langs de tafels en bekijk het bord op het scherm. Een team met alle vijf vinkjes teken je direct af, en dat team start meteen in de aansluitende projectwerktijd met het fundament-issue op een eigen feature-branch (feature/<nr>-<slug>). Teams die vinkjes missen, maken die eerst af. Je komt na 10 minuten terug. Dit is niet beoordeeld, maar wel verplicht. Tijd: 50:00–58:00.

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar"></div>
<p class="kicker kicker--lime">Afronding · Onthoud dit</p>

## Van ontwerp naar parallel bouwen in vier stappen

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

**Nu in de projectwerktijd:** pak je fundament-issue, maak een feature-branch en bouw. Zonder te wachten.

<div class="footer"><span>Beroeps 2 · Van design naar issues · Les 3/3</span><span class="num">17</span></div>

Note: Retentie en transfer. Loop de vier stappen langs en koppel terug aan de leerdoelen A tot en met D uit de drie lessen. Transfervraag: bij welk volgend project ga je dit weer gebruiken? De vervolgstap is concreet en gebeurt direct na deze les: iedereen pakt het fundament-issue of eerste Ready-issue, maakt een feature-branch en bouwt. Tijd: 58:00–60:00.
