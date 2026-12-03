<!-- frontmatter
title: "Mega Villains Inc. — Les 5: Overzichtspagina en Detailpagina bouwen"
cohort: "2026-2027"
leerjaar: "vmbo jaar 2-3 (BB/KB/GL)"
module: 1
periode: 1
auteur: "GLR Creative Software Developer"
tags: ["Keuzevak", "MVI K09", "Applicatieontwikkeling", "vmbo", "Figma", "Overzichtspagina", "Productkaart", "Villain Card", "Filters", "Detailpagina", "Opdracht 11"]
-->

<!-- .slide: class="bleed" -->

<div class="mv-grid"></div>
<div class="mv-hood">
  <svg viewBox="0 0 200 240" aria-hidden="true">
    <defs><filter id="glow-title" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
    <path d="M30 168 C10 182 2 210 0 240 L200 240 C198 210 190 182 170 168 C130 152 70 152 30 168 Z" fill="#1A1026" stroke="#3B1460" stroke-width="2"/>
    <path d="M100 8 C58 8 36 46 34 92 C32 124 40 146 30 168 C70 152 130 152 170 168 C160 146 168 124 166 92 C164 46 142 8 100 8 Z" fill="#1F1430" stroke="#4A2A7A" stroke-width="2"/>
    <ellipse cx="100" cy="104" rx="38" ry="46" fill="#05030A"/>
    <g filter="url(#glow-title)" fill="#A6E22E">
      <ellipse cx="85" cy="102" rx="10" ry="3.5" transform="rotate(14 85 102)"/>
      <ellipse cx="115" cy="102" rx="10" ry="3.5" transform="rotate(-14 115 102)"/>
    </g>
  </svg>
</div>
<div class="bleed-content">
  <div class="bar" style="margin-top:120px"></div>
  <p class="kicker">GLR · Creative Software Developer · Keuzevak MVI K09 Applicatieontwikkeling</p>
  <h1 class="mv-logo" style="font-size:104px">Mega<br><b>Villains</b><small>Inc.</small></h1>
  <p class="lede" style="font-size:30px;color:var(--mv-soft);max-width:700px;margin-top:26px">Welkom bij Les 5! Vandaag bouw je de pagina's waar je schurken verkoopt.</p>
  <p style="margin-top:22px"><span class="pill">Les 5 · Overzichtspagina &amp; Detailpagina bouwen</span></p>
  <div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">01</span></div>
</div>

Note: **Gagné 1: aandacht trekken (± 3 min; opening samen ± 10 min).** Laat deze slide staan bij binnenkomst. Op tafel: pen en het werkboekje. iMacs meteen aan en Figma open op het bestand van vorige week. Openingszin: "Vorige week stond je Homepage. Vandaag komen de pagina's erachter: waar je kiest en waar je koopt." **Voorbereiding docent:** je eigen Figma-demobestand met een afgeronde Homepage (met Header en Footer) en de map MVI_Beelden met 6 schurken (3 game, 3 comic) open op het digibord. Zet de video van slide 9 vooraf klaar (zie notities daar). Wie Les 4 miste: koppel aan een buur die helpt (Spoor A, slide 4).

---

<p class="kicker">Blok 1 · Op weg naar de kerstvakantie</p>

## Nog 2 lessen, dan is je webshop klaar

<div class="falls" style="margin-top:22px" role="img" aria-label="Roadmap tot de kerstvakantie in vier stappen: vorige week in Les 4 de Homepage gebouwd; vandaag in Les 5 de Overzichtspagina en de Detailpagina bouwen; volgende week in Les 6 de webshop klikbaar maken en testen; de laatste les voor kerst is inhalen en een kerstafsluiting.">
  <div class="fall" style="--i:0"><b>✓</b><div><h3>Homepage bouwen</h3><p>Header, Hero, categorieën en Footer staan.</p></div><span class="wk">Les 4</span></div>
  <div class="fall fall--now" style="--i:1"><b>2</b><div><h3>Pagina 2 en Pagina 3 bouwen<span class="tag">Vandaag</span></h3><p>Overzicht met 6 schurken, en een detailpagina om te kopen.</p></div><span class="wk">Les 5</span></div>
  <div class="fall" style="--i:2"><b>3</b><div><h3>Webshop klikbaar maken</h3><p>Je klikt echt door je eigen shop.</p></div><span class="wk">Les 6</span></div>
  <div class="fall" style="--i:3"><b>4</b><div><h3>Inhalen + kerstafsluiting</h3><p>Werk bij, daarna iets leuks met de klas!</p></div><span class="wk">Laatste les</span></div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">02</span></div>

Note: **Gagné 1 + 2: aandacht en doelen delen (± 3 min).** Wijs stap 2 aan: dat is vandaag. Vraag: "Wat staat er op een overzichtspagina van een webshop?" (veel producten naast elkaar) en "Wat staat er op een detailpagina?" (één product met alles erbij). Verwijs naar les 1: verleiden, kiezen, kopen. Vandaag doen we kiezen en kopen. Kort houden.

---

<p class="kicker">Blok 1 · Planning</p>

## Dit gaan we vandaag doen

<div class="row" style="margin-top:4px">
  <div class="col">
    <div class="rows rows--tight">
      <div class="listrow listrow--time"><span class="n">15 min</span><div><h3>Kies je spoor</h3></div></div>
      <div class="listrow listrow--time"><span class="n">12 min</span><div><h3>Demo: je eerste productkaartje</h3></div></div>
      <div class="listrow listrow--time"><span class="n">35 min</span><div><h3>Sprint 1: 6 schurken in een rooster</h3><p>Bouw één kaartje, maak er zes.</p></div></div>
      <div class="listrow listrow--time listrow--break"><span class="n">15 min</span><div><h3>Pauze</h3></div></div>
      <div class="listrow listrow--time"><span class="n">35 min</span><div><h3>Pagina 3 klaarzetten + Sprint 2</h3><p>Grote foto, naam, prijs en info.</p></div></div>
      <div class="listrow listrow--time"><span class="n">30 min</span><div><h3>Demo en Sprint 3: koopknoppen</h3><p>Aantal kiezen, winkelwagen, gerelateerd.</p></div></div>
      <div class="listrow listrow--time"><span class="n">25 min</span><div><h3>Check, showcase en afsluiting</h3></div></div>
    </div>
  </div>
  <div class="col" style="flex:0 0 360px;justify-content:center">
    <div class="panel panel--neon">
      <span class="k">Aan het eind van de les kun je…</span>
      <ul class="checklist" style="margin-top:4px">
        <li>één productkaartje 6× hergebruiken</li>
        <li>een detailpagina bouwen die laat kopen</li>
        <li>je Header en Footer overal gebruiken</li>
      </ul>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">03</span></div>

