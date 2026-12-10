<!-- frontmatter
title: "Mega Villains Inc. — Les 6: Detailpagina en eerste klik-proef"
cohort: "2026-2027"
leerjaar: "vmbo jaar 2-3 (BB/KB/GL)"
module: 1
periode: 1
auteur: "GLR Creative Software Developer"
tags: ["Keuzevak", "MVI K09", "Applicatieontwikkeling", "vmbo", "Figma", "Overzichtspagina", "Filters", "Detailpagina", "Prototype", "Opdracht 11"]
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
  </svg>
</div>
<div class="bleed-content">
  <div class="bar" style="margin-top:120px"></div>
  <p class="kicker">GLR · Creative Software Developer · Keuzevak MVI K09 Applicatieontwikkeling</p>
  <h1 class="mv-logo" style="font-size:104px">Mega<br><b>Villains</b><small>Inc.</small></h1>
  <p class="lede" style="font-size:30px;color:var(--mv-soft);max-width:700px;margin-top:26px">Welkom bij Les 6! Vandaag maken we al je 3 pagina's compleet én klik je voor het eerst door je eigen shop.</p>
  <p style="margin-top:22px"><span class="pill">Les 6 · Detailpagina &amp; Eerste Klik-test</span></p>
  <div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">01</span></div>
</div>

Note: **Gagné 1: aandacht trekken (± 3 min; opstarten samen ± 10 min).** Laat deze slide staan bij binnenkomst. iMacs aan en Figma open op het bestand van vorige week. Openingszin: "Dit is de laatste ontwerples voor de kerstvakantie. Aan het eind klik je voor het eerst door je eigen webshop." **Voorbereiding docent:** je eigen Figma-demobestand met een afgeronde Homepage en Overzichtspagina, de map MVI_Beelden open op het digibord en een lege kopie van Pagina 3 (alleen Header en Footer) klaar voor de demo's. Tel af wie in Les 5 ontbrak: die leerlingen gaan zo naar Spoor B (slide 4).

---

<p class="kicker">Blok 1 · Op weg naar de kerstvakantie</p>

## Vandaag maak je alle 3 pagina's af en doe je een eerste klik-proef

<div class="falls" style="margin-top:26px" role="img" aria-label="Drie stappen voor vandaag: eerst de Overzichtspagina afmaken met 6 verschillende schurken, daarna de Detailpagina bouwen, en als finale in Figma Prototype de eerste 2 kliklijnen trekken en op Play drukken.">
  <div class="fall fall--now" style="--i:0"><b>1</b><div><h3>2. Overzichtspagina af</h3><p>6 verschillende schurken. Extra: een filterkolom.</p></div><span class="wk">Eerst</span></div>
  <div class="fall" style="--i:1"><b>2</b><div><h3>3. Detailpagina bouwen</h3><p>Hier klikt je koper op IN WINKELWAGEN.</p></div><span class="wk">Daarna</span></div>
  <div class="fall" style="--i:2"><b>3</b><div><h3>Sneak Peek in Figma Prototype</h3><p>Je eerste 2 kliklijnen trekken en op Play (▶) drukken.</p></div><span class="wk">Finale</span></div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">02</span></div>

Note: **Gagné 1 + 2: aandacht en doelen delen (± 3 min).** Verwijs naar de roadmap van vorige week: Homepage staat, Overzicht en Detail zijn in aanbouw, klikbaar maken was voor "nu". Door de keuze voor kwaliteit voor haast doen we vandaag **alleen de eerste 2 kliklijnen**; het verbinden van het hele menu en het officieel testen doen we na de kerstvakantie. Zeg dat expliciet: dat haalt druk weg bij leerlingen die achterlopen. Vraag: "Waarom eerst Pagina 2 af, voor we Pagina 3 beginnen?" (Pagina 3 is een kopie van Pagina 2: wat daar mist, mist straks overal.)

---

<p class="kicker">Blok 1 · Planning</p>

## Dit gaan we vandaag doen

