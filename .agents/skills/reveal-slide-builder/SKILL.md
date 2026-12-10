---
name: reveal-slide-builder
description: >
  Bouw en onderhoud GLR-lespresentaties als reveal.js-markdown (slides-as-code).
  Gebruik deze skill bij het omzetten van bronmateriaal uit `input/` (pptx, pdf,
  docx, losse notities) naar een didactisch valide, toegankelijke en consistente
  `slides.md` binnen een presentatiemap, en bij het aanpassen of uitbreiden van
  bestaande reveal.js-presentaties. Deze skill bewaakt de vaste syntaxregels
  (horizontale/verticale slides, YAML-frontmatter, leerdoelen, line-highlighting,
  fragments), de GLR-huisstijl-utilities (`.highlight`, `.glr-card`,
  `.terminal-window`), editoriale layouts met epistemische motion, vijf
  svg-blueprints voor diagrammen en het handmatige beeldprompt-proces
  (`VISUAL_PROMPTS.md` voor Gemini Chat). Voor het didactische ontwerp (Cognitive Load Theory,
  Mayer, Gagné, Bloom) leunt deze skill op de skill `educational-presentation-nl`.
license: MIT
metadata:
  author: GLR CSD
  version: 1.1.0
  language: nl
  companion_skill: educational-presentation-nl
---

# Skill: Reveal.js Presentation Builder (GLR CSD)

## Doel

Transformeer bronmateriaal uit `input/` naar een didactisch valide, toegankelijke
en consistente `slides.md` binnen de repository, en help bij het onderhouden van
bestaande presentaties. De inhoud staat in Markdown; de opmaak komt uit de
gedeelde GLR-huisstijl (`shared/css/glr-theme.css`).

## Bestandsstructuur van een presentatie

Elke presentatie is een map onder `presentations/` met:

```
presentations/<cohort>/jaar-<n>/<vak>/module-<m>/<presentatie>/
├── index.html        # wrapper die reveal.js + glr-theme + slides.md inlaadt
├── slides.md         # de inhoud (met YAML-frontmatter)
├── VISUAL_PROMPTS.md # alleen als het deck gegenereerde beelden nodig heeft
└── assets/           # presentatiespecifieke afbeeldingen/diagrammen
```

Gebruik de templates in `templates/` (`slides.md`, `index.html`, `svg-blueprints.md` en `VISUAL_PROMPTS.md`) als startpunt.
`VISUAL_PROMPTS.md` begint met een `# `-kop en nooit met `---` of `<!-- frontmatter`: de
build en de Studio zouden het anders voor een deck aanzien.

## Vaste syntaxregels

- Slides scheiden met `---` (horizontaal) en `--` (verticaal).
- Alles wat elke leerling moet zien staat op de hoofdlijn (`---`, →). Gebruik
  `--` (↓) alleen voor inhoud die je mag overslaan: optionele verdieping, extra
  hulp voor wie vastloopt of een bronvermelding. De kicker van zo'n sub-slide
  begint met `Verdieping ·` of `Optioneel ·`. Onder `--` horen dus nooit:
  lesdoelen/succescriteria, opdrachtstappen, check-antwoorden of stap 2 van een
  worked example.
- Elke `slides.md` opent met een frontmatter-blok tussen de HTML-comment-markers
  `<!-- frontmatter` en `-->` met de verplichte velden `title`, `cohort`,
  `leerjaar`, `module`, `periode`, `auteur` en `tags`.
- Geen losse HTML voor opmaak; gebruik de GLR-utilities (zie hieronder).
- Geen opmerkingen of bedieningsinstructies voor de docent op de slide zelf
  (zoals "Druk op ↓ voor meer", "Werkt de video niet? Open op YouTube" of
  "Zet CC op Nederlands"). Die horen in de sprekersnotities (`Note:`).
- Splits nooit een concept over meerdere niveaus tegelijk; maximaal één concept
  of programmeerconstructie per slide.

## Frontmatter (verplicht)

Elke `slides.md` opent met een frontmatter-blok tussen de HTML-comment-markers
`<!-- frontmatter` en `-->`. Zo ziet Reveal.js het als een (onzichtbare)
HTML-comment en worden de `---` slide-scheidingstekens nooit met YAML-
frontmatter verward. De YAML tussen de markers is 100% valide.