Note: **Gagné 2: doelen delen (± 3 min).** Tijd (180 min): 10 intro, 15 sporen, 12 demo, 35 sprint 1 (inclusief korte demo rooster, slide 8), 15 pauze, 10 Pagina 3 klaarzetten, 25 sprint 2 (samen 35), 5 demo koopknoppen, 25 sprint 3, 15 check, 6 showcase, 4 afsluiting en 3 min speling. Lees de drie leerdoelen voor en vraag: "Welke is voor jou het moeilijkst?" (handen). Leg uit: "Net als vorige week werken we in sprints met een timer. Vandaag zijn er drie demo's waar ik live voordoe in Figma; jullie doen mee." Check of iedereen zijn Figma-bestand van Les 4 open heeft.

---

<p class="kicker">Blok 2 · Twee groepen</p>

## Kies jouw spoor

<div class="row" style="margin-top:16px;align-items:stretch">
  <div class="col">
    <div class="panel" style="flex:1;padding:16px 20px">
      <span class="k">Spoor A · Homepage nog niet af</span>
      <p style="font-size:19px;margin-bottom:10px">Rond eerst je Homepage af. Daar bouw je alles op.</p>
      <ol class="steps steps--sm">
        <li style="font-size:18px"><span>Check: <strong>Header, Hero met video, 2 categorieën en Footer</strong> staan in <strong>1. Homepage</strong>.</span></li>
        <li style="font-size:18px"><span><strong>Groepeer</strong> je Header en je Footer.</span></li>
        <li style="font-size:18px"><span>Kopieer <strong>1. Homepage</strong> met <strong>Ctrl/⌘ D</strong>, noem hem <strong>2. Overzichtspagina</strong> en haal het midden weg.</span></li>
      </ol>
    </div>
  </div>
  <div class="col">
    <div class="panel panel--neon" style="flex:1;padding:16px 20px">
      <span class="k">Spoor B · Homepage wel af</span>
      <p style="font-size:19px;margin-bottom:10px">Zet je schurken klaar. Dan bouw je straks sneller.</p>
      <ol class="steps steps--sm">
        <li style="font-size:18px"><span>Staat <strong>2. Overzichtspagina</strong> klaar met Header en Footer? Zo niet: maak hem nu.</span></li>
        <li style="font-size:18px"><span>Zet in <strong>MVI_Beelden</strong> zes schurken: <strong>3 game + 3 comic</strong>. Geen helden!</span></li>
        <li style="font-size:18px"><span>Verzin bij elke schurk een <strong>naam en een prijs</strong>.</span></li>
      </ol>
    </div>
  </div>
  <div class="col" style="flex:0 0 230px">
    <div class="timer timer--lg" data-timer="15:00" role="group" aria-label="Voorbereiding-timer 15 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">15:00</span><span class="t-label">Voorbereiding</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">04</span></div>

Note: **Gagné 3 + 6: voorkennis activeren en prestatie uitlokken (15 min).** Vraag eerst met handen: "Wie heeft zijn Homepage helemaal af, met kopie voor Pagina 2?" Die leerlingen gaan naar Spoor B; de rest naar Spoor A. Start de timer. Loop langs Spoor A: iets naast het frame? Header niet gegroepeerd? Wie vorige week ontbrak, krijgt een buur als maatje en mag de Homepage vereenvoudigen (Voldoende volstaat). **Schurken kiezen (Spoor B):** liefst png met transparante achtergrond (zoek op "png transparent"), alleen schurken. Naam en prijs mogen verzonnen zijn, zolang ze verschillen (bijvoorbeeld "Dr. Duister € 29,99"). **Na 15 min:** iedereen heeft "2. Overzichtspagina" met Header en Footer en minstens 3 schurken in MVI_Beelden; de rest haalt de schurken tijdens sprint 1 binnen.

---

<p class="kicker">Blok 3 · Opdracht 11 · Pagina 2</p>

## Eén kaartje. Zes keer gebruikt.

<div class="w2d">
  <div>
    <span class="k-label">Wireframe 2 · de indeling</span>
    <div class="wf wf--lg" style="height:340px" role="img" aria-label="Wireframe van de overzichtspagina met drie genummerde delen: 1 de paginatitel onder de header, 2 het rooster van zes productkaartjes met foto, naam en knop, 3 de optionele filterkolom links"><div class="wf-bar"><i></i><i></i><i></i></div><div class="wf-body">
      <div class="wf-head"><span class="wf-x" style="width:26px;height:22px"></span><span class="wf-l" style="width:40px"></span><span class="wf-search"></span><span class="wf-l" style="width:34px"></span></div>
      <div class="wf-lines" style="flex:0 0 auto;position:relative"><i class="t"></i><em class="wf-n" style="position:absolute;top:-8px;right:-6px;z-index:2">1</em></div>
      <div class="wf-side">
        <div class="wf-filter" style="position:relative">Filter<i></i><i></i><i></i><em class="wf-n" style="position:absolute;top:-8px;right:-6px;z-index:2">3</em></div>
        <div class="wf-grid" style="position:relative"><em class="wf-n" style="position:absolute;top:-8px;right:-6px;z-index:2">2</em><div class="wf-pcard"><div class="wf-x"></div><div class="wf-lines"><i class="w1"></i><i class="w3"></i></div><div class="wf-btn"></div></div><div class="wf-pcard"><div class="wf-x"></div><div class="wf-lines"><i class="w1"></i><i class="w3"></i></div><div class="wf-btn"></div></div><div class="wf-pcard"><div class="wf-x"></div><div class="wf-lines"><i class="w1"></i><i class="w3"></i></div><div class="wf-btn"></div></div><div class="wf-pcard"><div class="wf-x"></div><div class="wf-lines"><i class="w1"></i><i class="w3"></i></div><div class="wf-btn"></div></div><div class="wf-pcard"><div class="wf-x"></div><div class="wf-lines"><i class="w1"></i><i class="w3"></i></div><div class="wf-btn"></div></div><div class="wf-pcard"><div class="wf-x"></div><div class="wf-lines"><i class="w1"></i><i class="w3"></i></div><div class="wf-btn"></div></div></div>
      </div>
    </div></div>
  </div>
  <div>
    <span class="k-label">3 delen · van boven naar beneden</span>
    <div class="zones">
      <div class="zone"><b>1</b><div><h3>Paginatitel<small>Onder je Header</small></h3><p>Bijvoorbeeld <strong>ALLE FIGUREN</strong>.</p></div></div>
      <div class="zone"><b>2</b><div><h3>Rooster van 6 kaartjes<small>Het belangrijkste</small></h3><p>Elk kaartje: <strong>foto, naam, prijs</strong> en een knop <strong>BEKIJK</strong>.</p></div></div>
      <div class="zone"><b>3</b><div><h3>Filters<small>Extra · mag</small></h3><p>Links een kolom: <strong>Game</strong>, <strong>Comic</strong>, <strong>Prijs</strong>.</p></div></div>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">05</span></div>