<div class="row" style="margin-top:4px">
  <div class="col">
    <div class="rows rows--tight">
      <div class="listrow listrow--time"><span class="n">45 min</span><div><h3>Kies je spoor: Pagina 2 afmaken</h3><p>6 unieke schurken + filters, of bijtrekken.</p></div></div>
      <div class="listrow listrow--time"><span class="n">25 min</span><div><h3>Pagina 3 klaarzetten + Sprint 1</h3><p>Grote foto, naam, prijs en info.</p></div></div>
      <div class="listrow listrow--time listrow--break"><span class="n">15 min</span><div><h3>Pauze</h3></div></div>
      <div class="listrow listrow--time"><span class="n">40 min</span><div><h3>Demo (K) + Sprint 2: koopblok</h3><p>Aantal, winkelwagen-knop en 3 suggesties.</p></div></div>
      <div class="listrow listrow--time"><span class="n">30 min</span><div><h3>Sneak Peek Prototype!</h3><p>2 blauwe pijlen trekken en klikken met ▶.</p></div></div>
      <div class="listrow listrow--time"><span class="n">15 min</span><div><h3>Showcase &amp; vakantie-check</h3><p>Elkaars shops op het grote scherm.</p></div></div>
    </div>
  </div>
  <div class="col" style="flex:0 0 360px;justify-content:center">
    <div class="panel panel--neon">
      <span class="k">Aan het eind van de les heb je…</span>
      <ul class="checklist" style="margin-top:4px">
        <li>6 verschillende schurken op Pagina 2</li>
        <li>een complete Detailpagina op Pagina 3</li>
        <li>je eerste klikroute van Home naar Detail</li>
      </ul>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">03</span></div>

Note: **Gagné 2: doelen delen (± 3 min).** Tijd (180 min): 10 opstarten, 45 sporen, 25 Pagina 3 (5 klaarzetten + 20 sprint 1), 15 pauze, 40 na de pauze (10 demo + 30 sprint 2), 30 Prototype (10 demo + 20 klik-proef), 15 showcase en afsluiting. Lees de drie punten rechts voor en vraag: "Welk punt is voor jou het spannendst?" (handen). Benadruk: het is oké als je vandaag nog niet alles hebt; de eerste 15 min na de kerstvakantie zijn voor wie nog iets mist. Check of iedereen zijn Figma-bestand open heeft.

---

<p class="kicker">Blok 2 · Twee sporen · Pagina 2</p>

## Zorg eerst dat jouw Overzichtspagina eruitziet als een echte schurken-winkel

<div class="row" style="margin-top:16px;align-items:stretch">
  <div class="col">
    <div class="panel panel--neon" style="flex:1;padding:16px 20px">
      <span class="k">Spoor A · Ik was er vorige week</span>
      <p style="font-size:19px;margin-bottom:10px">Maak je rooster af.</p>
      <ol class="steps steps--sm">
        <li style="font-size:18px"><span><strong>6 unieke schurken:</strong> 3 game + 3 comic, geen helden. Elk met foto, naam, prijs en <strong>BEKIJK</strong>.</span></li>
        <li style="font-size:18px"><span><strong>Afstand-check:</strong> houd <strong>Alt/⌥</strong> ingedrukt. Overal evenveel ruimte?</span></li>
        <li style="font-size:18px"><span><strong>Extra:</strong> klaar? Bouw een filterkolom (volgende slide).</span></li>
      </ol>
    </div>
  </div>
  <div class="col">
    <div class="panel" style="flex:1;padding:16px 20px">
      <span class="k">Spoor B · Ik was vorige week afwezig</span>
      <p style="font-size:19px;margin-bottom:10px">Haal je achterstand in, vooraan bij de docent.</p>
      <ol class="steps steps--sm">
        <li style="font-size:18px"><span>Kopieer <strong>1. Homepage</strong> met <strong>Ctrl/⌘ D</strong>. Noem hem <strong>2. Overzichtspagina</strong>. Haal het midden weg.</span></li>
        <li style="font-size:18px"><span>Bouw <strong>1 kaartje</strong>: foto (<strong>Fill → Image</strong>), naam, prijs en <strong>BEKIJK</strong>. Groepeer met <strong>Ctrl/⌘ G</strong>.</span></li>
        <li style="font-size:18px"><span>Kopieer het kaartje naar <strong>2 rijen van 3</strong>. Vul 6 verschillende schurken in.</span></li>
      </ol>
    </div>
  </div>
  <div class="col" style="flex:0 0 230px">
    <div class="timer timer--lg" data-timer="45:00" role="group" aria-label="Sporen-timer 45 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">45:00</span><span class="t-label">Pagina 2 af</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">04</span></div>