```yaml
<!-- frontmatter
title: "Asynchrone JavaScript & Promises"
cohort: "2026-2027"
leerjaar: 1
module: 3
periode: 2
auteur: "Docententeam CSD"
tags: ["JavaScript", "Frontend", "Async", "API"]
-->
```

De portaalpagina (`scripts/build-index.js`) leest deze velden voor de
indexering en ondersteunt (voor oudere decks) ook het `--- … ---`-formaat.

## Didactische structuur (verplicht)

Elke les bevat minimaal:

1. **Slide 1** — titel.
2. **Slide 2** — leerdoelen, geformuleerd als *"Aan het einde van deze les kun je…"*.
3. Per **5 inhoudelijke slides** minimaal één actieve verwerkingsopdracht of
   check-in vraag (Peer Instruction / retrieval practice).
4. **Afsluitende slide** met een samenvatting en concrete vervolgstappen.

Orden de inhoud volgens de Taxonomie van Bloom
(Onthouden → Begrijpen → Toepassen → Analyseren → Evalueren → Creëren) en volg
Gagné's instructiegebeurtenissen. Voor de onderbouwing en de volledige
checklists: zie de skill **`educational-presentation-nl`**.

## Verhouding tot `educational-presentation-nl`

Deze repository gebruikt twee complementaire skills:

- **`educational-presentation-nl`** — het didactische en visuele ontwerp:
  Cognitive Load Theory, Mayers principes, Gagné's 9 instructiegebeurtenissen,
  Bloom, Peer Instruction, beeldgebruik en toegankelijkheid (WCAG 2.1 AA).
- **`reveal-slide-builder`** (deze skill) — de *technische* vertaling naar
  reveal.js: markdown-syntax (`---`/`--`), YAML-frontmatter, line-highlighting,
  fragments en de GLR-huisstijl-utilities.

**Precedentie bij twijfel:** didactische en toegankelijkheidskeuzes volgen
`educational-presentation-nl`; de reveal.js-syntax, bestandsstructuur en styling
volgen deze skill. De vuistregels "elke 5 slides een actieve opdracht" (deze
skill) en "elke 10–15 minuten een Peer Instruction-checkpoint"
(`educational-presentation-nl`) zijn gelijkwaardig — pas ze samen toe.

## GLR-huisstijl-utilities

Pas deze klassen toe in de markdown-annotaties in plaats van losse CSS:

| Utility | Gebruik |
|---|---|
| `.highlight` | markeer een kernwoord of sleutelbegrip inline |
| `.glr-card` | kaart met kop (`<span class="k">`) en tekst, in een `.cards`-rij |
| `.terminal-window` | verpak een codeblok in een herkenbaar terminalvenster |
| `.defbox` | definitie- of kernblok met lime-accentrand |
| `.pill` | klein label/badge |
| `.kicker` | bovenkop in klein kapitaal |
| `.footer` | onderbalk met paginanummer (`.num`) |

Voeg slide-specifieke styling **niet** aan het gedeelde thema toe; zet die in de
presentatie zelf (bijv. een klein `<style>`-blok in `index.html`) of, als het
generiek is, in `shared/css/glr-theme.css`.

## Afbeeldingsformaat (GLR-thema)

Zet de klassen op de `<figure>`; een kale `<figure>` vult de volle breedte (oud gedrag).

| Klasse / variabele | Effect |
|---|---|
| `img-auto` | Natuurlijke grootte, nooit groter dan de ruimte (standaard voor nieuwe afbeeldingen) |
| `img-s` / `img-m` / `img-l` / `img-full` | 25% / 50% / 75% / 100% van de kolombreedte |
| `style="--img-w:40%"` | Eigen breedte (met `img-auto`) |
| `fig-fill` | Vult de resterende ruimte |
| `img-cover` | Bijsnijden tot het kader; focuspunt via `style="--img-pos:0% 0%"` |
| `img-r16x9` / `img-r4x3` / `img-r1x1` / `img-r3x4` | Verhouding van het kader (met `img-cover`) |
| `img-center` / `img-right` | Uitlijning (standaard links) |