Note: **Gagné 4 + 5: inhoud presenteren (± 3 min, binnen de demotijd).** Wijs de drie delen in de wireframe aan: titel (1), rooster (2), filters (3, extra). Koppel aan les 1: "Hier vergelijk je. Daarom heeft elk poppetje dezelfde dingen: foto, naam, prijs en een knop." Vraag: "Wat is handiger: zes keer een kaartje tekenen, of één keer tekenen en vijf keer kopiëren?" (kopiëren; dit is de truc uit Les 4: eerst groeperen, dan ⌘D). **Voldoende (Opdracht 11, Pagina 2):** Header en Footer, paginatitel en 6 kaartjes met foto, naam, prijs en knop, even groot. **Goed:** de kaartjes staan netjes uitgelijnd met gelijke ruimte ertussen, de knop heeft dezelfde stijl als SHOP NU, game- en comicschurken zijn herkenbaar en de kleuren en fonts komen uit het moodboard. **Extra:** filterkolom. Check het exacte puntenschema in de module.

---

<p class="kicker">Blok 3 · Demo 1 · Doe mee!</p>

## Zo bouw je één productkaartje

<div class="tools">
  <div class="tool">
    <div class="keys"><span class="key">R</span></div>
    <h3>1 · Kaartvorm</h3>
    <p>Teken een rechthoek. Geef hem <strong>ronde hoeken</strong> en een donkere Fill.</p>
    <div class="fillbar"><i style="background:#1F1430"></i>#1F1430</div>
  </div>
  <div class="tool">
    <div class="keys"><span class="key key--wide">FILL</span></div>
    <h3>2 · Plaatje erin</h3>
    <p>Teken een kleinere rechthoek. Kies bij <strong>Fill → Image</strong> en je schurk.</p>
    <div class="layers" aria-label="Lijst met schaalopties voor een plaatje: Fill is goed, Stretch is fout">
      <div class="good">Fill <b>✓</b></div>
      <div class="bad">Stretch <b>✗</b></div>
    </div>
  </div>
  <div class="tool">
    <div class="keys"><span class="key">T</span></div>
    <h3>3 · Naam, prijs, knop</h3>
    <p>Typ naam en prijs. Maak een knop <strong>BEKIJK</strong> met <strong>R</strong> en <strong>T</strong>.</p>
  </div>
  <div class="tool">
    <div class="keys"><span class="key key--sm">⌘ G</span></div>
    <h3>4 · Groeperen</h3>
    <p>Selecteer alles met <strong>Shift + klik</strong>. Druk op <strong>Ctrl/⌘ G</strong>. Noem de groep <strong>Kaartje</strong>.</p>
    <div class="layers" aria-label="Lagenpaneel: Group 1 is fout, Kaartje is goed">
      <div class="bad">Group 1 <b>✗</b></div>
      <div class="good">Kaartje <b>✓</b></div>
    </div>
  </div>
</div>

<div class="hotkeys">
  <span class="k-label">Vast? Probeer dit</span>
  <div><span class="key key--sm">Shift + klik</span>meer dingen kiezen</div>
  <div><span class="key key--sm">Alt/⌥ + slepen</span>kopie maken</div>
  <div><span class="key key--sm">Ctrl/⌘ Z</span>terug</div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">06</span></div>

Note: **Gagné 4 + 5: voordoen, "ik doe, wij doen" (± 12 min, hele klas doet mee).** Doe elke stap live voor in je eigen Figma op het digibord; leerlingen doen hem na en steken hun hand op voor je doorgaat. Zoom in (Ctrl/⌘ + scroll) zodat de achterste rij het ziet. **1:** druk op R, teken ± 280 × 400 px, rechts bij Corner radius 16 en Fill #1F1430. Zeg: "Dit is de verpakking van je poppetje." **2:** nieuwe rechthoek ± 240 × 240 px in de kaart. Selecteer hem, klik bij Fill op het blokje en kies Image, of sleep een plaatje erop. **Let op:** laat de schaal op *Fill* staan, anders wordt je schurk uitgerekt; dit is de meest gemaakte fout. **3:** T voor naam (kopjes-font, 24 px) en prijs (accentkleur), daaronder een knop BEKIJK in dezelfde stijl als SHOP NU (R + T, groeperen). **4:** selecteer alle onderdelen van het kaartje met Shift + klik in het lagenpaneel of sleep een selectiekader eromheen, Ctrl/⌘ G, dubbelklik op de naam in het lagenpaneel en typ "Kaartje". **Waarom groeperen?** "Anders kopieer je maar één onderdeel." **Veelgemaakte fouten:** onderdelen buiten de kaart, niet gegroepeerd, plaatje uitgerekt. **Check (handen op):** "Wie heeft een gegroepeerd kaartje met een plaatje erin?" Ga pas door als (bijna) iedereen zover is. **Differentiatie:** KB/GL die voorlopen proberen Shift + A (Auto layout) om de kaart te maken: de kaart groeit dan vanzelf mee met de tekst.

---

<p class="kicker">Blok 3 · Sprint 1 · Opdracht 11 · Overzichtspagina</p>

## Sprint 1: maak 6 schurken van 1 kaartje

<div class="sprint">
  <div>
    <div class="mock mock--focus" role="img" aria-label="Voorbeeld van een uitgewerkte overzichtspagina in donkere schurkenstijl. Het rooster is uitgelicht: zes productkaartjes in twee rijen van drie, elk met een plaatje, een naam, een prijs en een groene knop Bekijk. Links staat een filterkolom."><div class="wf-bar"><i></i><i></i><i></i></div><div class="mock-body">
      <div class="mk-head mk-zone"><span class="mk-logo"></span><span class="mk-name">MEGA VILLAINS INC.</span><span class="mk-search">Zoek een schurk...</span><span class="mk-menu"><span>Home</span><span style="color:var(--mv-neon)">Alle Figuren</span><span>Game Boeven</span><span>Comic Boeven</span></span><span class="mk-cart"></span></div>
      <span class="mk-ptitle mk-zone">Alle <b>Figuren</b></span>
      <div class="mk-side mk-zone on"><div class="mk-filter"><span>FILTER</span><i></i><i></i><i></i></div><div class="mk-grid"><div class="mk-pcard"><div class="pic"></div><b>DR. DUISTER</b><div class="row2"><span>€ 29,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>BARON BLOED</b><div class="row2"><span>€ 24,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>KAPITEIN KAAK</b><div class="row2"><span>€ 34,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>LADY LEEG</b><div class="row2"><span>€ 27,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>MEESTER MOORD</b><div class="row2"><span>€ 31,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>KONING KRAAK</b><div class="row2"><span>€ 22,99</span><span>BEKIJK</span></div></div></div></div>
      <div class="mk-foot mk-zone">Contact · FAQ · Verzending · © Mega Villains Inc.</div>
    </div></div>
  </div>
  <ol class="steps steps--sm">
    <li><span>Zet je kaartje onder de <strong>paginatitel</strong> en maak een kopie met <strong>Ctrl/⌘ D</strong>.</span></li>
    <li><span>Maak <strong>6 kaartjes</strong> in 2 rijen van 3. Wissel <strong>game</strong> en <strong>comic</strong> af.</span></li>
    <li><span>Vervang bij elk kaartje <strong>plaatje, naam en prijs</strong>. Elke schurk is anders!</span></li>
  </ol>
  <div class="timer timer--lg" data-timer="35:00" role="group" aria-label="Sprint 1-timer 35 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">35:00</span><span class="t-label">Sprint 1 · Overzicht</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">07</span></div>