Note: **Gagné 3 + 6: voorkennis activeren en prestatie uitlokken (45 min).** Vraag met handen: "Wie was er vorige week en heeft minstens één kaartje?" Spoor A. De rest en de afwezigen: Spoor B. Start de timer. **Spoor B vooraan:** groepeer die leerlingen bij jou en doe de eerste 10 min samen voor (Ctrl/⌘ D op 1. Homepage, midden leeg, kaartje bouwen zoals Les 5 slide 6, daarna Ctrl/⌘ D, Ctrl/⌘ D, en rij 2 met Shift). Daarna zelfstandig 6 schurken invullen; laat Spoor A-leerlingen die klaar zijn een buur helpen. **Spoor A, rondlopen:** kaartjes precies even groot (kopiëren, niet opnieuw trekken), plaatje op Fill en niet Stretch, geen helden, naam en prijs verschillen. **Voldoende (Opdracht 11, Pagina 2):** Header, Footer, paginatitel en 6 kaartjes met foto, naam, prijs en knop. **Goed:** gelijke afstanden (Alt/⌥), knop in dezelfde stijl als SHOP NU, game en comic herkenbaar. **Differentiatie:** BB: 6 kaartjes zonder filters is genoeg; KB/GL: filterkolom (slide 5) of Auto layout (Shift + A). **Na 45 min:** iedereen heeft 6 kaartjes; wie bijna klaar is, rondt dit tijdens Sprint 1 af. Zet je eigen Pagina 2 klaar voor de volgende slide.

---

<p class="kicker">Blok 2 · Extra · Voor snelle makers</p>

## Al 6 schurken klaar? Scoor extra punten met een Filterkolom aan de linkerkant

<div class="row" style="margin-top:14px;align-items:flex-start">
  <div class="col" style="flex:0 0 520px">
    <div class="panel panel--neon" style="padding:16px 20px">
      <span class="k">Filterkolom · Extra</span>
      <ol class="steps steps--sm" style="margin-top:8px">
        <li style="font-size:19px"><span>Teken links naast je rooster een <strong>smalle, donkere kolom</strong>.</span></li>
        <li style="font-size:19px"><span>Zet bovenaan <strong>FILTERS</strong>. Maak opties voor <strong>Categorie</strong> (Game Boeven, Comic Boeven) en <strong>Prijs</strong>, elk met een klein vierkant vinkvakje (<strong>R</strong>).</span></li>
        <li style="font-size:19px"><span>Selecteer alles, druk <strong>Ctrl/⌘ G</strong> en noem de groep <strong>Filters</strong>.</span></li>
      </ol>
    </div>
    <div class="defbox defbox--sm" style="margin-top:14px;padding:12px 20px">
      <span class="k">Tip</span>
      <p style="font-size:20px">Een filter laat de koper kiezen: alleen game of alleen comic. Eerst 6 schurken, dan pas filters.</p>
    </div>
  </div>
  <div class="col">
    <div class="mock mock--focus" role="img" aria-label="Voorbeeld van een uitgewerkte overzichtspagina in donkere schurkenstijl. Het rooster is uitgelicht: zes productkaartjes in twee rijen van drie, elk met een plaatje, een naam, een prijs en een groene knop Bekijk. Links staat een filterkolom."><div class="wf-bar"><i></i><i></i><i></i></div><div class="mock-body">
      <div class="mk-head mk-zone"><span class="mk-logo"></span><span class="mk-name">MEGA VILLAINS INC.</span><span class="mk-search">Zoek een schurk...</span><span class="mk-menu"><span>Home</span><span style="color:var(--mv-neon)">Alle Figuren</span><span>Game Boeven</span><span>Comic Boeven</span></span><span class="mk-cart"></span></div>
      <span class="mk-ptitle mk-zone">Alle <b>Figuren</b></span>
      <div class="mk-side mk-zone on"><div class="mk-filter"><span>FILTER</span><i></i><i></i><i></i></div><div class="mk-grid"><div class="mk-pcard"><div class="pic"></div><b>DR. DUISTER</b><div class="row2"><span>€ 29,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>BARON BLOED</b><div class="row2"><span>€ 24,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>KAPITEIN KAAK</b><div class="row2"><span>€ 34,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>LADY LEEG</b><div class="row2"><span>€ 27,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>MEESTER MOORD</b><div class="row2"><span>€ 31,99</span><span>BEKIJK</span></div></div><div class="mk-pcard"><div class="pic"></div><b>KONING KRAAK</b><div class="row2"><span>€ 22,99</span><span>BEKIJK</span></div></div></div></div>
      <div class="mk-foot mk-zone">Contact · FAQ · Verzending · © Mega Villains Inc.</div>
    </div></div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">05</span></div>

Note: **Gagné 5 + 6: leerhulp en differentiatie (geen vaste tijd; hoort bij de 45 min van slide 4).** Laat deze slide pas zien als de eerste leerlingen 6 schurken hebben, of noem hem bij het rondlopen. Niet klassikaal. De filters hoeven niet te werken; ze moeten er alleen goed uitzien. Vinkvakje = klein vierkant met rand (R, geen Fill). Hergebruik de stijl van de kaartjes: dezelfde donkere kleur, dezelfde fonts. **Voldoende:** kolom met 3 keuzes. **Goed:** netjes uitgelijnd met gelijke ruimte en in dezelfde stijl als de kaartjes (criterium 9.2.3.3, extra elementen). Zodra de timer van 45 min afloopt gaan we samen verder met Pagina 3, ook als de filters nog niet af zijn; ze mogen ze later afmaken. Wie al helemaal klaar is, helpt een Spoor B-buur.