Achtergrondafbeelding per slide: `<!-- .slide: data-background-image="assets/x.jpg" data-background-size="cover" -->`. Maak de foto niet donkerder met `data-background-opacity`; gebruik een scrim (zie "Editoriale layouts" hieronder), dan blijft de foto helder en de tekst leesbaar.
Een `data-placeholder` op de figure markeert een leeg beeldvak dat de Studio vult bij het invoegen van een afbeelding.

## Editoriale layouts & epistemische motion

Alles hieronder staat in `shared/css/glr-theme.css`; gebruik de klassen, schrijf geen eigen CSS. Beelden zet je in `assets/`. Zolang een bestand ontbreekt, toont de slide een blueprint-vlak met de bestandsnaam (`glr-plugins.js`); zodra het bestand er staat, verdwijnt dat vanzelf.

**Layouts (klasse op de slide: `<!-- .slide: class="…" -->`)**

| Klasse | Gebruik |
|---|---|
| `slide-hero-scrim scrim-left` | fullscreen foto met donkere gradient links; tekst links (hooks, stellingen). Plus `data-background-image` en `data-background-size="cover"` |
| `slide-hero-scrim scrim-bottom` | gradient onderaan; kop en vraag onderin (transfervragen) |
| `slide-hero-scrim scrim-card` (+ `at-right` / `at-bottom`) | onbedekte foto met zwart kaartje (`<div class="scrim-card__panel">`) met groene rand |
| `slide-split-bleed split-image-right` (+ `split-60` / `split-40`) | beeld tot de rand over de volle hoogte; `<div class="split-text">` + `<div class="split-media"><img …></div>` |
| `slide-split-bleed split-image-left` | hetzelfde, beeld links |
| `slide-invert` | donkere slide (kaarten, tabellen, pills, accenten); voor wendingen, haken en Concept Tests |

Schrijf de HTML in een split-slide en in een `scrim-card__panel` **zonder lege regels** tussen de tags, anders breekt de markdown-parser het blok af.

**Visueel ritme (verplicht)**

- **Maximaal 3 witte kaart- of tekstdia's achter elkaar.** De vierde is een foto-, split-bleed- of `slide-invert`-dia, of een diagram met beweging. De 60-30-10-regel geldt voor de balans per dia én voor het ritme van het hele deck (Sparkline).
- Standaardkeuze per functie:

| Functie | Layout |
|---|---|
| Gagné 1 (hook), Wat Is ↔ Wat Zou Kunnen Zijn-wendingen, casus uit de praktijk, Gagné 9 / New Bliss | `slide-hero-scrim` (`scrim-left` voor een stelling, `scrim-bottom` voor een vraag, `scrim-card` voor een onderschrift) |
| Assertion-Evidence-dia met een sterke bewering, één of twee callouts en beeld als bewijs | `slide-split-bleed` |
| Concept Test (Gagné 6), cruciale waarschuwing of misvatting, dramatische code- of architectuurreveal | `slide-invert` |
| Proces, structuur, afweging, misvatting of planning | svg-blueprint (zie hieronder) |
| Overige instructiedia's | witte kaart-/tekstdia |

**Beweging die inhoud afdwingt**

| Klasse | Gebruik |
|---|---|
| `<!-- .slide: data-auto-animate -->` + `data-id` | twee slides in elkaar laten overlopen; zet dezelfde `data-id` op de elementen die moeten blijven, **ook `data-id="footer"` op `.footer`**, anders knippert het paginanummer |
| `.step-map` + `.step` → `.context-strip` + `.step` | overzicht op slide A krimpt naar een contextbalk op slide B; de actieve stap `.is-active` |
| `.morph-card` (+ `.is-wrong`) → `.morph-focus` | misvatting → correctie of voor → na |
| `.spotlight-stage` + `fragment spotlight` | het actieve onderdeel krijgt een groene rand, de rest dimt naar 0.28 |
| `.spotlight-stage` + `.spot fragment` (`--x --y --w --h`) | overlay op een beeld: alles buiten het gebied wordt donker. Los type, niet combineren met `spotlight` |
| `fragment draw-path` | svg-pijl of -lijn tekent zich per klik; zet `pathLength="1"` op de vorm |
| `fragment strike-replace` met `.was` en `.now` | misvatting wordt doorgestreept, correctie verschijnt ernaast |
| `.evidence-stage` + `.callout-tag.fragment.callout-pop` (`--x --y`) | label direct op het bewijs (ruimtelijke nabijheid) |
| `<!-- .element: class="code-lg" -->` na een codeblok | groter lettertype; bij `[1-3\|5-9]` krijgen de actieve regels een groene balk en dimt de rest |