Note: **Gagné 6 + 7: prestatie uitlokken en feedback (35 min).** Start de timer. Laat na ± 10 minuten, als de meesten één kaartje klaar hebben, de korte demo op slide 8 zien. **Tips bij het rondlopen:** titel in het kopjes-font (ALLE FIGUREN), 40–48 px. Frame langer maken als het rooster niet past (Les 4, Figma-truc). Kaartje 280 × 400 px, ruimte ertussen ± 24 px; drie naast elkaar in 1440 px past ruim. Plaatje vervangen: kaartje niet uit elkaar halen, klik op het plaatje, Fill → Image (of dubbelklikken tot je de laag in de groep kiest). Game en comic afwisselen zodat je het verschil ziet; geen helden. **Veelgemaakte fouten:** kaartjes die niet precies even groot zijn (kopieer het kaartje, trek hem niet opnieuw), plaatje uitgerekt, tekst onleesbaar op een donker plaatje, dingen die naast het frame staan. Vraag: "Waar zie je meteen dat dit een game-schurk is?" **Voldoende:** 6 kaartjes met foto, naam, prijs en knop. **Goed:** gelijke afstanden, dezelfde knopstijl als SHOP NU, en alleen de accentkleur op knoppen en prijs. **Differentiatie:** BB maakt 6 kaartjes zonder filters; KB/GL zetten de kaartjes in een Auto layout (Shift + A) of maken er een component van (Ctrl/⌘ Alt/⌥ K) en voegen filters toe (slide 9).

---

<p class="kicker">Blok 3 · Demo 2 · Halverwege Sprint 1</p>

## Netjes in een rooster: de kopieer-truc

<div class="row" style="margin-top:22px;align-items:stretch">
  <div class="col">
    <div class="panel" style="flex:1">
      <span class="k">Drie kaartjes in een rij</span>
      <ol class="steps steps--sm" style="margin-top:12px">
        <li><span>Selecteer je kaartje. Druk <strong>Ctrl/⌘ D</strong> en sleep de kopie <strong>één stuk</strong> naar rechts.</span></li>
        <li><span>Druk nog een keer <strong>Ctrl/⌘ D</strong>. Figma <strong>herhaalt de afstand</strong>.</span></li>
      </ol>
    </div>
  </div>
  <div class="col">
    <div class="panel panel--neon" style="flex:1">
      <span class="k">Een tweede rij</span>
      <ol class="steps steps--sm" style="margin-top:12px">
        <li><span>Selecteer de <strong>hele rij</strong> met een selectiekader.</span></li>
        <li><span><strong>Ctrl/⌘ D</strong> en sleep <strong>recht omlaag</strong>. Houd <strong>Shift</strong> ingedrukt.</span></li>
      </ol>
    </div>
  </div>
</div>

<div class="defbox defbox--sm" style="margin-top:20px;padding:12px 22px">
  <span class="k">Controleer je afstanden</span>
  <p style="font-size:21px">Selecteer een kaartje en houd <strong>Alt/⌥</strong> ingedrukt: Figma laat de <strong>afstand</strong> tot de buurman zien. Overal gelijk? Dan is het netjes.</p>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">08</span></div>

Note: **Gagné 4 + 5: voordoen (± 3 min, midden in sprint 1).** Pauzeer de timer niet; houd het kort. Stop de klas als de meesten één kaartje hebben. Doe live voor: kaartje selecteren, Ctrl/⌘ D, de kopie met de muis naar rechts slepen en loslaten; druk dan nogmaals Ctrl/⌘ D: Figma plaatst de volgende kopie op dezelfde afstand (dit werkt omdat je net gekopieerd en verplaatst hebt). Gebruik Shift tijdens het slepen om recht te blijven. Dan alle drie selecteren (selectiekader), Ctrl/⌘ D en recht omlaag slepen voor rij 2. Laat tot slot zien hoe Alt/⌥ de afstanden toont (roze labels). Zeg: "Werk één keer, gebruik zes keer." **Veelgemaakte fouten:** Ctrl/⌘ D drukken zonder eerst te verplaatsen (dan staat de kopie precies óp het origineel), of de kopie met de pijltoetsen verplaatsen en de afstand kwijtraken. Vervolgens: elk plaatje en elke naam vervangen. **Check (hand op):** "Wie heeft nu 3 kaartjes naast elkaar?" **Differentiatie:** KB/GL: zet de zes kaartjes in één frame met Auto layout (Shift + A) en kijk wat er gebeurt als je de ruimte tussen de kaartjes aanpast.

---

<p class="kicker">Extra · Voor snelle makers</p>

## Klaar? Voeg filters toe en kijk hoe een pro het doet

<div class="row" style="margin-top:16px;align-items:flex-start">
  <div class="col" style="flex:0 0 470px">
    <div class="panel panel--neon" style="padding:16px 20px">
      <span class="k">Filterkolom · Extra</span>
      <ol class="steps steps--sm" style="margin-top:8px">
        <li style="font-size:18px"><span>Teken links een <strong>kolom</strong> naast je rooster.</span></li>
        <li style="font-size:18px"><span>Zet erin: <strong>Game</strong>, <strong>Comic</strong> en <strong>Prijs</strong>, elk met een vinkvakje.</span></li>
        <li style="font-size:18px"><span><strong>Groepeer</strong> de kolom en noem hem <strong>Filters</strong>.</span></li>
      </ol>
    </div>
  </div>
  <div class="col">
    <span class="k-label">Video · Een productkaart met Auto layout</span>
    <figure class="embed" style="margin-top:6px;width:500px">
      <iframe data-src="https://www.youtube-nocookie.com/embed/BiglAP52WcM" title="Video: een productkaart maken met Auto layout in Figma (Engels, 5 minuten)" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
    </figure>
    <div class="defbox defbox--sm" style="margin-top:12px;padding:10px 18px">
      <span class="k">Kijkvraag</span>
      <p style="font-size:19px">Wat gebeurt er met de kaart als je de tekst langer maakt?</p>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">09</span></div>

