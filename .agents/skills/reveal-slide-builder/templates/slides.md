<!-- frontmatter
title: "Titel van de les"
cohort: "2026-2027"
leerjaar: 1
module: 1
periode: 1
auteur: "Docententeam CSD"
tags: ["Onderwerp", "Vak", "Tag"]
-->

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar" style="margin-top:150px"></div>
<p class="kicker kicker--lime">Vak · Periode · Creative Software Developer</p>
<h1 class="title title--xl" style="color:#fff">Titel van de les</h1>
<p class="lede" style="color:#EDEDED;font-size:30px">Ondertitel of lesdoel in één regel.</p>
<div class="footer"><span>Vak · Onderwerp</span><span class="num">01</span></div>

Note: Welkom-woord en korte context. Vertel wat er vandaag op het programma staat.

---

<p class="kicker">Leerdoelen</p>

## Aan het einde van deze les kun je …

1. eerste meetbare leerdoel (Onthouden/Begrijpen);
2. tweede meetbare leerdoel (Toepassen);
3. derde meetbare leerdoel (Analyseren/Creëren).

<div class="footer"><span>Vak · Onderwerp</span><span class="num">02</span></div>

Note: Benoem de doelen expliciet; dit is Gagné's tweede instructiegebeurtenis.

---

<!-- .slide: class="slide-hero-scrim scrim-left" data-background-image="assets/03-hook-onderwerp.png" data-background-size="cover" -->

<p class="kicker">Hook · Waarom dit ertoe doet</p>

## Eén stelling die de les opent

<p class="lede">Eén korte zin die de spanning zet.</p>

<p><span class="pill">Kernbegrip</span></p>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">03</span></div>

Note: Fullscreen foto met scrim links (`slide-hero-scrim scrim-left`). Zolang `assets/03-hook-onderwerp.png` ontbreekt, toont de slide een blueprint-vlak met de bestandsnaam. De Gemini-prompt voor dit beeld staat in `VISUAL_PROMPTS.md`; sla het resultaat op onder die bestandsnaam.

---

<p class="kicker">Concept</p>

## Eerste inhoudelijke concept

<p class="lede">Korte uitleg met een <span class="highlight">kernbegrip</span> inline gemarkeerd.</p>

<div class="rows">
  <div class="listrow fragment"><span class="n">01</span><div><h3>Eerste stap</h3><p>Eén zin uitleg.</p></div></div>
  <div class="listrow fragment"><span class="n">02</span><div><h3>Tweede stap</h3><p>Eén zin uitleg.</p></div></div>
</div>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">04</span></div>

Note: Bouw de stappen per klik op (fragmenten).

---

<!-- .slide: class="slide-split-bleed split-image-right split-60" -->

<div class="split-text">
  <p class="kicker">Bewijs</p>
  <h2 class="title">De kop is de bewering, het beeld is het bewijs</h2>
  <p class="lede">Eén zin die het beeld duidt.</p>
  <div class="footer"><span>Vak · Onderwerp</span><span class="num">05</span></div>
</div>
<div class="split-media"><img src="assets/05-split-bewijs.png" alt="Beschrijf wat het beeld laat zien" width="768" height="720" style="--img-pos:50% 50%"></div>

Note: `slide-split-bleed split-image-right split-60`. Het beeld loopt tot de boven-, onder- en rechterrand. Gebruik `split-40` voor een smaller beeld. Maak het beeld 768×720 (60%) of 640×720 (50%). Focuspunt instellen met `--img-pos`. Prompt: zie `VISUAL_PROMPTS.md`.

---

<!-- .slide: class="slide-split-bleed split-image-left" -->

<div class="split-text">
  <p class="kicker">Vergelijk</p>
  <h2 class="title">Beeld links, drie korte punten rechts</h2>
  <div class="callout"><span class="dot"></span><div><h3>Eerste punt</h3><p>Eén regel.</p></div></div>
  <div class="callout"><span class="dot"></span><div><h3>Tweede punt</h3><p>Eén regel.</p></div></div>
  <div class="footer"><span>Vak · Onderwerp</span><span class="num">06</span></div>
