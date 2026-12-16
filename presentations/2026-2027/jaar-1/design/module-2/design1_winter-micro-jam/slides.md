<!-- frontmatter
title: "Winter Micro-Jam: van stiftschets naar 2D-game"
cohort: "2026-2027"
leerjaar: 1
module: 2
periode: 1
auteur: "Docententeam CSD"
tags: ["Design1", "Game Jam", "AI", "Basisvormen", "Playtest"]
-->

<!-- .slide: class="slide-hero-scrim scrim-left" data-background-image="assets/01-hook-winter-micro-jam.png" data-background-size="cover" -->

<div class="bar"></div>
<p class="kicker kicker--lime">Design1 · Jaar 1 · 120 min</p>
<h1 class="title title--xl">Winter Micro-Jam</h1>
<p class="lede">Van stiftschets naar speelbare 2D-game, in trio's.</p>
<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">01</span></div>

Note: Tijd 00:00–00:08, inloop. Laptops dicht, telefoon weg, jassen en tassen opruimen. Zeg bij binnenkomst: "Welkom! Vandaag sluiten we DESIGN1 af met een speciale uitdaging. Klap alle laptops helemaal dicht en leg je telefoon weg, we beginnen zo gezamenlijk." Laat deze slide staan tot iedereen zit. Voorbereiding: whiteboard ingedeeld (demo-vlak, sprintbord voor Team 1 t/m 9, reflectiekolommen), Teams-bericht met de link naar de DESIGN1 Game Coach (Copilot Agent) plus de ruwe instructietekst als terugval, foto-upload in de Agent gecontroleerd, VS Code met leeg demo.html klaar.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Vertrekpunt · zelf gemaakt</p>

## Elke game begint met ontwerpkeuzes: vorm, kleur, compositie

<div class="row">
  <figure class="img-full"><img src="assets/02-game-ember-and-era.png" alt="Ember &amp; Era: een pixel-vallei met kampvuur, bomen en een grondstoffenpaneel onderin" width="1600" height="900"><figcaption><strong>Ember &amp; Era</strong> · melvinloos.github.io/ember-and-era</figcaption></figure>
  <figure class="img-full"><img src="assets/02-game-grand-larceny-97.png" alt="Grand Larceny '97: startscherm met grote titel, een stadsplattegrond van bovenaf en een rode PLAY-knop" width="1600" height="900"><figcaption><strong>Grand Larceny '97</strong> · melvinloos.github.io/Grand-Larceny-97</figcaption></figure>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">02</span></div>