Note: **Gagné 6 + 9: toepassen en transfer, differentiatie (geen vaste tijd; voor wie klaar is met de 6 kaartjes).** Laat deze slide pas zien als de eerste leerlingen klaar zijn, of noem hem bij het rondlopen. Niet klassikaal bekijken. **Video:** "Product Card UI Design for eCommerce App in Figma Using Auto Layout" (kanaal PixelNP, ± 5 min, Engels). Zet op YouTube de ondertiteling aan en kies bij de instellingen Ondertitels, Automatisch vertalen, Nederlands. **Bekijk de video vooraf zelf even**: titel, kanaal en lengte zijn gecontroleerd, de inhoud nog niet. Het gaat om Auto layout: een kaart die vanzelf meegroeit met tekst en plaatje. Kijkvraag op de slide: "Wat gebeurt er met de kaart als je de tekst langer maakt?" (hij groeit mee). **Werkt de video niet?** Open https://www.youtube.com/watch?v=BiglAP52WcM, of laat de leerlingen zelf zoeken op "Figma auto layout product card". Alternatief in het Engels van Figma zelf: "Figma in 5: Auto Layout" (https://www.youtube.com/watch?v=TyaGpGDFczw, ± 7 min, uit 2020, interface iets anders). **Filters:** een kolom links met de keuzes Game, Comic en Prijs, elk met een vinkvakje (kleine rechthoek met rand). Het hoeft niet te werken; in Les 6 maken we alleen de knoppen klikbaar. **Voldoende:** filterkolom met 3 keuzes. **Goed:** kolom netjes uitgelijnd en in dezelfde stijl als de kaartjes.

---

<!-- .slide: data-state="pauze" -->

<p class="kicker">Blok 4 · Pauze · 15 minuten</p>

<div class="row" style="align-items:center">
  <div class="col">
    <p class="break-title">Pauze!</p>
    <h2 style="font-size:36px;margin-top:22px;max-width:640px">Je Overzichtspagina staat! Na de pauze: de Detailpagina.</h2>
    <ul class="checklist" style="margin-top:24px">
      <li>Even weg van de iMac</li>
      <li>Loop een rondje</li>
      <li>Laat je Figma-tabblad openstaan</li>
    </ul>
    <p class="back-at">Terug om <span data-back-at="15">over 15 min</span></p>
  </div>
  <div class="col" style="flex:0 0 320px">
    <div class="timer timer--lg" data-timer="15:00" role="group" aria-label="Pauze-timer 15 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">15:00</span><span class="t-label">Pauze</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">10</span></div>

Note: **Pauze (15 min).** Start de timer als de pauze begint; "Terug om" vult zich vanzelf in. Complimenteer de klas met de 6 schurken. Kijk rond wie nog geen 6 kaartjes heeft; die krijgen na de pauze 3 min hulp. Zet je demobestand klaar bij Pagina 3 (kopie van je Overzichtspagina met alleen Header en Footer, plus één kaartje apart).

---

<p class="kicker">Blok 5 · Opdracht 11 · Pagina 3</p>

## Pagina 3: hier beslis je om te kopen

<div class="row" style="margin-top:6px;align-items:stretch">
  <div class="col" style="flex:0 0 520px">
    <span class="k-label">Wireframe 3 · de indeling</span>
    <div class="wf wf--lg" style="height:330px" role="img" aria-label="Wireframe van de detailpagina met drie genummerde delen: 1 links de grote productfoto met drie kleine fotovakjes, 2 rechts naam, grote prijs, aantal kiezen en de grote knop in winkelwagen, 3 onderaan drie gerelateerde producten"><div class="wf-bar"><i></i><i></i><i></i></div><div class="wf-body">
      <div class="wf-head"><span class="wf-x" style="width:26px;height:22px"></span><span class="wf-l" style="width:40px"></span><span class="wf-search"></span><span class="wf-l" style="width:34px"></span></div>
      <div class="wf-detail">
        <div class="wf-detail-col" style="position:relative"><em class="wf-n" style="position:absolute;top:-6px;right:-6px;z-index:2">1</em><div class="wf-x"></div><div class="wf-thumbs"><div class="wf-x"></div><div class="wf-x"></div><div class="wf-x"></div></div></div>
        <div class="wf-info" style="position:relative"><em class="wf-n" style="position:absolute;top:-6px;right:-6px;z-index:2">2</em><div class="wf-lines"><i class="t"></i><i class="w1"></i><i class="w2"></i></div><span class="wf-price">€ 34,99</span><div class="wf-qty"><i></i><i></i><i></i></div><div class="wf-btn wf-btn--lg">IN WINKELWAGEN</div></div>
      </div>
      <div class="wf-related" style="position:relative"><em class="wf-n" style="position:absolute;top:-8px;right:-6px;z-index:2">3</em><div class="wf-x"></div><div class="wf-x"></div><div class="wf-x"></div></div>
    </div></div>
  </div>
  <div class="col">
    <span class="k-label">Zet hem nu klaar</span>
    <ol class="steps steps--sm" style="margin-top:6px">
      <li><span>Kopieer <strong>2. Overzichtspagina</strong> met <strong>Ctrl/⌘ D</strong>. Noem hem <strong>3. Detailpagina</strong>.</span></li>
      <li><span>Haal het <strong>midden weg</strong>. Header en Footer blijven staan.</span></li>
      <li><span>Kies <strong>één schurk</strong> uit je rooster. Dat is jouw favoriet!</span></li>
    </ol>
    <div class="layers" style="margin-top:14px;font-size:18px" aria-label="Lagenpaneel met drie frames: 1. Homepage, 2. Overzichtspagina en 3. Detailpagina, allemaal goed">
      <div class="good">1. Homepage <b>✓</b></div>
      <div class="good">2. Overzichtspagina <b>✓</b></div>
      <div class="good">3. Detailpagina <b>✓</b></div>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">11</span></div>