</div>
<div class="split-media"><img src="assets/06-split-vergelijk.png" alt="Beschrijf wat het beeld laat zien" width="640" height="720"></div>

Note: Variant `split-image-left` met standaardverhouding 50/50.

---

<!-- .slide: data-auto-animate -->

<p class="kicker">Proces · overzicht</p>

## Vier stappen van idee tot oplevering <!-- .element: data-id="title" -->

<div class="step-map">
  <div class="step" data-id="s1">1 · Ontwerp</div>
  <div class="step" data-id="s2">2 · Bouw</div>
  <div class="step" data-id="s3">3 · Test</div>
  <div class="step" data-id="s4">4 · Lever</div>
</div>

<div class="footer" data-id="footer"><span>Vak · Onderwerp</span><span class="num">07</span></div>

Note: Auto-animate, deel 1. Dezelfde `data-id`'s staan op de volgende slide; de stappen krimpen daar naar de contextbalk. Zet `data-id="footer"` op de footer, anders knippert het paginanummer.

---

<!-- .slide: data-auto-animate -->

<div class="context-strip">
  <div class="step" data-id="s1">1 · Ontwerp</div>
  <div class="step is-active" data-id="s2">2 · Bouw</div>
  <div class="step" data-id="s3">3 · Test</div>
  <div class="step" data-id="s4">4 · Lever</div>
</div>

## Stap 2: Bouw <!-- .element: data-id="title" -->

<div class="step-detail glr-card" data-id="detail">
  <span class="k">Nu aan de beurt</span>
  <h3>Wat je in deze stap doet</h3>
  <p>Eén zin per actie.</p>
</div>

<div class="footer" data-id="footer"><span>Vak · Onderwerp</span><span class="num">08</span></div>

Note: Auto-animate, deel 2. De overzichtsstappen zijn in de contextbalk geland, de actieve stap staat groen.

---

<!-- .slide: data-auto-animate -->

<p class="kicker">Misvatting → correctie</p>

## Wat denk je, en wat klopt? <!-- .element: data-id="title" -->

<div class="row">
  <div class="morph-card is-wrong" data-id="wrong"><span class="k">Misvatting</span><h3>Wat studenten vaak denken</h3><p>Eén zin.</p></div>
  <div class="morph-card" data-id="right"><span class="k">Correctie</span><h3>Wat er echt gebeurt</h3><p>Eén zin.</p></div>
</div>

<div class="footer" data-id="footer"><span>Vak · Onderwerp</span><span class="num">09</span></div>

Note: Morph, deel 1: vraag de studenten eerst om te kiezen welke kaart klopt.

---

<!-- .slide: data-auto-animate -->

<p class="kicker">Misvatting → correctie</p>

## Wat denk je, en wat klopt? <!-- .element: data-id="title" -->

<div class="row">
  <div class="morph-card is-wrong" data-id="wrong" style="flex:0 0 26%"><span class="k">Misvatting</span><h3>Wat studenten vaak denken</h3></div>
  <div class="morph-card morph-focus" data-id="right"><span class="k">Correctie</span><h3>Wat er echt gebeurt</h3><p>De uitleg krijgt de ruimte.</p></div>
</div>

<div class="footer" data-id="footer"><span>Vak · Onderwerp</span><span class="num">10</span></div>

Note: Morph, deel 2: de misvatting krimpt weg en de correctie groeit naar het midden.

---

<p class="kicker">Spotlight · beeld</p>

## Kijk hier eerst

<div class="spotlight-stage" style="height:430px;margin-top:22px">
  <img src="assets/wireframe.png" alt="Wireframe van de interface" width="1142" height="430" style="width:100%;height:100%;object-fit:cover">
  <div class="spot fragment" style="--x:3%;--y:6%;--w:44%;--h:24%"></div>
  <div class="spot fragment" style="--x:52%;--y:40%;--w:44%;--h:50%"></div>
</div>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">11</span></div>