---

<p class="kicker">Blok 3 · Opdracht 11 · Pagina 3</p>

## Pagina 3: hier beslist je koper om een schurk echt in de winkelwagen te leggen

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
    <span class="k-label">Zet hem nu samen klaar</span>
    <ol class="steps steps--sm" style="margin-top:6px">
      <li><span>Klik op de naam <strong>2. Overzichtspagina</strong> en druk <strong>Ctrl/⌘ D</strong>.</span></li>
      <li><span>Dubbelklik op de framenaam. Noem hem <strong>3. Detailpagina</strong>.</span></li>
      <li><span>Haal het <strong>midden weg</strong>. Header en Footer blijven staan.</span></li>
      <li><span>Kies <strong>één favoriete schurk</strong> voor de spotlight.</span></li>
    </ol>
    <div class="layers" style="margin-top:14px;font-size:18px" aria-label="Lagenpaneel met drie frames: 1. Homepage, 2. Overzichtspagina en 3. Detailpagina, allemaal goed">
      <div class="good">1. Homepage <b>✓</b></div>
      <div class="good">2. Overzichtspagina <b>✓</b></div>
      <div class="good">3. Detailpagina <b>✓</b></div>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">06</span></div>

Note: **Gagné 1 + 4: aandacht terug en inhoud presenteren (5 min, hele klas doet mee).** Vraag: "Wat wil je weten voor je iets koopt?" (wat is het, hoe groot, wat kost het, kan ik het kopen?). Wijs de drie delen van de wireframe aan: foto's links (1), info en koopknoppen rechts (2), gerelateerde producten onderaan (3). **Doe stap 1 t/m 3 live voor:** klik op de framenaam (niet op iets in het frame!), Ctrl/⌘ D, dubbelklik en hernoem; selecteer in het lagenpaneel het rooster en de paginatitel (Shift-klik) en druk Delete. De Footer moet onderaan blijven: sleep het frame langer of korter via de onderrand. Kies je schurk en zet zijn kaartje apart naast het frame. **Check (handen op):** "Wie heeft drie frames: 1. Homepage, 2. Overzichtspagina en 3. Detailpagina?" Loop langs wie Pagina 2 nog niet af had: zij kunnen met een lege Pagina 3 beginnen en Pagina 2 later afmaken. **Differentiatie:** KB/GL maken een korte papieren schets van de volgorde.

---

<p class="kicker">Blok 3 · Sprint 1 · Opdracht 11 · Foto &amp; informatie</p>

## Sprint 1: bouw links de grote productfoto en rechts de prijs en informatie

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
    <li><span>Zet links een <strong>grote foto</strong> van je schurk. Teken er <strong>3 kleine fotovakjes</strong> onder.</span></li>
    <li><span>Typ rechts groot de <strong>naam</strong>. Typ eronder uit welke <strong>game of comic</strong> hij komt.</span></li>
    <li><span>Zet de <strong>prijs extra groot</strong> in je felle accentkleur.</span></li>
    <li><span>Typ <strong>2 regels info</strong>: hoe groot (bijv. <strong>18&nbsp;cm</strong>) en welk materiaal (bijv. <strong>PVC</strong>).</span></li>
  </ol>
  <div class="timer timer--lg" data-timer="20:00" role="group" aria-label="Sprint 1-timer 20 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">20:00</span><span class="t-label">Sprint 1</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">07</span></div>

Note: **Gagné 6 + 7: prestatie uitlokken en feedback (20 min).** Start de timer en loop rond. Het voorbeeld (Dr. Duister, € 29,99) is een model, geen kopieeropdracht. **Tips:** grote foto ± 560 × 560 px (Shift ingedrukt bij het vergroten, anders rekt hij uit); kleine vakjes ± 160 × 160 px met dezelfde schurk of 2 extra plaatjes; naam 48 px kopjes-font; prijs 56 px in accentkleur, het grootste getal van de pagina; info 20 px, licht op donker. Kies bij herkomst: "Uit de game ..." of "Uit de comic ...". Alles onder "3. Detailpagina" in het lagenpaneel. **Veelgemaakte fouten:** foto uitgerekt, prijs te klein, te weinig contrast, iets buiten het frame. Vraag: "Waarom is de prijs groot?" (de koper wil dat meteen weten). **Voldoende:** grote foto, naam, prijs en minstens één infoblok. **Goed:** 3 kleine foto's, herkomst, duidelijk verschil in grootte tussen naam, prijs en info, alles uitgelijnd. **Differentiatie:** BB laat de kleine foto's weg als de tijd krap is; KB/GL voegen alvast een tweede infoblok toe. Wie Pagina 2 nog afmaakt, mag dat in de eerste 5 min van deze sprint doen.