Note: Tijd circa 00:08, vóór de leerdoelen. Laat kort je eigen games zien als vertrekpunt; speel ze desnoods live een paar seconden (https://melvinloos.github.io/ember-and-era/ en https://melvinloos.github.io/Grand-Larceny-97/). Vraag: wat zie je in één oogopslag? Waar kijk je eerst naar, hoe weet je wat je moet doen? Wijs op compositie (speelveld boven, bediening onder bij Ember & Era), kleurcontrast en de grote titel en PLAY-knop bij Grand Larceny '97. Brug naar vandaag: deze games gebruiken pixel-art en sprites; vandaag mag dat juist niet. Jullie laten met alleen basisvormen, kleur, typografie en compositie zien wat een speler moet doen.

---

<p class="kicker">Leerdoelen</p>

## Aan het einde van deze les kun je …

1. een 2D-game op papier ontwerpen met bewuste keuzes in **basisvormen, compositie, kleur en typografie**;
2. je stiftschets via een dialoog met een AI-coach omzetten in een **werkend prototype**;
3. bij een medestudent **stil observeren** waar het ontwerp mist en hoe je het verbetert;
4. uitleggen waar AI **versnelt** en waar jouw DESIGN1-kennis **onmisbaar** blijft.

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">03</span></div>

Note: Tijd 00:08–00:11. Benoem de doelen kort. Koppeling kwalificatiedossier (Crebo 25604): P1-K1 eisen formuleren voor een AI-systeem, P2-K1 schermcompositie en interactie ontwerpen, P4-K1 gebruikersonderzoek via stille observatie. Sluit af met de uitdaging op de volgende slide.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">De uitdaging</p>

## Jullie zijn Design Directors, geen programmeurs

<div class="cards">
  <div class="glr-card"><span class="k">Jullie doen</span><p>Ontwerpen met een stift en een AI-coach sturen met scherpe antwoorden.</p></div>
  <div class="glr-card"><span class="k">Jullie typen</span><p>Geen regel code. De Game Coach bouwt, jullie beslissen.</p></div>
  <div class="glr-card glr-card--accent"><span class="k">Spelregel</span><p>Geen plaatjes of sprites. Alleen vormen, kleur, lettertypes en compositie.</p></div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">04</span></div>

Note: Tijd 00:08–00:11, uitdaging kaderen. Zeg: "Jullie gaan vandaag in trio's een speelbare 2D kerst- of vakantiegame ontwerpen en bouwen met hulp van een AI-coach in Microsoft Copilot. Jullie hoeven zelf geen regel code te typen, maar jullie zijn de Design Directors. De belangrijkste spelregel: er mogen géén plaatjes of sprites in het spel zitten. Alles bestaat uit wat we bij DESIGN1 hebben behandeld." Volgende: de 60-seconden schetsdemo.

---

<p class="kicker">Check-in · Denk, deel · 1 minuut</p>

## Welke vorm is gevaarlijk, welke levert punten op?

<svg viewBox="0 0 1142 330" role="img" aria-labelledby="vt-t vt-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:20px">
  <title id="vt-t">Drie basisvormen en hun betekenis in een spel</title>
  <desc id="vt-d">Een groene cirkel betekent verzamelbaar, zoals een sneeuwbal of punt. Een vierkant betekent stabiel en blokkerend, zoals een cadeau of muur. Een zwarte driehoek betekent scherp en gevaarlijk, zoals een ijspegel.</desc>
  <g fill="currentColor">
    <circle cx="190" cy="90" r="70" style="fill:var(--mark)"/>
    <rect x="481" y="20" width="140" height="140" fill-opacity="0.06" stroke="currentColor" stroke-width="5"/>
    <path d="M952 18 L1022 160 L882 160 Z"/>
    <g class="fragment" data-fragment-index="1">
      <text x="190" y="216" text-anchor="middle" style="font-family:var(--font-mono);font-weight:600" font-size="22">ROND</text>
      <text x="190" y="256" text-anchor="middle" style="font-family:var(--font-display);font-weight:800" font-size="32">Verzamelbaar</text>
      <text x="190" y="292" text-anchor="middle" font-size="22">sneeuwbal, punt, speler</text>
    </g>
    <g class="fragment" data-fragment-index="2">
      <text x="551" y="216" text-anchor="middle" style="font-family:var(--font-mono);font-weight:600" font-size="22">VIERKANT</text>
      <text x="551" y="256" text-anchor="middle" style="font-family:var(--font-display);font-weight:800" font-size="32">Stabiel</text>
      <text x="551" y="292" text-anchor="middle" font-size="22">cadeau, muur, schoorsteen</text>
    </g>
    <g class="fragment" data-fragment-index="3">
      <text x="952" y="216" text-anchor="middle" style="font-family:var(--font-mono);font-weight:600" font-size="22">DRIEHOEK</text>
      <text x="952" y="256" text-anchor="middle" style="font-family:var(--font-display);font-weight:800" font-size="32">Gevaarlijk</text>
      <text x="952" y="292" text-anchor="middle" font-size="22">ijspegel, scherp, ontwijken</text>
    </g>
  </g>
</svg>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">05</span></div>

Note: Tijd 00:11–00:14, 60-seconden whiteboardschetsdemo in het 16:9-kader. Teken grof een speelscherm met alleen basisvormen: cirkel onderin als sneeuwbal-speler, vallende driehoeken als ijspegels, vierkanten als cadeaus, scorevlak rechtsboven. Schrijf er met pijlen drie korte labels bij, bijvoorbeeld "donkerblauwe achtergrond, gele cirkel, schreefloos font". Neem tekenangst weg: "Mooi tekenen is vandaag verboden; duidelijk ontwerpen met vormen en labels is verplicht." Laat studenten eerst raden welke vorm gevaarlijk is, klik dan de drie betekenissen één voor één. Rond oogt vriendelijk en verzamelbaar, vierkant stabiel en blokkerend, driehoek scherp en gevaarlijk.

---

<p class="kicker">Planning · 120 minuten aaneengesloten</p>

## Eén poort: je laptop gaat pas open na akkoord op je schets

<svg viewBox="0 0 1142 260" role="img" aria-labelledby="rt-t rt-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:24px">
  <title id="rt-t">Vijf fasen van de les met twee mijlpalen</title>
  <desc id="rt-d">Fase 1 kick-off 25 minuten, fase 2 schetsen 30 minuten, fase 3 bouwen 40 minuten met laptop open, fase 4 arcade 15 minuten, fase 5 awards 10 minuten. Mijlpalen: schets akkoord na fase 2 en code freeze om 01:32.</desc>
  <g fill="currentColor">
    <g>
      <rect x="1" y="44" width="210" height="100" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
      <text x="20" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">1 Kick-off</text>
      <text x="20" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">25 min</text>
    </g>
    <g>
      <rect x="234" y="44" width="210" height="100" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
      <text x="253" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">2 Schetsen</text>
      <text x="253" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">30 min</text>
    </g>
    <g>
      <rect x="467" y="44" width="210" height="100" style="fill:var(--mark)"/>
      <text x="486" y="88" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="30">3 Bouwen</text>
      <text x="486" y="122" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">40 min</text>
    </g>
    <g>
      <rect x="700" y="44" width="210" height="100" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.4" stroke-width="2"/>
      <text x="719" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">4 Arcade</text>
      <text x="719" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">15 min</text>
    </g>
    <g>
      <rect x="931" y="44" width="210" height="100" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
      <text x="950" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">5 Awards</text>
      <text x="950" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">10 min</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M455 148 V 196" fill="none" stroke="currentColor" stroke-width="4"/>
    <text class="fragment" data-fragment-index="1" x="455" y="232" text-anchor="middle" font-size="24" style="font-weight:700">◆ Schets akkoord</text>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M688 148 V 196" fill="none" stroke="currentColor" stroke-width="4"/>
    <text class="fragment" data-fragment-index="2" x="688" y="232" text-anchor="middle" font-size="24" style="font-weight:700">◆ Code freeze</text>
  </g>
</svg>

<p class="small">Gestippeld = laptop dicht · groen = laptop open · grijs = laptop op volledig scherm</p>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">06</span></div>

Note: Tijd 00:20. Loop de vijf fasen langs. Er is in de hele les slechts één moment waarop de klas opstaat en rondloopt (de arcade). De overgang van schetsen naar bouwen loopt per team: zodra de schets is goedgekeurd zet een teamlid een vinkje in kolom 1 op het whiteboard en opent het team één laptop. Tijdschema: 00:00–00:25 kick-off en demo, 00:25–00:55 analoge design gate, 00:55–01:35 AI-dialoog en bouwsprint, 01:35–01:50 Silent Winter Arcade, 01:50–02:00 awards en reflectie.

---

<p class="kicker">De Game Coach · demo</p>

## De coach bouwt pas als jij je ontwerp hebt verdedigd

<svg viewBox="0 0 1142 250" role="img" aria-labelledby="gc-t gc-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:28px">
  <title id="gc-t">Van schetsfoto naar speelbaar spel in vijf stappen</title>
  <desc id="gc-d">Foto van je schets, dialoog met drie ontwerpvragen, het woord BOUWEN, code in index.html en spelen in de browser. De laatste stap is groen.</desc>
  <defs><marker id="gc-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
    <g>
      <rect x="1" y="50" width="190" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="1" y="50" width="190" height="8"/>
      <text x="18" y="98" style="font-family:var(--font-mono);font-weight:600" font-size="22">STAP 1</text>
      <text x="18" y="140" style="font-family:var(--font-display);font-weight:800" font-size="32">Foto</text>
      <text x="18" y="176" font-size="22">van je schets</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M195 125 H 233" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#gc-pijl)"/>
    <g class="fragment" data-fragment-index="1">
      <rect x="238" y="50" width="190" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="238" y="50" width="190" height="8"/>
      <text x="255" y="98" style="font-family:var(--font-mono);font-weight:600" font-size="22">STAP 2</text>
      <text x="255" y="140" style="font-family:var(--font-display);font-weight:800" font-size="32">Dialoog</text>
      <text x="255" y="176" font-size="22">3 ontwerpvragen</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M432 125 H 470" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#gc-pijl)"/>
    <g class="fragment" data-fragment-index="2">
      <rect x="475" y="50" width="190" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="475" y="50" width="190" height="8"/>
      <text x="492" y="98" style="font-family:var(--font-mono);font-weight:600" font-size="22">STAP 3</text>
      <text x="492" y="140" style="font-family:var(--font-mono);font-weight:700" font-size="30">BOUWEN</text>
      <text x="492" y="176" font-size="22">typ dit woord</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="3" pathLength="1" d="M669 125 H 707" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#gc-pijl)"/>
    <g class="fragment" data-fragment-index="3">
      <rect x="712" y="50" width="190" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="712" y="50" width="190" height="8"/>
      <text x="729" y="98" style="font-family:var(--font-mono);font-weight:600" font-size="22">STAP 4</text>
      <text x="729" y="140" style="font-family:var(--font-display);font-weight:800" font-size="32">Code</text>
      <text x="729" y="176" font-size="22">in index.html</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="4" pathLength="1" d="M906 125 H 944" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#gc-pijl)"/>
    <g class="fragment" data-fragment-index="4">
      <rect x="949" y="50" width="192" height="150" style="fill:var(--mark)"/>
      <text x="966" y="98" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">STAP 5</text>
      <text x="966" y="140" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="32">Spelen</text>
      <text x="966" y="176" style="fill:var(--key)" font-size="22">in de browser</text>
    </g>
  </g>
</svg>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">07</span></div>

Note: Tijd 00:14–00:20, live Copilot Agent demo op het grote scherm. Open de gedeelde Agent via Teams en stuur een voorbeeldfoto van een stiftschets. Laat zien dat de Agent niet direct code schrijft maar eerst drie ontwerpvragen stelt over compositie, kleurcontrast en spelregels. Beantwoord ze kort, typ BOUWEN, plak het resultaat in demo.html in VS Code en open het bestand in de browser. Leg in twee zinnen uit hoe de Agent is geprogrammeerd: een rol, een verplichte doorvraag-rem en de 1-bestand-regel. Klik de vijf stappen één voor één mee met de demo.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Rollen · per trio</p>

## Drie rollen, één laptop, één ontwerp

<div class="cards">
  <div class="glr-card fragment"><span class="k">Rol 1</span><h3>Visual &amp; Compositie Director</h3><p>Bewaakt vormen, kleurcontrast, lettertypes en vlakverdeling.</p></div>
  <div class="glr-card fragment"><span class="k">Rol 2</span><h3>UX &amp; Game Flow Designer</h3><p>Bewaakt dat een speler binnen 5 seconden snapt hoe het spel werkt.</p></div>
  <div class="glr-card fragment"><span class="k">Rol 3</span><h3>Copilot &amp; Code Operator</h3><p>Bedient de laptop in fase 3 en beheert index.html.</p></div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">08</span></div>

Note: Tijd 00:20–00:25. Plaats de aanwezigen rustig in trio's (aangevuld met een of twee duo's bij een oneven aantal; 7 tot 9 teams). Deel A4-papier (of het werkblad) en zwarte stiften uit, minimaal één of twee per trio, geen potlood vanwege het contrast op de foto. Laat elk trio de rollen verdelen en zet de teamnamen op het sprintbord.