Note: `.spot` is een overlay: de rest van het beeld wordt donker, het gekozen gebied blijft helder. Beeld 1142×430 (de standaard breedte van het canvas) zodat de percentages kloppen. Gebruik `.spot` niet samen met `.spotlight`.

---

<p class="kicker">Spotlight · onderdelen</p>

## Eén onderdeel tegelijk

<div class="cards spotlight-stage">
  <div class="glr-card fragment spotlight"><span class="k">Onderdeel A</span><h3>Eerste</h3><p>Eén zin.</p></div>
  <div class="glr-card fragment spotlight"><span class="k">Onderdeel B</span><h3>Tweede</h3><p>Eén zin.</p></div>
  <div class="glr-card fragment spotlight"><span class="k">Onderdeel C</span><h3>Derde</h3><p>Eén zin.</p></div>
</div>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">12</span></div>

Note: `.fragment.spotlight` in een `.spotlight-stage`: het actieve onderdeel krijgt een groene rand, de andere dimmen naar 0.28.

---

<p class="kicker">Oorzaak → gevolg</p>

## De keten bouwt zich per klik op

<svg viewBox="0 0 1142 220" width="1142" height="220" role="img" aria-label="Drie stappen: oorzaak, tussenstap, gevolg" style="margin-top:30px">
  <defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#000"/></marker></defs>
  <g fill="#F0F2F4" stroke="#000" stroke-width="3">
    <rect x="2" y="60" width="300" height="100"/>
    <rect x="421" y="60" width="300" height="100"/>
    <rect x="840" y="60" width="300" height="100" fill="#8FE507"/>
  </g>
  <g font-family="Archivo, Arial, sans-serif" font-size="26" font-weight="700" fill="#000" text-anchor="middle">
    <text x="152" y="118">Oorzaak</text><text x="571" y="118">Tussenstap</text><text x="990" y="118">Gevolg</text>
  </g>
  <path class="fragment draw-path" pathLength="1" d="M304 110 H 417" fill="none" stroke="#000" stroke-width="4" marker-end="url(#ah)"/>
  <path class="fragment draw-path" pathLength="1" d="M723 110 H 836" fill="none" stroke="#000" stroke-width="4" marker-end="url(#ah)"/>
</svg>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">13</span></div>

Note: `fragment draw-path` op een svg-pad. Zet `pathLength="1"` op elke vorm; zonder dat tekent het pad niet netjes uit. Voor een proces, afwegingsmatrix, gelaagde architectuur, misvatting of tijdlijn staan kant-en-klare svg's in `svg-blueprints.md`.

---

<p class="kicker">Misvatting → correctie</p>

## Haal de misvatting weg

<p class="lede fragment strike-replace" style="margin-top:30px"><span class="was">Een variabele is een doos met een waarde.</span><span class="now">Een naam die naar een waarde wijst.</span></p>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">14</span></div>

Note: `fragment strike-replace` met `.was` en `.now`: bij de klik wordt de misvatting doorgestreept en verschijnt de correctie ernaast.

---

<p class="kicker">Labels op het bewijs</p>

## Het label staat bij het beeld

<div class="evidence-stage" style="height:430px;margin-top:22px">
  <img src="assets/screenshot.png" alt="Schermafbeelding van de interface" width="1142" height="430" style="width:100%;height:100%;object-fit:cover">
  <span class="callout-tag fragment callout-pop" style="--x:6%;--y:12%">1 · Navigatie</span>
  <span class="callout-tag fragment callout-pop" style="--x:46%;--y:48%">2 · Hoofdactie</span>
</div>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">15</span></div>

Note: `.callout-tag` met `fragment callout-pop` komt rustig (6px omhoog, 220 ms) boven het bewijs te staan. Positie via `--x` en `--y` in procenten van `.evidence-stage`.

---

<p class="kicker">Codevoorbeeld</p>

## Codevoorbeeld

```javascript [1-2|4-6]
const antwoord = 42;
console.log("Start");

function groet(naam) {
  return `Hallo, ${naam}!`;
}
```
<!-- .element: class="code-lg" -->