---

<!-- .slide: data-state="pauze" -->

<p class="kicker">Blok 4 · Pauze · 15 minuten</p>

<div class="row" style="align-items:center">
  <div class="col">
    <p class="break-title">Pauze!</p>
    <h2 style="font-size:36px;margin-top:22px;max-width:640px">Na de pauze maken we het koopblok op Pagina 3 af én trekken we onze eerste kliklijnen!</h2>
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

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">08</span></div>

Note: **Pauze (15 min).** Start de timer als de pauze begint; "Terug om" vult zich vanzelf in. Complimenteer de klas met de eerste helft van Pagina 3. Loop langs wie Pagina 2 nog niet af heeft: die krijgen na de pauze 3 min hulp. Zet je demobestand klaar: Pagina 3 met foto, naam, prijs en info, plus 3 kaartjes van Pagina 2 apart naast het frame voor de K-demo.

---

<p class="kicker">Blok 5 · Demo · Koopblok</p>

## Zo bouw je het koopblok en maak je kaartjes kleiner zonder dat tekst uitrekt

<div class="tools" style="grid-template-columns:repeat(3,1fr)">
  <div class="tool">
    <div class="keys"><span class="key key--wide">− 1 +</span></div>
    <h3>1 · Aantal kiezen</h3>
    <p>Maak met <strong>O</strong> en <strong>Shift</strong> twee cirkels. Typ <strong>−</strong> en <strong>+</strong>, in het midden het cijfer <strong>1</strong>.</p>
  </div>
  <div class="tool">
    <div class="keys"><span class="key">R</span><span class="key">T</span></div>
    <h3>2 · De grootste knop</h3>
    <p><strong>IN WINKELWAGEN</strong> is de <strong>grootste</strong> en <strong>felste</strong> knop op de hele pagina.</p>
    <div class="fillbar"><i style="background:#A6E22E"></i>#A6E22E</div>
  </div>
  <div class="tool">
    <div class="keys"><span class="key">K</span></div>
    <h3>3 · Schalen met K</h3>
    <p>Kopieer 3 kaartjes van Pagina 2 naar onderaan Pagina 3. Druk <strong>K</strong> en sleep ze kleiner.</p>
    <div class="layers" aria-label="Twee manieren om een kaartje kleiner te maken: de schaaltool K is goed, de rand slepen is fout omdat het plaatje dan uitrekt">
      <div class="good">Tool K <b>✓</b></div>
      <div class="bad">Rand slepen <b>✗</b></div>
    </div>
  </div>
</div>

<div class="defbox defbox--sm" style="margin-top:20px;padding:12px 22px">
  <span class="k">Waarom toets K?</span>
  <p style="font-size:21px">Met <strong>K</strong> worden plaatje én tekst <strong>samen</strong> kleiner. Zo blijft alles netjes in verhouding.</p>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">09</span></div>

Note: **Gagné 4 + 5: voordoen, "ik doe, wij doen" (10 min, hele klas doet mee).** Doe elke stap live voor en laat meedoen; zoom in zodat de achterste rij het ziet. **1:** O voor een cirkel (Shift voor een perfecte cirkel), 40 × 40 px, rand in plaats van Fill; typ − en + met T, in het midden het getal 1; groepeer en noem de groep "Aantal". **2:** rechthoek (R) ± 400 × 64 px, Fill #A6E22E (of een felrode accentkleur uit het eigen moodboard), tekst IN WINKELWAGEN in het kopjes-font, zwart op neongroen voor goed contrast. Zeg: "Dit is de knop waarmee de winkel verdient: de grootste en de felste." Vergelijk met BEKIJK op het kaartje: kleiner. **3:** kopieer drie kaartjes van Pagina 2, plak ze onder de koopknop, selecteer één kaartje (de groep) en druk op K. Sleep aan een hoek: de schaaltool houdt de verhouding. Maak één kaartje klein en kopieer die met Ctrl/⌘ D, dan zijn ze zeker even groot. **Veelgemaakte fout:** de groep op de gewone manier verkleinen; plaatje en tekst rekken dan uit. **Check (handen op):** "Wie heeft IN WINKELWAGEN als grootste knop?" **Differentiatie:** KB/GL maken van het aantal-blok een component (Ctrl/⌘ Alt/⌥ K) of een Auto layout (Shift + A).