Note: **Gagné 1 + 4: aandacht terug en inhoud presenteren (10 min).** Vraag na de pauze: "Wat wil je weten voor je iets koopt?" (wat is het, hoe groot, wat kost het, kan ik het kopen?). Wijs de drie delen aan: foto (1), informatie en koopknoppen (2), gerelateerde producten (3). Koppel aan les 1: "Hier beslis je. De knop is groot en de prijs ook." **Doe stap 1 en 2 samen voor:** klik op de framenaam (niet op iets in het frame!), Ctrl/⌘ D, hernoem; selecteer in het lagenpaneel het rooster en de titel (Shift-klik) en druk Delete. Let op: de Footer moet na het weghalen nog onderaan blijven; sleep het frame langer of korter via de onderrand indien nodig. Kies in je demo een schurk en zet het kaartje apart naast het frame om uit te kopiëren. **Check (handen op):** "Wie heeft drie frames onder elkaar of naast elkaar?" **Voldoende/Goed:** zie de volgende sprints. **Differentiatie:** KB/GL maken een kleine schets van de volgorde op papier.

---

<p class="kicker">Blok 5 · Sprint 2 · Opdracht 11 · Foto &amp; informatie</p>

## Sprint 2: bouw de foto en de informatie

<div class="sprint">
  <div>
    <div class="mock mock--focus" role="img" aria-label="Voorbeeld van een uitgewerkte detailpagina in donkere schurkenstijl. De linkerhelft is uitgelicht: een grote foto van een schurk met onder de foto drie kleine fotovakjes. Rechts staan de naam Dr. Duister, de herkomst, de prijs 29,99 euro, aantal kiezen en de groene knop In winkelwagen."><div class="wf-bar"><i></i><i></i><i></i></div><div class="mock-body">
      <div class="mk-head mk-zone"><span class="mk-logo"></span><span class="mk-name">MEGA VILLAINS INC.</span><span class="mk-search">Zoek een schurk...</span><span class="mk-menu"><span>Home</span><span style="color:var(--mv-neon)">Alle Figuren</span><span>Game Boeven</span><span>Comic Boeven</span></span><span class="mk-cart"></span></div>
      <div class="mk-detail mk-zone on"><div class="mk-photo"><div class="big"><svg viewBox="0 0 200 240" aria-hidden="true"><path d="M30 168 C10 182 2 210 0 240 L200 240 C198 210 190 182 170 168 C130 152 70 152 30 168 Z" fill="#1A1026" stroke="#5A3A8A" stroke-width="2"/><path d="M100 8 C58 8 36 46 34 92 C32 124 40 146 30 168 C70 152 130 152 170 168 C160 146 168 124 166 92 C164 46 142 8 100 8 Z" fill="#1F1430" stroke="#6A4A9A" stroke-width="2"/><ellipse cx="100" cy="104" rx="38" ry="46" fill="#05030A"/><g fill="#A6E22E"><ellipse cx="85" cy="102" rx="10" ry="3.5" transform="rotate(14 85 102)"/><ellipse cx="115" cy="102" rx="10" ry="3.5" transform="rotate(-14 115 102)"/></g></svg></div><div class="mk-thumbs"><i></i><i></i><i></i></div></div><div class="mk-info"><span class="nm">Dr. Duister</span><span class="from">Mega Villains Originals · 18 cm · pvc</span><span class="mk-price">€ 29,99</span><span class="mk-qty"><i>−</i>1<i>+</i></span><span class="mk-buy">IN WINKELWAGEN</span></div></div>
      <div class="mk-related mk-zone"><i></i><i></i><i></i></div>
      <div class="mk-foot mk-zone">Contact · FAQ · Verzending · © Mega Villains Inc.</div>
    </div></div>
  </div>
  <ol class="steps steps--sm">
    <li><span>Zet links een <strong>grote foto</strong> van je schurk. Zet er <strong>3 kleine</strong> onder.</span></li>
    <li><span>Typ rechts de <strong>naam</strong> en waar hij vandaan komt (game of comic).</span></li>
    <li><span>Zet de <strong>prijs groot</strong> in je accentkleur. Typ 2 regels <strong>info</strong>: grootte en materiaal.</span></li>
  </ol>
  <div class="timer timer--lg" data-timer="25:00" role="group" aria-label="Sprint 2-timer 25 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">25:00</span><span class="t-label">Sprint 2 · Foto &amp; info</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">12</span></div>

Note: **Gagné 6 + 7: prestatie uitlokken en feedback (25 min).** Start de timer en loop rond. **Tips:** grote foto ± 560 × 560 px; kleine vakjes ± 160 × 160 px met 3 versies van dezelfde schurk (of zoek 2 extra plaatjes, of herhaal hetzelfde plaatje zo nodig). Naam 48 px kopjes-font; prijs 56 px accentkleur (het grootste getal op de pagina); infoblok 20 px, licht op donker (bijvoorbeeld "18 cm hoog · pvc"). Kies bij herkomst: "Uit de game ..." of "Uit de comic ...". Alles onder "3. Detailpagina" in het lagenpaneel. **Veelgemaakte fouten:** foto uitgerekt (houd Shift ingedrukt bij het vergroten), prijs te klein, tekst te klein of te laag contrast. Vraag: "Waarom is de prijs groot?" (de koper wil dat meteen weten). **Voldoende:** grote foto, naam, prijs en minstens één infoblok. **Goed:** 3 kleine foto's, herkomst, duidelijk verschil in grootte tussen naam, prijs en info, alles uitgelijnd. **Differentiatie:** BB laat de kleine foto's weg als de tijd krap is; KB/GL voegen een review met sterren toe (★★★★☆) of een tweede infoblok.

---

<p class="kicker">Blok 5 · Demo 3 · Doe mee!</p>

## Koopknoppen en gerelateerde producten

<div class="tools" style="grid-template-columns:repeat(3,1fr)">
  <div class="tool">
    <div class="keys"><span class="key key--wide">− 1 +</span></div>
    <h3>1 · Aantal kiezen</h3>
    <p>Maak met <strong>O</strong> en <strong>Shift</strong> twee cirkels. Typ <strong>−</strong> en <strong>+</strong>, in het midden het getal <strong>1</strong>.</p>
  </div>
  <div class="tool">
    <div class="keys"><span class="key key--wide">KOOP</span></div>
    <h3>2 · Grote knop</h3>
    <p><strong>IN WINKELWAGEN</strong> is de <strong>grootste</strong> en <strong>felste</strong> knop op de pagina.</p>
    <div class="fillbar"><i style="background:#A6E22E"></i>#A6E22E</div>
  </div>
  <div class="tool">
    <div class="keys"><span class="key">K</span></div>
    <h3>3 · Kleiner maken</h3>
    <p>Kopieer 3 kaartjes onderaan. Druk op <strong>K</strong> (Scale) en maak ze kleiner <strong>zonder uitrekken</strong>.</p>
    <div class="layers" aria-label="Twee manieren om een kaartje kleiner te maken: de schaaltool K is goed, de rand slepen is fout omdat het plaatje dan uitrekt">
      <div class="good">Tool K <b>✓</b></div>
      <div class="bad">Rand slepen <b>✗</b></div>
    </div>
  </div>