**Regels**
- Beweging is alleen voor signalering, opbouw en continuïteit (Mayer: signalering, segmentatie, ruimtelijke nabijheid). Decoratieve beweging is verboden (coherentieprincipe: ze voegt extraneous load toe): geen `data-transition` zoals `cube`, `zoom`, `concave`, `convex` of wipes, geen vlieg-in vanaf de rand, geen stuiteren of draaien, geen lussen die op een stilstaande dia blijven bewegen.
- Waar het leren erom vraagt, is epistemische beweging juist verplicht: `data-auto-animate` voor een toestandswissel of inzoomen van een overzicht, `spotlight` om de aandacht te sturen, `draw-path` voor oorzaak-gevolg, gestapelde code (`[1-3|5-8]`) en `strike-replace` / `callout-pop` voor misvatting en label.
- Auto-animate staat in de template op `cubic-bezier(0.22, 1, 0.36, 1)` en 0,55 s; verander dat niet per deck.
- Bij `prefers-reduced-motion` valt alles terug op direct wisselen. In de pdf (DeckTape, `?pdf` of afdrukken) tonen `draw-path`, `callout-pop`, `strike-replace` en de code hun eindstand, zonder dimmen. Elke slide staat in de pdf in eindstand: alle `.fragment`-elementen zijn zichtbaar, één pagina per slide (DeckTape draait met het `reveal`-subcommando, zonder `--fragments`).
- De scrim zit op de achtergrondlaag, niet op de slide zelf; zet dus geen eigen `background` op een `slide-hero-scrim`.

## Diagrammen: SVG-blueprints

Gaat de bewering van een dia over een proces, structuur, afweging, misvatting of
planning, gebruik dan een inline `<svg>` uit [`templates/svg-blueprints.md`](templates/svg-blueprints.md) en
val **niet** terug op een rij tekstkaarten. De blueprints gebruiken de
thema-tokens (`currentColor`, `var(--mark)`, `var(--font-display)`) en werken
daarom ook op een `.slide-invert`.

| Blueprint | Gebruik | Beweging |
|---|---|---|
| 1 · Proces / pipeline | volgorde van stappen | `draw-path` + `fragment` per stap |
| 2 · 2×2-afwegingsmatrix | Analyseren, Evalueren | `spotlight` per kwadrant, met `.spotlight-ring` |
| 3 · Gelaagde architectuur met zoom | overzicht → detail | `data-auto-animate` met `data-id` |
| 4 · Misvatting versus mentaal model | feedback na een Concept Test | `spotlight`, `strike-replace`, `callout-pop` |
| 5 · Tijdlijn / sprintstrook | planning, leerroute | `draw-path` + `fragment` |

Regels voor eigen svg's: `viewBox="0 0 1142 H"` met `H ≤ 360` en
`style="width:100%;max-height:370px;height:auto;display:block"`; neutrale vlakken
met `fill="currentColor" fill-opacity="0.06"` (nooit `--stock` of `--sheet`, die
keren niet om op een donkere dia); tekst in een `var(--mark)`-vlak krijgt
`style="fill:var(--key)"`; `pathLength="1"` op elke `draw-path`; een `<title>` en
`<desc>` voor de schermlezer. In een svg werkt de groene rand van `spotlight`
via `<rect class="spotlight-ring">` binnen de `<g class="fragment spotlight">`.

## Beelden genereren: VISUAL_PROMPTS.md

Beelden komen niet uit een betaalde API. Heeft een deck fullscreen foto's,
metaforen of maatwerk-illustraties nodig, dan doe je dit:

1. **Bedraad de bestanden** in `slides.md` met deterministische namen in `assets/`:
   `assets/NN-<rol>-<onderwerp>.png`, waarin `NN` het tweecijferige slidenummer is en
   `<rol>` een van `hook`, `split`, `context`, `invert`, `transfer`, `illustratie`
   (kebab-case, zonder spaties of accenten), bijvoorbeeld `assets/01-hook-checkout-wrijving.png`.
   Zolang een bestand ontbreekt, toont de slide een blueprint-vlak met de naam.
2. **Maak of werk bij** `VISUAL_PROMPTS.md` in de presentatiemap (start vanuit
   [`templates/VISUAL_PROMPTS.md`](templates/VISUAL_PROMPTS.md)). Behoud bij een update de
   entries die de gebruiker al op ☑ heeft gezet.
3. **Meld het aantal** aan de gebruiker: "N prompts klaar in `<pad>/VISUAL_PROMPTS.md`; plak ze in Gemini Chat en sla de beelden op onder de Save Target."

Elke entry bevat: slidenummer en bewering · Save Target (pad en verhouding) ·
compositie en safe scrim zone · de prompt in een codeblok (Engels) · optioneel een
gratis stockalternatief (2–3 zoekopdrachten en een TASL-herinnering).

| Layout | Verhouding | Safe zone in de compositie |
|---|---|---|
| `scrim-left` | 16:9 | onderwerp in het rechter derde; linker 45% donker, rustig, zonder detail |
| `scrim-bottom` | 16:9 | onderwerp in de bovenste 55%; onderste 40% donker en rustig |
| `scrim-card at-right` | 16:9 | rechter 45% rustig (het kaartje staat rechts) |
| `split-bleed` (50%) | 4:5 (snijdt bij tot 640×720) | onderwerp midden-rechts; geen scrim |
| `split-bleed split-60` | 4:5 of 1:1 (snijdt bij tot 768×720) | idem |

**Promptformule** (in deze volgorde): *preset-stijl* + *onderwerp en handeling* +
*compositie en safe zone* + *licht en lens of vormtaal* + *kleur* + *anti-cliché* +
*anti-tekst-slotzin*. Kies één preset per deck:

1. **Editorial / documentaire fotografie**: echt licht, lens en scherptediepte, natuurlijke texturen, hoog-contrast editorial grade; geen stock-clichés (geen gloeiende hersenen, handdrukken in pak, zwevende hologrammen).
2. **GLR Brutalist Conceptual Illustration**: Zwitsers-brutalistische geometrie in `#000000`, `#F0F2F4` en `#8FE507` als enige signaalkleur; kleurnamen altijd met hex, plus "no color-palette swatches or hex codes rendered in the image".
3. **Studio-object / UI-metafoor**: strakke foto van een fysiek prototype, voorwerp of apparaat; schermen blijven leeg of onleesbaar.

**Elke prompt eindigt woordelijk met**: `Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.` Alle Nederlandse labels en callouts horen als bewerkbare html/svg in de slide, nooit in het beeld. Alleen een authentiek fysiek bord of document mag tekst bevatten, en dan staat dat expliciet in de prompt.

De volledige specificatie, de drie presetprompts en een uitgewerkt voorbeeld staan in
[`educational-presentation-nl/references/afbeeldingen.md`](../educational-presentation-nl/references/afbeeldingen.md) §8.
Vermeld gegenereerde beelden op de bronnenslide: "Gegenereerd met Google Gemini, <datum>".

## Code-blokken