---

<p class="kicker">Fase 2 · 00:25 – 00:55 · laptops dicht</p>

## Teken twee 16:9-kaders met zwarte stift

<div class="row">
  <div class="col vcenter" style="flex:1 1 64%">
    <div class="rows rows--tight">
      <div class="listrow"><span class="n">01</span><div><h3>Kies een spel</h3><p>Eén scherm, maximaal 60 seconden per potje.</p></div></div>
      <div class="listrow"><span class="n">02</span><div><h3>Leg je DESIGN1-keuzes vast</h3><p>Vormen, kleurenpalet en twee lettertypes.</p></div></div>
      <div class="listrow"><span class="n">03</span><div><h3>Schets en label</h3><p>Kader 1 startscherm, kader 2 speelscherm met score en pijlen.</p></div></div>
    </div>
    <p class="small" style="margin-top:14px">Akkoord van de docent → vinkje <strong>Schets OK</strong> → één laptop open.</p>
  </div>
  <div class="col" style="flex:1 1 36%">
    <div class="timer" data-timer="30:00" role="group" aria-label="Werk-timer 30 minuten">
      <div class="t-dial">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="t-track" cx="60" cy="60" r="54"></circle>
          <circle class="t-prog" cx="60" cy="60" r="54"></circle>
        </svg>
        <div class="t-face"><span class="t-time">30:00</span><span class="t-label">Schetsen</span></div>
      </div>
      <div class="t-btns">
        <button class="t-btn t-start" type="button">Start</button>
        <button class="t-btn t-reset" type="button">Reset</button>
      </div>
    </div>
  </div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">09</span></div>