</div>

<div class="defbox defbox--sm" style="margin-top:20px;padding:12px 22px">
  <span class="k">Waarom schalen?</span>
  <p style="font-size:21px">Met <strong>K</strong> worden plaatje én tekst <strong>samen</strong> kleiner. Zo blijft alles netjes in verhouding.</p>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">13</span></div>

Note: **Gagné 4 + 5: voordoen (± 5 min, voor sprint 3).** Doe live voor en laat meedoen. **1:** O voor een cirkel (Shift voor een perfecte cirkel), 40 × 40 px, rand in plaats van Fill; typ − en + met T in het midden. Daartussen het getal 1. Groepeer alles en noem het "Aantal". **2:** rechthoek (R) 400 × 64 px, Fill accentkleur, tekst IN WINKELWAGEN in het kopjes-font, zwart op neongroen (goed contrast). Zeg: "Dit is de knop die de winkel moet laten verdienen: de grootste en de felste." Vergelijk met de BEKIJK-knop op het kaartje: kleiner. **3:** kopieer drie kaartjes van je Overzichtspagina, plak ze onder de koopknoppen; selecteer één kaartje (de groep) en druk op K. Sleep aan een hoek: de schaaltool houdt de verhouding vanzelf. Alle drie even groot maken: kopieer het kleine kaartje met Ctrl/⌘ D en vul de rest in. **Veelgemaakte fout:** de groep op de normale manier vergroten of verkleinen; plaatje en tekst rekken dan uit. **Check (handen op):** "Wie heeft de knop IN WINKELWAGEN als grootste knop?" **Differentiatie:** KB/GL maken van het aantal-blok een component (Ctrl/⌘ Alt/⌥ K) of zetten het in een Auto layout (Shift + A).

---

<p class="kicker">Blok 5 · Sprint 3 · Opdracht 11 · Koopblok</p>

## Sprint 3: bouw je koopblok

<div class="sprint">
  <div>
    <div class="mock mock--focus" role="img" aria-label="Voorbeeld van een uitgewerkte detailpagina in donkere schurkenstijl. De onderkant van de pagina is uitgelicht: onder de foto en de prijs staan het aantal kiezen met min en plus, de grote groene knop In winkelwagen, en daaronder drie kleine gerelateerde producten."><div class="wf-bar"><i></i><i></i><i></i></div><div class="mock-body">
      <div class="mk-head mk-zone"><span class="mk-logo"></span><span class="mk-name">MEGA VILLAINS INC.</span><span class="mk-search">Zoek een schurk...</span><span class="mk-menu"><span>Home</span><span style="color:var(--mv-neon)">Alle Figuren</span><span>Game Boeven</span><span>Comic Boeven</span></span><span class="mk-cart"></span></div>
      <div class="mk-detail mk-zone on"><div class="mk-photo"><div class="big"><svg viewBox="0 0 200 240" aria-hidden="true"><path d="M30 168 C10 182 2 210 0 240 L200 240 C198 210 190 182 170 168 C130 152 70 152 30 168 Z" fill="#1A1026" stroke="#5A3A8A" stroke-width="2"/><path d="M100 8 C58 8 36 46 34 92 C32 124 40 146 30 168 C70 152 130 152 170 168 C160 146 168 124 166 92 C164 46 142 8 100 8 Z" fill="#1F1430" stroke="#6A4A9A" stroke-width="2"/><ellipse cx="100" cy="104" rx="38" ry="46" fill="#05030A"/><g fill="#A6E22E"><ellipse cx="85" cy="102" rx="10" ry="3.5" transform="rotate(14 85 102)"/><ellipse cx="115" cy="102" rx="10" ry="3.5" transform="rotate(-14 115 102)"/></g></svg></div><div class="mk-thumbs"><i></i><i></i><i></i></div></div><div class="mk-info"><span class="nm">Dr. Duister</span><span class="from">Mega Villains Originals · 18 cm · pvc</span><span class="mk-price">€ 29,99</span><span class="mk-qty"><i>−</i>1<i>+</i></span><span class="mk-buy">IN WINKELWAGEN</span></div></div>
      <div class="mk-related mk-zone on"><i></i><i></i><i></i></div>
      <div class="mk-foot mk-zone">Contact · FAQ · Verzending · © Mega Villains Inc.</div>
    </div></div>
  </div>
  <ol class="steps steps--sm">
    <li><span>Maak <strong>− 1 +</strong> onder de prijs.</span></li>
    <li><span>Bouw de <strong>IN WINKELWAGEN</strong>-knop: de grootste en felste knop.</span></li>
    <li><span>Zet onderaan <strong>3 kleine kaartjes</strong> als gerelateerde producten.</span></li>
  </ol>
  <div class="timer timer--lg" data-timer="25:00" role="group" aria-label="Sprint 3-timer 25 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">25:00</span><span class="t-label">Sprint 3 · Koopblok</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">14</span></div>

Note: **Gagné 6 + 7: prestatie uitlokken en feedback (25 min).** Start de timer. Het voorbeeld is een model, geen kopieeropdracht. **Tips bij het rondlopen:** aantal-blok groeperen en uitlijnen onder de prijs; knop op dezelfde breedte als het infoblok. Gerelateerde producten: kopieer drie kaartjes uit "2. Overzichtspagina", maak ze met K kleiner, zet er een kopje "Dit vind je ook leuk" boven. Kies schurken van de andere categorie (game als jouw schurk comic is) zodat het gevarieerd is. Eventueel frame langer maken. **Veelgemaakte fouten:** koopknop kleiner dan de BEKIJK-knop, knop niet in de accentkleur, kaartjes uitgerekt (gebruik K), iets buiten het frame. Vraag: "Welke knop zie je het eerst?" **Voldoende:** aantal kiezen, knop IN WINKELWAGEN en 3 gerelateerde kaartjes. **Goed:** de knop is het felste en grootste element, de gerelateerde producten staan netjes uitgelijnd met gelijke afstanden en de kleuren en fonts komen uit het moodboard. **Differentiatie:** BB: aantal-blok en knop, de gerelateerde producten alleen met plaatjes; KB/GL: naam en prijs bij de gerelateerde producten en een tweede, rustigere knop "Op verlanglijst".

---

<p class="kicker">Blok 6 · Eindcheck · Alvast voor Les 6</p>

## Check je werk: waar gaat elke knop naartoe?