---

<p class="kicker">Blok 5 · Sprint 2 · Opdracht 11 · Koopblok</p>

## Sprint 2: maak je Detailpagina 100% af met je koopblok en 3 extra suggesties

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
    <li><span>Nog iets open van Sprint 1? Maak eerst je <strong>foto, prijs en info</strong> af.</span></li>
    <li><span>Bouw onder de prijs de aantal-kiezer <strong>−&nbsp;1&nbsp;+</strong>.</span></li>
    <li><span>Bouw daaronder de grote knop <strong>IN WINKELWAGEN</strong>.</span></li>
    <li><span>Zet onderaan <strong>OOK LEUK VOOR JOU</strong> met <strong>3 verkleinde kaartjes</strong> (toets <strong>K</strong>).</span></li>
    <li><span><strong>Bonus:</strong> zet sterren (<strong>★★★★★</strong>) en een korte review bij je schurk.</span></li>
  </ol>
  <div class="timer timer--lg" data-timer="30:00" role="group" aria-label="Sprint 2-timer 30 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">30:00</span><span class="t-label">Sprint 2 · Koopblok</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">10</span></div>

Note: **Gagné 6 + 7: prestatie uitlokken en feedback (30 min).** Start de timer. Het voorbeeld is een model, geen kopieeropdracht. **Tips bij het rondlopen:** aantal-blok groeperen en uitlijnen onder de prijs; knop even breed als het infoblok; gerelateerde kaartjes van de andere categorie kiezen (is jouw schurk game, dan comic) en netjes uitlijnen met gelijke afstanden; frame zo nodig langer maken en de Footer mee naar beneden. **Veelgemaakte fouten:** koopknop kleiner dan BEKIJK, knop niet in de accentkleur, kaartjes uitgerekt (gebruik K), iets buiten het frame. Vraag: "Welke knop zie je als eerste?" **Voldoende:** aantal kiezen, knop IN WINKELWAGEN en 3 gerelateerde kaartjes. **Goed:** de knop is het grootste en felste element, de kaartjes staan netjes uitgelijnd, kleuren en fonts komen uit het moodboard. **Bonus (criterium 9.2.3.3):** sterren en review. **Differentiatie:** BB: aantal-blok en knop, gerelateerde producten alleen met plaatjes; KB/GL: naam en prijs bij de gerelateerde producten en een tweede, rustigere knop "Op verlanglijst". Na 25 min: roep rond dat over 5 min de Sneak Peek begint; wie niet af is, werkt na de vakantie verder.

---

<p class="kicker">Blok 6 · Sneak Peek · Prototype</p>

## Met 2 blauwe pijlen verander je jouw losse tekeningen in een echte klikbare site

<div class="tools" style="grid-template-columns:repeat(4,1fr)">
  <div class="tool">
    <div class="keys"><span class="key key--wide key--blue">PROTOTYPE</span></div>
    <h3>1 · Tabblad Prototype</h3>
    <p>Klik rechtsboven in Figma, naast <strong>Design</strong>, op <strong>Prototype</strong>.</p>
  </div>
  <div class="tool">
    <div class="keys"><span class="key key--sm key--blue" style="height:62px;font-size:26px">1 → 2</span></div>
    <h3>2 · Pijl 1</h3>
    <p>Klik op <strong>SHOP NU</strong> op je Homepage. Sleep het blauwe <strong>+</strong>-bolletje naar <strong>2. Overzichtspagina</strong>.</p>
  </div>
  <div class="tool">
    <div class="keys"><span class="key key--sm key--blue" style="height:62px;font-size:26px">2 → 3</span></div>
    <h3>3 · Pijl 2</h3>
    <p>Klik op <strong>BEKIJK</strong> van je hoofdschurk. Sleep de blauwe pijl naar <strong>3. Detailpagina</strong>.</p>
  </div>
  <div class="tool">
    <div class="keys"><span class="key key--blue">▶</span></div>
    <h3>4 · Klik op Play</h3>
    <p>Klik rechtsboven op <strong>▶</strong>. Klik echt van je Homepage naar je Detailpagina!</p>
  </div>
</div>

<div class="defbox defbox--sm" style="margin-top:20px;padding:12px 22px">
  <span class="k">Wat is Prototype?</span>
  <p style="font-size:21px">In <strong>Prototype</strong> zeg je met een blauwe pijl: <strong>klik hier, ga daarheen</strong>. Met <strong>▶</strong> test je het zoals een koper.</p>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">11</span></div>

