# SVG-blueprints voor Assertion-Evidence-slides

Vijf kant-en-klare inline `<svg>`-diagrammen in de GLR-huisstijl. Gebruik er een
zodra de bewering van een slide over een **proces**, een **structuur**, een
**afweging**, een **misvatting** of een **planning** gaat. Val dan niet terug op
een rij tekstkaarten: het diagram is het bewijs, de kop is de bewering.

Dit bestand is bewust geen `slides.md`: kopieer het blok dat je nodig hebt naar
de `slides.md` van je presentatie en vervang de Nederlandse teksten.

| # | Blueprint | Bloom-niveau | Mayer-principe | Beweging |
|---|---|---|---|---|
| 1 | [Proces / pipeline](#1-proces--pipeline) | Begrijpen, Toepassen | Segmentatie | `fragment draw-path` + `fragment` per stap |
| 2 | [2×2-afwegingsmatrix](#2-22-afwegingsmatrix) | Analyseren, Evalueren | Signalisering | `fragment spotlight` per kwadrant |
| 3 | [Gelaagde architectuur met zoom](#3-gelaagde-architectuur-met-zoom) | Begrijpen, Analyseren | Ruimtelijke nabijheid, Segmentatie | `data-auto-animate` + `data-id` |
| 4 | [Misvatting versus mentaal model](#4-misvatting-versus-mentaal-model) | Begrijpen, Evalueren | Signalisering | `spotlight`, `strike-replace`, `callout-pop` |
| 5 | [Tijdlijn / sprintstrook](#5-tijdlijn--sprintstrook) | Onthouden, Toepassen | Segmentatie | `fragment draw-path` + `fragment` |

## Afspraken voor elk blueprint

- **Afmetingen**: `viewBox="0 0 1142 H"` met `H ≤ 360` (1142 px is de
  binnenbreedte van het canvas). Zet op elke svg
  `style="width:100%;max-height:370px;height:auto;display:block"`. Zo past
  `.kicker` + kop van twee regels + svg + `.footer` altijd binnen de 602 px
  binnenhoogte.
- **Toegankelijkheid**: `role="img"` en `aria-labelledby` naar een `<title>` en
  `<desc>` met een Nederlandse beschrijving van wat het diagram laat zien. Id's
  zijn documentbreed uniek: hernoem ze als je een blueprint twee keer in een
  deck gebruikt.
- **Inkt = `currentColor`**: lijnen en tekst volgen de kleur van de slide, dus
  het diagram werkt ook op een `.slide-invert`. Zet `fill="currentColor"` op de
  tekstgroep; een kale `<text>` is zwart.
- **Neutrale vlakken**: `fill="currentColor" fill-opacity="0.06"` met
  `stroke="currentColor" stroke-opacity="0.24"`. Gebruik hier **nooit**
  `var(--stock)` of `var(--sheet)`: die keren niet om op een donkere slide,
  terwijl `currentColor` dan wit wordt (wit op wit).
- **Accent = `var(--mark)`** (GLR-groen `#8FE507`), altijd als vlak. Tekst in een
  groen vlak krijgt expliciet `style="fill:var(--key)"` (zwart, 13,4:1); erft ze
  `currentColor`, dan wordt ze op een donkere slide wit op groen (1,6:1).
- **Lettertypen**: `style="font-family:var(--font-display);font-weight:800"` voor
  kopjes in het diagram, `var(--font-mono)` voor labels, de rest erft
  `var(--font-body)` van de svg. Tekst in het diagram is minimaal 22 (svg-eenheden,
  hier 1:1 met px).
- **Kleur is nooit de enige drager**: de groene vlakken hebben ook een label,
  vorm of stippellijn.
- **`pathLength="1"`** op elke vorm met `fragment draw-path`; zonder dat tekent
  de lijn niet netjes uit.
- **Geen lege regels** binnen de html/svg-blokken, anders breekt de
  markdown-parser het blok af.
- Geen eigen CSS: alleen de klassen uit `shared/css/glr-theme.css`.

---

## 1. Proces / pipeline

**Gebruik**: een reeks stappen waarvan de volgorde de boodschap is. De pijlen
tekenen zich per klik en de volgende stap verschijnt gelijk met zijn pijl. Pas
het aantal knooppunten aan (4 passen met breedte 230; bij 5 maak je ze 190 breed).

```markdown
<p class="kicker">Proces · van idee tot oplevering</p>

## Elke stap levert de invoer voor de volgende

<svg viewBox="0 0 1142 250" role="img" aria-labelledby="pf-t pf-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:28px">
  <title id="pf-t">Vier stappen achter elkaar</title>
  <desc id="pf-d">Ontwerp leidt tot bouw, bouw tot test en test tot oplevering. De laatste stap, oplevering, is groen.</desc>
  <defs><marker id="pf-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
    <g>
      <rect x="1" y="50" width="230" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="1" y="50" width="230" height="8"/>
      <text x="24" y="98" style="font-family:var(--font-mono);font-weight:600" font-size="22">STAP 1</text>
      <text x="24" y="140" style="font-family:var(--font-display);font-weight:800" font-size="32">Ontwerp</text>
      <text x="24" y="176" font-size="22">Schets en keuze</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M235 125 H 300" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#pf-pijl)"/>
    <g class="fragment" data-fragment-index="1">
      <rect x="305" y="50" width="230" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="305" y="50" width="230" height="8"/>
      <text x="328" y="98" style="font-family:var(--font-mono);font-weight:600" font-size="22">STAP 2</text>
      <text x="328" y="140" style="font-family:var(--font-display);font-weight:800" font-size="32">Bouw</text>
      <text x="328" y="176" font-size="22">Werkend prototype</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M539 125 H 604" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#pf-pijl)"/>
    <g class="fragment" data-fragment-index="2">
      <rect x="609" y="50" width="230" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect x="609" y="50" width="230" height="8"/>
      <text x="632" y="98" style="font-family:var(--font-mono);font-weight:600" font-size="22">STAP 3</text>
      <text x="632" y="140" style="font-family:var(--font-display);font-weight:800" font-size="32">Test</text>
      <text x="632" y="176" font-size="22">Echte gebruikers</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="3" pathLength="1" d="M843 125 H 908" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#pf-pijl)"/>
    <g class="fragment" data-fragment-index="3">
      <rect x="913" y="50" width="228" height="150" style="fill:var(--mark)"/>
      <text x="936" y="98" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">STAP 4</text>
      <text x="936" y="140" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="32">Oplevering</text>
      <text x="936" y="176" style="fill:var(--key)" font-size="22">Klant akkoord</text>
    </g>
  </g>
</svg>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">00</span></div>

Note: Eén klik per stap: de pijl tekent zich en de volgende stap verschijnt. Vraag voor je klikt wat er volgens de studenten nu gebeurt.
```

**Aanpassen**: pijl `d` loopt van de rechterrand van het ene knooppunt (+4) tot de
linkerrand van het volgende (−5); de pijlpunt past binnen die 65 px. In de pdf
staat het diagram in zijn eindstand.

---

## 2. 2×2-afwegingsmatrix

**Gebruik**: Analyseren of Evalueren, bijvoorbeeld impact × inspanning. De assen
staan buiten `.spotlight-stage`, dus ze dimmen niet; alleen het kwadrant dat
aan de beurt is blijft helder en krijgt een groene rand (`.spotlight-ring`). De
rand is een eigen `<rect>` omdat `outline` niet op svg-kinderen werkt, en hij
verdwijnt vanzelf zodra het volgende kwadrant aan de beurt is.

```markdown
<p class="kicker">Afweging · impact tegenover inspanning</p>

## Begin linksboven: veel impact voor weinig werk

<svg viewBox="0 0 1142 360" role="img" aria-labelledby="mx-t mx-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:24px">
  <title id="mx-t">Matrix van impact tegenover inspanning</title>
  <desc id="mx-d">Vier kwadranten. Linksboven veel impact, weinig inspanning: eerst doen. Rechtsboven veel impact, veel inspanning: plannen. Linksonder weinig impact, weinig inspanning: meenemen. Rechtsonder weinig impact, veel inspanning: laten vallen.</desc>
  <defs><marker id="mx-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor" style="font-family:var(--font-mono);font-weight:600" font-size="22">
    <path d="M84 312 V 6" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#mx-pijl)"/>
    <path d="M100 326 H 1138" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#mx-pijl)"/>
    <text transform="translate(58 14) rotate(-90)" text-anchor="end">HOOG</text>
    <text transform="translate(58 160) rotate(-90)" text-anchor="middle">IMPACT</text>
    <text transform="translate(58 310) rotate(-90)">LAAG</text>
    <text x="100" y="354">LAAG</text>
    <text x="615" y="354" text-anchor="middle">INSPANNING</text>
    <text x="1130" y="354" text-anchor="end">HOOG</text>
  </g>
  <g class="spotlight-stage" fill="currentColor">
    <g class="fragment spotlight" data-fragment-index="1">
      <rect x="100" y="10" width="505" height="140" style="fill:var(--mark)"/>
      <rect class="spotlight-ring" x="94" y="4" width="517" height="152"/>
      <text x="124" y="56" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">EERST</text>
      <text x="124" y="98" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="32">Quick wins</text>
      <text x="124" y="132" style="fill:var(--key)" font-size="22">Doe dit deze sprint</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="2">
      <rect x="625" y="10" width="505" height="140" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="619" y="4" width="517" height="152"/>
      <text x="649" y="56" style="font-family:var(--font-mono);font-weight:600" font-size="22">DAARNA</text>
      <text x="649" y="98" style="font-family:var(--font-display);font-weight:800" font-size="32">Grote kansen</text>
      <text x="649" y="132" font-size="22">Plan ze in met een eigen team</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="3">
      <rect x="100" y="170" width="505" height="140" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <rect class="spotlight-ring" x="94" y="164" width="517" height="152"/>
      <text x="124" y="216" style="font-family:var(--font-mono);font-weight:600" font-size="22">ONDERWEG</text>
      <text x="124" y="258" style="font-family:var(--font-display);font-weight:800" font-size="32">Vulwerk</text>
      <text x="124" y="292" font-size="22">Alleen als er tijd over is</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="4">
      <rect x="625" y="170" width="505" height="140" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
      <rect class="spotlight-ring" x="619" y="164" width="517" height="152"/>
      <text x="649" y="216" style="font-family:var(--font-mono);font-weight:600" font-size="22">SCHRAPPEN</text>
      <text x="649" y="258" style="font-family:var(--font-display);font-weight:800" font-size="32">Geldverspilling</text>
      <text x="649" y="292" font-size="22">Veel werk, weinig effect</text>
    </g>
  </g>
</svg>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">00</span></div>

Note: Laat de studenten eerst zelf een item in een kwadrant plaatsen (denken, delen). Klik daarna kwadrant voor kwadrant; de overige kwadranten dimmen tot 28%. De assen blijven helder.
```

**Aanpassen**: wissel de kwadrantteksten en as-labels. Het groene kwadrant is de
aanbevolen keuze; de ander zijn vlak, gestippeld (vorm naast kleur) en gelabeld.

---

## 3. Gelaagde architectuur met zoom

**Gebruik**: een systeem met lagen waarvan je er één uitlicht. Twee
`data-auto-animate`-dia's: op dia A staat de stapel als `.step-map`, op dia B
schuift de hele stapel naar een `.context-strip` en groeit de gekozen laag uit
tot een detailvlak met een svg. Elke `data-id` komt per dia **één keer** voor
(`l1`–`l4` op elke dia, `detail`, `title` en `footer` hooguit één keer), en de
actieve stap krijgt `is-active`.

```markdown
<!-- .slide: data-auto-animate -->

<p class="kicker">Architectuur · de stapel</p>

## Een webapp bestaat uit vier lagen <!-- .element: data-id="title" -->

<div class="step-map" style="flex-direction:column;gap:10px;margin-top:22px">
  <div class="step" data-id="l1" style="min-height:0;padding:14px 20px;align-items:center">1 · Interface</div>
  <div class="step" data-id="l2" style="min-height:0;padding:14px 20px;align-items:center">2 · Logica</div>
  <div class="step" data-id="l3" style="min-height:0;padding:14px 20px;align-items:center">3 · Data</div>
  <div class="step" data-id="l4" style="min-height:0;padding:14px 20px;align-items:center">4 · Server</div>
</div>

<div class="footer" data-id="footer"><span>Vak · Onderwerp</span><span class="num">00</span></div>

Note: Auto-animate, deel 1. Vraag welke laag de studenten het meest tegenkomen. Op de volgende dia zoomen we in op laag 2.

---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step" data-id="l1">1 · Interface</div>
  <div class="step is-active" data-id="l2">2 · Logica</div>
  <div class="step" data-id="l3">3 · Data</div>
  <div class="step" data-id="l4">4 · Server</div>
</div>

## De logica-laag vertaalt een klik naar een opdracht <!-- .element: data-id="title" -->

<div class="step-detail" data-id="detail">
<svg viewBox="0 0 1142 260" role="img" aria-labelledby="ar-t ar-d" style="width:100%;max-height:370px;height:auto;display:block">
  <title id="ar-t">Binnen de logica-laag</title>
  <desc id="ar-d">Een aanvraag gaat van de controller naar de service en van de service naar de repository, die de data-laag aanroept.</desc>
  <defs><marker id="ar-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g fill="currentColor">
    <rect x="1" y="40" width="320" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
    <text x="24" y="90" style="font-family:var(--font-mono);font-weight:600" font-size="22">ONTVANGT</text>
    <text x="24" y="136" style="font-family:var(--font-display);font-weight:800" font-size="32">Controller</text>
    <text x="24" y="170" font-size="22">Leest de aanvraag</text>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M325 115 H 392" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#ar-pijl)"/>
    <g class="fragment" data-fragment-index="1">
      <rect x="397" y="40" width="320" height="150" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <text x="420" y="90" style="font-family:var(--font-mono);font-weight:600" font-size="22">BESLIST</text>
      <text x="420" y="136" style="font-family:var(--font-display);font-weight:800" font-size="32">Service</text>
      <text x="420" y="170" font-size="22">Past de regels toe</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M721 115 H 788" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#ar-pijl)"/>
    <g class="fragment" data-fragment-index="2">
      <rect x="793" y="40" width="348" height="150" style="fill:var(--mark)"/>
      <text x="816" y="90" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">HAALT OP</text>
      <text x="816" y="136" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="32">Repository</text>
      <text x="816" y="170" style="fill:var(--key)" font-size="22">Praat met de data-laag</text>
    </g>
  </g>
</svg>
</div>

<div class="footer" data-id="footer"><span>Vak · Onderwerp</span><span class="num">00</span></div>

Note: Auto-animate, deel 2. De overige lagen zijn in de contextbalk geland, laag 2 staat groen. Klik de twee pijlen voor het pad binnen de laag. Maak voor laag 3 een derde dia met dezelfde structuur; verplaats dan alleen `is-active`.
```

**Aanpassen**: gebruik voor elke extra laag een eigen dia B met dezelfde `l1`–`l4`.
De svg staat in een gewone `div` met `data-id="detail"`, want auto-animate
werkt betrouwbaar op html-elementen, niet op svg-kinderen. Lukt het inzoomen
niet vloeiend, controleer dan of dezelfde `data-id` niet twee keer op één dia staat.

---

## 4. Misvatting versus mentaal model

**Gebruik**: Gagné-gebeurtenis 7 (feedback) of na een Concept Test. Links het
foute model, rechts het juiste. Volgorde per klik: (1) spotlight op de
misvatting, (2) de zin wordt doorgestreept en vervangen, (3) spotlight op het
juiste model, (4–5) labels bij het bewijs. Op een `.slide-invert` werkt het
diagram ongewijzigd (inkt volgt `currentColor`).

```markdown
<p class="kicker">Misvatting → correctie</p>

## Een variabele is een naam, geen doos

<div class="evidence-stage" style="margin-top:20px">
<svg viewBox="0 0 1142 290" role="img" aria-labelledby="mv-t mv-d" style="width:100%;max-height:370px;height:auto;display:block">
  <title id="mv-t">Misvatting en juist model van een variabele</title>
  <desc id="mv-d">Links een doos met de waarde 42, de misvatting. Rechts twee namen, x en y, die allebei naar dezelfde waarde 42 wijzen.</desc>
  <defs><marker id="mv-pijl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
  <g class="spotlight-stage" fill="currentColor">
    <g class="fragment spotlight" data-fragment-index="1">
      <rect class="spotlight-ring" x="3" y="3" width="554" height="284"/>
      <text x="24" y="44" style="font-family:var(--font-mono);font-weight:600" font-size="22">MISVATTING</text>
      <rect x="150" y="90" width="260" height="160" fill-opacity="0.06" stroke="currentColor" stroke-width="4" stroke-dasharray="12 8"/>
      <text x="280" y="196" text-anchor="middle" style="font-family:var(--font-display);font-weight:800" font-size="64">42</text>
      <text x="280" y="82" text-anchor="middle" style="font-family:var(--font-mono);font-weight:600" font-size="22">x = doos</text>
    </g>
    <g class="fragment spotlight" data-fragment-index="3">
      <rect class="spotlight-ring" x="585" y="3" width="554" height="284"/>
      <text x="606" y="44" style="font-family:var(--font-mono);font-weight:600" font-size="22">JUIST MODEL</text>
      <rect x="640" y="90" width="110" height="52" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <text x="695" y="126" text-anchor="middle" style="font-family:var(--font-mono);font-weight:600" font-size="26">x</text>
      <rect x="640" y="190" width="110" height="52" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.24" stroke-width="2"/>
      <text x="695" y="226" text-anchor="middle" style="font-family:var(--font-mono);font-weight:600" font-size="26">y</text>
      <path d="M754 116 L 906 158" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#mv-pijl)"/>
      <path d="M754 216 L 906 174" fill="none" stroke="currentColor" stroke-width="4" marker-end="url(#mv-pijl)"/>
      <rect x="912" y="116" width="180" height="100" style="fill:var(--mark)"/>
      <text x="1002" y="184" text-anchor="middle" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="56">42</text>
    </g>
  </g>
</svg>
<span class="callout-tag fragment callout-pop" data-fragment-index="4" style="--x:56%;--y:62%">1 · De naam wijst, de waarde staat los</span>
<span class="callout-tag fragment callout-pop" data-fragment-index="5" style="--x:70%;--y:2%">2 · Twee namen, één waarde</span>
</div>

<p class="lede fragment strike-replace" data-fragment-index="2" style="margin-top:18px"><span class="was">Een variabele is een doos met een waarde.</span><span class="now">Een variabele is een naam die naar een waarde wijst.</span></p>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">00</span></div>

Note: Vraag eerst welke van de twee beelden de studenten in hun hoofd hebben. Klik 1: de misvatting licht op. Klik 2: de zin wordt doorgestreept. Klik 3: het juiste model. Klik 4 en 5: de labels bij het bewijs.
```

**Aanpassen**: wissel de voorbeeldinhoud, houd de volgorde. Staat de feedback na
een Concept Test, zet dan `<!-- .slide: class="slide-invert" -->` boven de dia;
niets anders verandert. Positioneer de labels met `--x` en `--y` (procenten van
de `.evidence-stage`).

---

## 5. Tijdlijn / sprintstrook

**Gebruik**: een planning of leerroute. Verleden (gevuld en met vinkje), nu
(groen met markering) en toekomst (gestippeld) verschillen in vorm, niet alleen
in kleur. Mijlpalen verschijnen per klik, met hun label.

```markdown
<p class="kicker">Planning · sprintroute</p>

## We zijn halverwege: het prototype staat, de test volgt

<svg viewBox="0 0 1142 260" role="img" aria-labelledby="tl-t tl-d" style="width:100%;max-height:370px;height:auto;display:block;margin-top:24px">
  <title id="tl-t">Vijf sprints met drie mijlpalen</title>
  <desc id="tl-d">Sprint 1 en 2 zijn af, sprint 3 loopt, sprint 4 en 5 volgen. Mijlpalen: prototype na sprint 2, test na sprint 4, oplevering na sprint 5.</desc>
  <g fill="currentColor">
    <path d="M561 6 L 583 6 L 572 28 Z"/>
    <text x="594" y="26" style="font-family:var(--font-mono);font-weight:600" font-size="22">NU</text>
    <g>
      <rect x="1" y="44" width="210" height="100" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.4" stroke-width="2"/>
      <text x="20" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">Sprint 1</text>
      <text x="20" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">✓ af</text>
    </g>
    <g>
      <rect x="234" y="44" width="210" height="100" fill-opacity="0.16" stroke="currentColor" stroke-opacity="0.4" stroke-width="2"/>
      <text x="253" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">Sprint 2</text>
      <text x="253" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">✓ af</text>
    </g>
    <g>
      <rect x="467" y="44" width="210" height="100" style="fill:var(--mark)"/>
      <text x="486" y="88" style="font-family:var(--font-display);font-weight:800;fill:var(--key)" font-size="30">Sprint 3</text>
      <text x="486" y="122" style="font-family:var(--font-mono);font-weight:600;fill:var(--key)" font-size="22">▶ bezig</text>
    </g>
    <g>
      <rect x="700" y="44" width="210" height="100" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
      <text x="719" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">Sprint 4</text>
      <text x="719" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">○ gepland</text>
    </g>
    <g>
      <rect x="931" y="44" width="210" height="100" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="10 8"/>
      <text x="950" y="88" style="font-family:var(--font-display);font-weight:800" font-size="30">Sprint 5</text>
      <text x="950" y="122" style="font-family:var(--font-mono);font-weight:600" font-size="22">○ gepland</text>
    </g>
    <path class="fragment draw-path" data-fragment-index="1" pathLength="1" d="M339 148 V 196" fill="none" stroke="currentColor" stroke-width="4"/>
    <text class="fragment" data-fragment-index="1" x="339" y="232" text-anchor="middle" font-size="24" style="font-weight:700">◆ Prototype</text>
    <path class="fragment draw-path" data-fragment-index="2" pathLength="1" d="M805 148 V 196" fill="none" stroke="currentColor" stroke-width="4"/>
    <text class="fragment" data-fragment-index="2" x="805" y="232" text-anchor="middle" font-size="24" style="font-weight:700">◆ Gebruikerstest</text>
    <path class="fragment draw-path" data-fragment-index="3" pathLength="1" d="M1036 148 V 196" fill="none" stroke="currentColor" stroke-width="4"/>
    <text class="fragment" data-fragment-index="3" x="1036" y="232" text-anchor="middle" font-size="24" style="font-weight:700">◆ Oplevering</text>
  </g>
</svg>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">00</span></div>

Note: Wijs eerst naar "NU" en vraag wat er in de eerste twee sprints is gebeurd. Klik daarna de drie mijlpalen af.
```

**Aanpassen**: houd de blokbreedte op 210 met 23 ertussen (5 blokken = 1142 px).
Verplaats de "NU"-driehoek en de groene vulling samen naar de lopende sprint.