<div class="row" style="margin-top:14px">
  <div class="col">
    <ol class="steps steps--sm">
      <li><span><strong>Check met je buur:</strong> zijn de 3 pagina's af, met dezelfde Header en Footer?</span></li>
      <li><span>Bedenk bij elke knop: <strong>waar gaat hij heen?</strong></span></li>
      <li><span>Zijn alle drie je frames <strong>goed genoemd</strong> (1, 2, 3)?</span></li>
    </ol>
    <div class="zones" style="margin-top:14px;gap:8px">
      <div class="zone" style="padding:8px 14px"><b style="font-size:26px">→</b><div><h3 style="font-size:19px">SHOP NU, Game Boeven en Comic Boeven</h3><p style="font-size:16px;margin-top:0">gaan naar <strong>2. Overzichtspagina</strong></p></div></div>
      <div class="zone" style="padding:8px 14px"><b style="font-size:26px">→</b><div><h3 style="font-size:19px">BEKIJK op een kaartje</h3><p style="font-size:16px;margin-top:0">gaat naar <strong>3. Detailpagina</strong></p></div></div>
      <div class="zone" style="padding:8px 14px"><b style="font-size:26px">→</b><div><h3 style="font-size:19px">Logo of Home in de Header</h3><p style="font-size:16px;margin-top:0">gaat terug naar <strong>1. Homepage</strong></p></div></div>
    </div>
  </div>
  <div class="col" style="flex:0 0 250px">
    <span class="k-label">Zo moet het eruitzien</span>
    <div class="layers" style="margin-top:6px;font-size:18px" aria-label="Lagenpaneel met drie frames: 1. Homepage, 2. Overzichtspagina en 3. Detailpagina, allemaal goed">
      <div class="good">1. Homepage <b>✓</b></div>
      <div class="good">2. Overzichtspagina <b>✓</b></div>
      <div class="good">3. Detailpagina <b>✓</b></div>
    </div>
  </div>
  <div class="col" style="flex:0 0 230px">
    <div class="timer timer--lg" data-timer="15:00" role="group" aria-label="Check-timer 15 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">15:00</span><span class="t-label">Check</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">15</span></div>

Note: **Gagné 7 + 9: feedback en transfer (15 min).** **Duo-check:** leerlingen kijken bij de buur: Header en Footer overal gelijk, 6 kaartjes even groot, grote foto en prijs, knop IN WINKELWAGEN het grootst, 3 gerelateerde kaartjes. Zelf feedback geven met top-tip-top. Wat ontbreekt, bouwt de eigenaar meteen bij of zet op de lijst voor de laatste les. **Knoppen:** dit is de voorbereiding op Les 6. Laat leerlingen hardop zeggen: "SHOP NU gaat naar ..." (Overzicht), "BEKIJK gaat naar ..." (Detail), "het logo gaat naar ..." (Homepage). Wie dit antwoord weet, kan volgende week sneller klikbaar maken. **Transfer:** "Elke webshop die je kent werkt zo: homepage, overzicht, detail." Vraag: "Welke andere winkels bouwen hun pagina's zo?" **Differentiatie:** KB/GL schrijven in het werkboekje een rijtje op: knop, pagina waar hij vandaan komt, pagina waar hij heen gaat.

---

<p class="kicker">Blok 6 · Showcase · Op het grote scherm</p>

## Laat zien: voelt dit als één webshop?

<div class="showq">
  <div class="q"><b>1</b><div><h3>Zijn alle kaartjes even groot en netjes uitgelijnd?</h3><p>Kijk naar de rij en de ruimte ertussen.</p></div></div>
  <div class="q"><b>2</b><div><h3>Is de koopknop de grootste en felste?</h3><p>Waar kijk je als eerste naar?</p></div></div>
  <div class="q"><b>3</b><div><h3>Voelen 1, 2 en 3 als één webshop?</h3><p>Zelfde Header, Footer, kleuren en fonts.</p></div></div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">16</span></div>

Note: **Gagné 7: feedback geven (± 6 min).** Laat 2 uitwerkingen zien op het digibord: een Overzichtspagina en een Detailpagina, bij voorkeur van dezelfde leerling (vrijwilligers). Per vraag stemmen met duimen (omhoog, zijwaarts, omlaag); vraag twee leerlingen met een andere stem om uitleg. Bij vraag 3 de Homepage erbij zetten. Sluit af met top-tip-top en bedank de ontwerper. Koppel terug aan de beoordeling: alles aanwezig is Voldoende, vraag 1 en 2 maken het verschil voor Goed. Geen tijd? Laat één pagina zien.

---

<p class="kicker">Blok 6 · Afsluiting · Check</p>

## Klaar? Check deze 3 dingen

<div class="row" style="margin-top:18px;flex:0 0 auto">
  <div class="col">
    <div class="panel" style="flex:1">
      <span class="k">Heb je dit af?</span>
      <ul class="checklist">
        <li><span><strong>2. Overzichtspagina</strong> heeft 6 kaartjes.</span></li>
        <li><span><strong>3. Detailpagina</strong> heeft foto, prijs en koopknop.</span></li>
        <li><span>Alle frames hebben dezelfde <strong>Header en Footer</strong>.</span></li>
      </ul>
    </div>
  </div>
  <div class="col" style="flex:0 0 470px">
    <div class="panel panel--neon" style="flex:1">
      <span class="k">Volgende week · Les 6</span>
      <div class="next">
        <div><span>01</span>Je webshop klikbaar maken</div>
        <div><span>02</span>Door je eigen shop klikken en testen</div>
      </div>
    </div>
  </div>
</div>

<div class="defbox defbox--sm" style="margin-top:18px;padding:14px 22px">
  <span class="k">Exit-vraag · Vertel je buur</span>
  <p style="font-size:24px">Welke <strong>knop</strong> klik je volgende week als eerste aan, en waar gaat hij heen?</p>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 5</span><span class="num">17</span></div>

Note: **Gagné 8 + 9: beoordelen en transfer (± 4 min).** Lees de checklist voor: "Hand op als je alle drie de vinkjes hebt." Checklist in detail: Pagina 2 = Header, titel en 6 kaartjes met foto, naam, prijs en knop; Pagina 3 = grote foto, naam, grote prijs, info, aantal kiezen, koopknop en gerelateerde producten; Header en Footer zijn overal gelijk. Wie niet af is: eerste 15 min van Les 6, noteer wie dat zijn. **Exit-vraag:** 30 sec aan de buur, daarna 3 of 4 hardop. **Vooruitblik:** Les 6 maken we met Prototype in Figma de knoppen klikbaar en testen we de hele webshop; laat dat in 20 seconden zien op je demobestand (pijl van knop naar frame). Map MVI_Beelden bewaren. iMacs netjes afsluiten (Figma slaat zelf op). Sluit af met: "Goed gedaan, schurken. De winkel staat. Tot volgende week!"