- Geef elk codeblok een taaldeclaratie (` ```javascript `, ` ```css `, …).
- Blokken van **meer dan 4 regels** krijgen regelaccentuering via Reveal.js
  line-highlighting: ` ```javascript [1-3|5|7-9] `. Zo loop je stap voor stap
  door de code zonder cognitieve overbelasting.
- Gebruik voor shell/voorbeeldoutput een `terminal-window`.

## Fragmenten & progressive disclosure

- Gebruik Reveal.js fragment-klassen voor stapsgewijze opbouw:
  `<!-- .element: class="fragment" -->`.
- Zet een volledige lijst of rij kaarten niet in één keer op het scherm als de
  student eerst moet nadenken; gebruik fragmenten per item.
- Uitzondering: keuzemomenten (bijv. een palet) mogen in één keer zichtbaar zijn.

## Wiskunde & tekenen (gedeelde plugins)

De decks laden naast de standaardplugins ook:

- **Math (KaTeX)** — schrijf formules als inline `$…$` of als los blok `$$…$$`.
  KaTeX wordt lokaal meegeleverd (`shared/vendor/katex`), dus formules renderen
  ook **offline**.
- **Chalkboard + custom controls** — tijdens de les kun je op de slides tekenen:
  `B` opent het (chalk)bord, `C` de notitie-canvas en `Del` wist het bord. De
  knoppen verschijnen linksonder.

Deze plugins staan al in de template (`templates/index.html`) en worden
aangeleverd via `shared/`; je hoeft per presentatie niets extra te installeren.

## Accessibility (WCAG 2.1 AA)

- Contrast ≥ 4.5:1; gebruik `.highlight` (lime op donker) en `--green-dk`
  (groen op licht) zoals bedoeld.
- Broodtekst ≥ 24px op 1080p. Dit is de PowerPoint-eenheid ≥ 24pt (≈ 32px) uit
  `educational-presentation-nl`, vertaald naar de reveal.js-canvas van 1080p.
- Beschrijvende `alt`-tekst voor inhoudelijke beelden; decoratieve beelden
  krijgen `alt=""` + `aria-hidden="true"`.
- Geen keyboard traps in embeds/custom componenten.

## Workflow

1. Plaats het brondocument in `input/` (lokaal; wordt niet gecommit).
2. Lees het bronmateriaal en bepaal de didactische boog (doelen → inhoud →
   opdracht → reflectie).
3. Kopieer de templates uit `templates/` naar de nieuwe presentatiemap.
4. Schrijf `slides.md` volgens de regels hierboven.
5. Werk de frontmatter bij (titel, cohort, leerjaar, module, periode, tags). Een schooljaar heeft 4 modules en 2 periodes: module 1–2 = periode 1, module 3–4 = periode 2. De map `module-<m>` en de `periode` volgen uit `module`.
6. Kies per dia een layout volgens het visuele ritme en een svg-blueprint voor elk proces, elke structuur of afweging. Bedraad de beelden in `assets/`, maak `VISUAL_PROMPTS.md` en meld het aantal prompts aan de gebruiker.
7. Controleer met de checklist hieronder en bekijk de presentatie lokaal
   (`npm run serve`, of open `index.html` in de browser).
8. Genereer indien nodig een PDF: `npm run export:pdf`.

## Checklist vóór oplevering

- [ ] YAML-frontmatter compleet en correct.
- [ ] Slide 2 bevat meetbare leerdoelen ("Aan het einde van deze les kun je…").
- [ ] Elke 5 inhoudelijke slides een actieve verwerkingsopdracht of check-in.
- [ ] Afsluitende slide met samenvatting + vervolgstappen.
- [ ] Codeblokken > 4 regels hebben een taaldeclaratie én line-highlighting.
- [ ] Formules (indien gebruikt) in `$…$`/`$$…$$` genoteerd (KaTeX, offline).
- [ ] Gebruik van GLR-utilities in plaats van ad-hoc HTML/CSS.
- [ ] Contrast en tekstgrootte voldoen aan WCAG 2.1 AA.
- [ ] Alle inhoudelijke beelden hebben beschrijvende `alt`-tekst.
- [ ] Sprekersnotities (`<aside class="notes">`) toegevoegd waar zinvol.
- [ ] Geen docent-opmerkingen (pijl-omlaag, video-fallback, CC-tip) op de slides; alleen in `Note:`.
- [ ] Visueel ritme: nergens meer dan 3 witte kaart- of tekstdia's achter elkaar.
- [ ] Hook, wendingen, casus en transfer als `slide-hero-scrim`; Concept Tests en waarschuwingen als `slide-invert`.
- [ ] Proces, structuur, afweging, misvatting of planning als svg-blueprint, niet als rij tekstkaarten.
- [ ] Geen decoratieve overgangen of beweging (`cube`, `zoom`, `concave`, `convex`, wipes, vlieg-in, stuiteren, lussen).
- [ ] Elk ontbrekend `assets/`-bestand heeft een entry in `VISUAL_PROMPTS.md`; elke prompt eindigt op de anti-tekstzin; het aantal prompts is aan de gebruiker gemeld.