Note: Tijd 00:25–00:55. Indeling: 00:25–00:32 spelidee kiezen (ontwijken, vangen, springen of richten met muis, spatiebalk of pijltjestoetsen), 00:32–00:38 DESIGN1-keuzes vastleggen (rond is vriendelijk, vierkant stabiel, driehoek gevaarlijk; achtergrond- en voorgrondkleur met direct contrast; een feestelijk titellettertype en een strak leesbaar lettertype voor score en uitleg), 00:38–00:55 twee 16:9-kaders schetsen met zwarte stift en tekstlabels. Kader 1 is het startscherm (titel, startknop, visuele besturingsuitleg), kader 2 het speelscherm (vlakverdeling, vaste plek voor score, levens en timer, pijlen voor beweging). Loop rond: blijft het idee klein en 2D, zijn lijnen en labels leesbaar? Geen harde klassikale wissel: vanaf circa 00:45 zet een team dat jouw akkoord heeft een vinkje in kolom 1 (Schets OK) en opent rustig één laptop. Heeft een trio na 7 minuten geen idee, ga naar de verticale slide met de drie sjablonen (pijl omlaag).

--

<p class="kicker">Optioneel · Geen spelidee?</p>

## Kies één van drie simpele 2D-sjablonen

<div class="cards">
  <div class="glr-card"><span class="k">Sjabloon 1</span><h3>Kerstballen Vanger</h3><p>Cirkel onderin vangt ronde ballen en ontwijkt vallende driehoek-ijspegels.</p></div>
  <div class="glr-card"><span class="k">Sjabloon 2</span><h3>Dak-Runner</h3><p>Vierkante speler springt met de spatiebalk over rechthoekige schoorstenen.</p></div>
  <div class="glr-card"><span class="k">Sjabloon 3</span><h3>Sneeuwstorm Klikker</h3><p>Klik met de muis op krimpende doelcirkels voordat de tijd opraakt.</p></div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">10</span></div>