<div class="footer"><span>Vak · Onderwerp</span><span class="num">16</span></div>

Note: Loop stap voor stap door de code met de pijltjes (line-highlighting): de actieve regels krijgen een groene balk, de rest dimt. `code-lg` maakt de letters groter voor de achterste rij.

--

<p class="kicker">Verdieping · optioneel</p>

## Verdieping (verticale slide)

Alleen voor optionele verdieping; verplichte stof hoort op de hoofdlijn (`---`).

<div class="footer"><span>Vak · Onderwerp</span><span class="num">17</span></div>

---

<!-- .slide: class="slide-hero-scrim scrim-card at-right" data-background-image="assets/18-context-casus.png" data-background-size="cover" -->

<div class="scrim-card__panel">
  <p class="kicker">Context</p>
  <h2 class="title title--sm">Eén zin die de casus neerzet</h2>
  <p class="lede">Kort onderschrift bij de foto.</p>
</div>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">18</span></div>

Note: `scrim-card at-right`: de foto blijft onbedekt, de tekst staat in een zwart kaartje met groene rand. Gebruik `at-bottom` voor onderaan. Prompt: zie `VISUAL_PROMPTS.md`.

---

<!-- .slide: class="slide-invert" -->

<p class="kicker">Concept Test · Peer Instruction</p>

## Welke uitspraak klopt?

<div class="cards">
  <div class="glr-card"><span class="k">A</span><p>Eerste mogelijke uitspraak.</p></div>
  <div class="glr-card"><span class="k">B</span><p>Tweede mogelijke uitspraak.</p></div>
  <div class="glr-card glr-card--accent fragment custom"><span class="k">C</span><p>Derde mogelijke uitspraak.</p></div>
</div>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">19</span></div>

Note: `slide-invert` zet de hele slide om naar de donkere variant. Laat studenten eerst stemmen, dan met de buur overleggen, en klik dan het juiste antwoord op.

---

<!-- .slide: class="slide-hero-scrim scrim-bottom" data-background-image="assets/20-transfer-onderwerp.png" data-background-size="cover" -->

<p class="kicker">Transfervraag</p>

## Wat verandert er als je dit in je eigen project toepast?

<div class="footer"><span>Vak · Onderwerp</span><span class="num">20</span></div>

Note: `scrim-bottom`: de gradient staat onderaan, kop en vraag staan in het donkere deel van de foto. Prompt: zie `VISUAL_PROMPTS.md`.

---

<div class="row">
  <div class="col vcenter" style="flex:1 1 64%">
    <p class="kicker">Check-in · Denk – deel · 2 minuten</p>
    <h2 class="title title--sm">Wat is het verschil tussen de twee aanpakken die we net zagen?</h2>
    <p class="lede">Denk eerst zelf na, bespreek het dan met je buur.</p>
  </div>
  <div class="col" style="flex:1 1 36%">
    <div class="timer" data-timer="02:00" role="group" aria-label="Overleg-timer 2 minuten">
      <div class="t-dial">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="t-track" cx="60" cy="60" r="54"></circle>
          <circle class="t-prog" cx="60" cy="60" r="54"></circle>
        </svg>
        <div class="t-face"><span class="t-time">02:00</span><span class="t-label">Overleg</span></div>
      </div>
      <div class="t-btns">
        <button class="t-btn t-start" type="button">Start</button>
        <button class="t-btn t-reset" type="button">Reset</button>
      </div>
    </div>
  </div>
</div>

<div class="footer"><span>Vak · Onderwerp</span><span class="num">21</span></div>

Note: Laat studenten 30 seconden nadenken, dan met de buur bespreken (Peer Instruction).

---

<!-- .slide: class="dark" data-background-color="#111111" -->

<div class="bar"></div>
<p class="kicker kicker--lime">Afronding · Onthoud dit</p>

## Samenvatting

- Kernpunt 1
- Kernpunt 2
- Kernpunt 3

**Vervolgstap:** lees hoofdstuk X en maak opdracht Y.

<div class="footer"><span>Vak · Onderwerp</span><span class="num">22</span></div>