Note: **Gagné 4 + 5: voordoen, "ik doe, wij doen" (10 min, hele klas doet mee).** Zoom in Figma iets uit zodat pagina 1, 2 en 3 op een rij staan. **1:** klik op Prototype naast Design; het lagenpaneel blijft, rechts verschijnen de Interactions. **2:** klik op de knop SHOP NU (de groep of het tekstvlak) en sleep het blauwe +-bolletje naar het frame 2. Overzichtspagina; laat in het paneel rechts zien: On click, Navigate to. **3:** doe hetzelfde voor BEKIJK op het kaartje van de hoofdschurk, naar 3. Detailpagina. **4:** klik rechtsboven op ▶; er opent een tabblad of paneel met je shop. Klik als koper van Home via SHOP NU naar Pagina 2 en via BEKIJK naar Pagina 3. Zeg: "Dit is hoe een echte klant je shop gebruikt." **Terug naar Design:** klik rechtsboven weer op Design als je iets wilt aanpassen. **Veelgemaakte fouten:** de pijl vanaf een los tekstlaagje of verkeerd frame trekken (klik de hele knop-groep aan), pijl naar het verkeerde frame, een kaartje dat niet gegroepeerd is zodat BEKIJK niet te kiezen is. Alleen de **hoofdschurk** krijgt een pijl; de overige kaartjes en menuknoppen volgen na de vakantie. **Check (handen op):** "Wie ziet twee blauwe pijlen in Prototype?" **Als ▶ niet opent:** laat de leerling Figma vernieuwen of een buur het bestand laten spelen.

---

<p class="kicker">Blok 6 · Klik-proef · Opdracht 11</p>

## Probeer jouw eigen webshop uit met Play (▶) en laat je buur klikken!

<div class="row" style="margin-top:10px;align-items:flex-start">
  <div class="col">
    <ol class="steps steps--sm">
      <li><span>Trek je <strong>2 blauwe pijlen</strong>: <strong>SHOP NU</strong> → Pagina 2 en <strong>BEKIJK</strong> → Pagina 3.</span></li>
      <li><span>Klik op <strong>▶</strong>. Laat je buur van Home naar jouw Detailpagina klikken.</span></li>
      <li><span>Iets aanpassen aan kleur of tekst? Klik rechtsboven eerst terug op <strong>Design</strong>.</span></li>
      <li><span><strong>Bonus:</strong> verbind in de Header van al je pagina's het <strong>logo</strong> en <strong>Home</strong> terug naar <strong>1. Homepage</strong>.</span></li>
    </ol>
    <div class="proto" role="img" aria-label="Klikroute: 1. Homepage, via SHOP NU naar 2. Overzichtspagina, via BEKIJK naar 3. Detailpagina">
      <div class="pg">1. Homepage<small>SHOP NU</small></div><div class="ar" aria-hidden="true">→</div>
      <div class="pg">2. Overzichtspagina<small>BEKIJK</small></div><div class="ar" aria-hidden="true">→</div>
      <div class="pg">3. Detailpagina<small>IN WINKELWAGEN</small></div>
    </div>
  </div>
  <div class="col" style="flex:0 0 230px">
    <div class="timer timer--lg" data-timer="20:00" role="group" aria-label="Klik-proef-timer 20 minuten">
    <div class="t-dial">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="t-track" cx="60" cy="60" r="54"></circle>
        <circle class="t-prog" cx="60" cy="60" r="54"></circle>
      </svg>
      <div class="t-face"><span class="t-time">20:00</span><span class="t-label">Klik-proef!</span></div>
    </div>
    <div class="t-btns">
      <button class="t-btn t-start" type="button">Start</button>
      <button class="t-btn t-reset" type="button">Reset</button>
    </div>
  </div>
  </div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">12</span></div>

Note: **Gagné 6 + 9: prestatie uitlokken en transfer (20 min).** Start de timer. Leerlingen trekken hun 2 pijlen, testen met ▶ en laten hun buur klikken: "Klik jij maar, ik kijk waar je vastloopt." Dat is meteen een eerste gebruikerstest. **Rondlopen:** werkt SHOP NU? Gaat BEKIJK naar het goede frame? Pijl vanaf de hele knop-groep? Zit er geen pijl op het verkeerde element? Wie vastloopt: terug naar slide 11. **Voldoende (9.2.2.1, start):** één werkende route van Home via Overzicht naar Detail. **Goed:** ook terug naar Home via logo en Home. **Bonus:** verbind in de Header van elke pagina het logo en Home terug naar 1. Homepage (pas het eerst op één pagina aan en kopieer de Header naar de rest, of verbind per pagina). De rest van het menu doen we na de vakantie samen, benoem dat expliciet om druk weg te halen. **Differentiatie:** BB: alleen route 1 → 2 → 3; KB/GL: terug-pijlen en hover-effect proberen als ze klaar zijn. Wie Pagina 3 nog niet af heeft, mag eerst de pijlen trekken en daarna verder bouwen; de pijlen blijven werken. Na 15 min: vraag 2 vrijwilligers voor de showcase en zet hun bestand klaar.