Note: Vangnet voor teams zonder spelidee na 7 minuten in fase 2. Laat ze direct een sjabloon kiezen en door naar de DESIGN1-keuzes.

---

<p class="kicker">Fase 3 · 00:55 – 01:35 · één laptop per trio</p>

## Van schets naar speelbare index.html

<div class="row">
  <div class="col vcenter" style="flex:1 1 64%">
    <div class="rows rows--tight">
      <div class="listrow"><span class="n">01</span><div><h3>Upload de foto in de Game Coach</h3><p>Een scherpe foto van beide kaders.</p></div></div>
      <div class="listrow"><span class="n">02</span><div><h3>Beantwoord de 3 vragen</h3><p>Over vormen, kleuren, lettertypes en spelregels. Sluit af met BOUWEN.</p></div></div>
      <div class="listrow"><span class="n">03</span><div><h3>Draai en stel af</h3><p>Plak in index.html, open in de browser, max. 3 vervolgberichten.</p></div></div>
    </div>
    <p class="small" style="margin-top:14px">Vinkjes op het bord: <strong>AI-Dialoog Klaar</strong> en <strong>Game Draait</strong>.</p>
  </div>
  <div class="col" style="flex:1 1 36%">
    <div class="timer" data-timer="37:00" role="group" aria-label="Bouw-timer 37 minuten">
      <div class="t-dial">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="t-track" cx="60" cy="60" r="54"></circle>
          <circle class="t-prog" cx="60" cy="60" r="54"></circle>
        </svg>
        <div class="t-face"><span class="t-time">37:00</span><span class="t-label">Bouwen</span></div>
      </div>
      <div class="t-btns">
        <button class="t-btn t-start" type="button">Start</button>
        <button class="t-btn t-reset" type="button">Reset</button>
      </div>
    </div>
  </div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">11</span></div>

Note: Tijd 00:55–01:32. Basisroute voor alle teams. (1) Foto uploaden, circa 5 à 8 minuten: via Teams naar de DESIGN1 Game Coach Agent, foto met de laptop-webcam of via de telefoon in de eigen Teams-chat. Weigert de upload, typ dan de beschrijving en labels van de twee kaders over. (2) Ontwerpdialoog, circa 8 tot 10 minuten: het hele trio leest de drie vragen en formuleert samen scherpe antwoorden, daarna BOUWEN, vinkje in kolom 2. (3) Game laten draaien en afstellen, circa 15 tot 20 minuten: code in lokaal index.html in VS Code, dubbelklik om te testen, één tot drie rustige vervolgberichten. Werkt het van startscherm tot game-over, vinkje in kolom 3. Tijd 01:30: geef een 2-minutenwaarschuwing. Team in tijdnood richting 01:25: extra wensen schrappen en één werkend speelscherm met herstartknop neerzetten. Snelle teams (basisgame na 20 minuten soepel): zie de twee verticale slides. Sla ze over als niemand ze nodig heeft.

--

<p class="kicker">Optioneel · Wit scherm of toetsen doen niets?</p>

## Eerst klikken, dan de vaste herstelprompt

<div class="defbox">
  <p><strong>Stap 1.</strong> Klik in het browservenster, zodat het venster focus heeft.</p>
  <p><strong>Stap 2.</strong> Werkt het nog niet? Stuur deze prompt naar de Game Coach:</p>
  <p>“Het spel start nog niet goed of reageert niet op toetsen. Controleer de event listeners en geef opnieuw het volledige, zelfstandig werkende index.html-bestand zonder externe bestanden.”</p>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">12</span></div>

Note: Technisch vangnet. Houd teams weg uit ingewikkelde code-debugging.

--

<p class="kicker">Optioneel · Bonus-twists voor snelle teams</p>

## Draait je game al en heeft een buur hem getest?

<div class="cards">
  <div class="glr-card"><span class="k">Twist 1</span><h3>Nul Woorden</h3><p>Haal alle uitlegzinnen weg; leg de besturing uit met vormen, pijlen, kleur en compositie.</p></div>
  <div class="glr-card"><span class="k">Twist 2</span><h3>Kleurenblind-proof</h3><p>Punten en gevaar blijven ook in zwart-wit of bij rood-groen duidelijk.</p></div>
  <div class="glr-card"><span class="k">Twist 3</span><h3>Kantine-Duel</h3><p>Tweede speler op hetzelfde toetsenbord (W/A/S/D), met eigen vorm en kleur.</p></div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">13</span></div>

Note: Goed-plafond. Alleen voor teams die binnen 20 minuten een goed werkend prototype hebben én een korte buur-playtest hebben gedaan (een student van een buurtafel speelt 2 minuten zonder uitleg). Na de verbetering een vinkje in kolom 4 (Bonus: Iteratie / Twist).

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Code freeze · 01:32</p>

## Stop met bouwen en zet je game klaar

<div class="cards">
  <div class="glr-card"><span class="k">1</span><p>Stop met aanpassen. Je laatst werkende versie telt.</p></div>
  <div class="glr-card"><span class="k">2</span><p>Open index.html op het startscherm.</p></div>
  <div class="glr-card glr-card--accent"><span class="k">3</span><p>Druk op F11 voor volledig scherm.</p></div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">14</span></div>

Note: Tijd 01:32–01:35. Deel in deze drie minuten aan iedere student 2 post-its uit, bij voorkeur in twee kleuren voor de twee awards. Wie na de 2-minutenwaarschuwing van 01:30 nog niet werkt, zet de laatst werkende versie klaar.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Fase 4 · 01:35 – 01:50 · Silent Winter Arcade</p>

## Speel, observeer en stem, zonder uitleg

<div class="row">
  <div class="col vcenter" style="flex:1 1 64%">
    <div class="rows rows--tight">
      <div class="listrow"><span class="n">01</span><div><h3>Eén Stille Host blijft zitten</h3><p>Geen woord uitleg over besturing of regels.</p></div></div>
      <div class="listrow"><span class="n">02</span><div><h3>De rest speelt de games van anderen</h3><p>De host noteert waar de speler twijfelt.</p></div></div>
      <div class="listrow"><span class="n">03</span><div><h3>Plak 2 post-its bij 2 laptops</h3><p>Vormgeving en UX zonder uitleg, met een korte reden.</p></div></div>
    </div>
  </div>
  <div class="col" style="flex:1 1 36%">
    <div class="timer" data-timer="07:00" role="group" aria-label="Ronde-timer 7 minuten">
      <div class="t-dial">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="t-track" cx="60" cy="60" r="54"></circle>
          <circle class="t-prog" cx="60" cy="60" r="54"></circle>
        </svg>
        <div class="t-face"><span class="t-time">07:00</span><span class="t-label">Ronde</span></div>
      </div>
      <div class="t-btns">
        <button class="t-btn t-start" type="button">Start</button>
        <button class="t-btn t-reset" type="button">Reset</button>
      </div>
    </div>
  </div>