---

<p class="kicker">Blok 7 · Showcase · Op het grote scherm</p>

## Showcase: voelen deze 3 pagina's samen echt als één webshop?

<div class="showq">
  <div class="q"><b>1</b><div><h3>Staan alle 6 schurkenkaartjes even groot en strak in het rooster?</h3><p>Kijk naar de rij en de ruimte ertussen.</p></div></div>
  <div class="q"><b>2</b><div><h3>Springt IN WINKELWAGEN er meteen uit?</h3><p>Waar kijk je als eerste naar?</p></div></div>
  <div class="q"><b>3</b><div><h3>Voelen pagina 1, 2 en 3 als één merk?</h3><p>Zelfde Header, Footer, kleuren en lettertypes.</p></div></div>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">13</span></div>

Note: **Gagné 7: feedback geven (± 8 min).** Laat 2 webshops zien op het digibord in Present-modus (▶), van twee vrijwilligers: klik live van Home via SHOP NU naar Pagina 2 en via BEKIJK naar Pagina 3. Stel de drie vragen terwijl je klikt. Per vraag stemmen met duimen (omhoog, zijwaarts, omlaag); vraag twee leerlingen met een andere stem om uitleg. Sluit af met top-tip-top en bedank de ontwerpers. Koppel terug aan de beoordeling: alles aanwezig is Voldoende; vraag 1 en 2 maken het verschil voor Goed; vraag 3 is het merk (moodboard). Geen tijd? Laat één webshop zien.

---

<p class="kicker">Blok 7 · Afsluiting · Eindcheck</p>

## Fijne vakantie! Check deze 4 punten voor je je iMac afsluit

<div class="row" style="margin-top:14px;flex:0 0 auto">
  <div class="col">
    <div class="panel" style="flex:1">
      <span class="k">Heb je dit af?</span>
      <ul class="checklist">
        <li><span><strong>1. Homepage</strong> af: Header, Hero met video, 2 categorieën en Footer.</span></li>
        <li><span><strong>2. Overzichtspagina</strong> af: titel en 6 verschillende schurken.</span></li>
        <li><span><strong>3. Detailpagina</strong> af: foto, prijs, info, <strong>− 1 +</strong>, IN WINKELWAGEN en 3 kleine kaartjes.</span></li>
        <li><span><strong>Klikroute werkt:</strong> met ▶ van Home via Overzicht naar Detail.</span></li>
      </ul>
    </div>
  </div>
  <div class="col" style="flex:0 0 420px">
    <div class="panel panel--neon" style="flex:1">
      <span class="k">Na de kerstvakantie op het GLR!</span>
      <div class="next">
        <div><span>01</span>Proeven aan écht programmeren: HTML, CSS &amp; JavaScript</div>
        <div><span>02</span>Alle menuknoppen verbinden en je shop officieel testen</div>
      </div>
    </div>
  </div>
</div>

<div class="defbox defbox--sm" style="margin-top:18px;padding:14px 22px">
  <span class="k">Exit-vraag · Laat je buur zien</span>
  <p style="font-size:24px">Op welke van je 3 pagina's ben je voor de vakantie het <strong>meest trots</strong>?</p>
</div>

<div class="footer"><span>Mega Villains Inc. · Les 6</span><span class="num">14</span></div>

Note: **Gagné 8 + 9: beoordelen en transfer (± 7 min).** Lees de checklist voor: "Hand op als je alle vier de vinkjes hebt." Wie niet af is: noteer wie dat zijn; zij maken het af in de eerste 15 min na de kerstvakantie. Houd bij wat per leerling mist (Pagina 2 niet af, Detail niet af, geen klikroute). **Exit-vraag:** 30 sec aan de buur, daarna 3 of 4 hardop; laat elke leerling kiezen en één reden geven. **Vooruitblik (1 min, enthousiast):** "Na de vakantie kijken jullie in de keuken van een Creative Software Developer: zelf code schrijven met HTML, CSS en JavaScript. Daarna verbinden we alle knoppen in Figma en testen we de hele shop." Map MVI_Beelden bewaren; iMacs netjes afsluiten (Figma slaat zelf op). Sluit af met: "Goed gedaan, schurken. De winkel staat. Fijne vakantie!"