</div>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">15</span></div>

Note: Tijd 01:35–01:49, twee rondes van 7 minuten; start de timer bij elke ronde. Ronde 1 (01:35–01:42): één student per team blijft als Stille Host bij de eigen laptop, de andere twee lopen rond. Gouden Observatieregel: de host mag bezoekers welkom heten maar legt niets uit over besturing of regels; kijkt puur naar scherm en speler en noteert kort op het werkblad: waar twijfelt de speler, zijn vormen, kleuren en teksten direct duidelijk? Ronde 2 (01:42–01:49): roep "Wissel van Host!" zodat de eerste host ook zelf alle games kan spelen. Awards: Sterkste DESIGN1 Vormgeving (basisvormen, kleurcontrast, compositie, typografie) en Beste UX zonder Uitleg. Iedereen plakt twee post-its naast twee verschillende laptops.

---

<!-- .slide: class="slide-hero-scrim scrim-bottom" data-background-image="assets/16-transfer-winter-arcade.png" data-background-size="cover" -->

<p class="kicker kicker--lime">Reflectie · aan het whiteboard</p>

## Wat deed AI razendsnel, en wat bleef van jou?

<ul>
  <li class="fragment">Wat deed de Game Coach vandaag razendsnel?</li>
  <li class="fragment">Wat ging mis voor de Stille Host?</li>
  <li class="fragment">Welke DESIGN1-aanpassing maakt Sprint 2 twee keer beter?</li>
</ul>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">16</span></div>

Note: Tijd 01:50–01:59. Eerst awards (01:50–01:53): iedereen weer op zijn plek, laptops dicht; tel welke teams de meeste post-its hebben voor Vormgeving en UX en geef een gezamenlijk applaus. Daarna reflectie (01:53–01:59): vul met steekwoorden uit de klas de twee kolommen rechts op het whiteboard. Vraag 1, voorbeelden: code genereren, beweging, botsingen en timers. Vraag 2: mensen wisten niet welke toets werkte, zagen het verschil niet tussen veilig en gevaarlijk, of lazen lange tekst niet. Vraag 3, stel dat er na de vakantie 15 minuten voor Sprint 2 (Iterate) zijn: welke aanpassing in vorm, kleur, compositie of lettertype? Laat twee à drie teams hun belangrijkste observatie noemen.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Afsluiting · Onthoud dit</p>

## AI bouwt wat je vraagt. Jij ziet hoe een speler kijkt.

<ul>
  <li class="fragment">Je ontwierp met <strong>vormen, kleur, typografie en compositie</strong>.</li>
  <li class="fragment">Een <strong>Stille Host</strong> ziet wat je zelf niet meer ziet.</li>
  <li class="fragment">Bewaar je <strong>index.html</strong> in Teams om thuis te laten zien.</li>
</ul>

<p class="lede" style="margin-top:28px"><span class="highlight">Fijne kerstvakantie!</span></p>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">17</span></div>

Note: Tijd 01:59–02:00. Kernconclusie: AI bouwt razendsnel wat je vraagt, maar alleen een menselijke ontwerper ziet en begrijpt hoe een echte speler naar een scherm kijkt. Herinner trotse teams eraan dat ze hun index.html in Teams kunnen bewaren en wens de klas een fijne kerstvakantie.

--

<p class="kicker">Verdieping · Bronnen</p>

## Onderbouwing en literatuur

<p class="small">Sweller, van Merriënboer &amp; Paas (2019) · Prather e.a. (2024) · Buxton (2007) · Tversky &amp; Suwa (2009) · Mollick &amp; Mollick (2023) · Solarski (2012) · Fowler e.a. (2016) · Hattie &amp; Timperley (2007) · Nielsen (1993).</p>
<p class="small">Beelden gegenereerd met Google Gemini, december 2026.</p>

<div class="footer"><span>Design1 · Winter Micro-Jam</span><span class="num">18</span></div>

Note: De volledige literatuurlijst staat in het docentendraaiboek, sectie 7.
