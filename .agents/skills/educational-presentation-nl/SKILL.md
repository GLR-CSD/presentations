---
name: educational-presentation-nl
description: >
  Maak van de agent een expert in evidence-based educatief presentatieontwerp.
  Gebruik bij het ontwerpen van presentaties voor onderwijs, training of
  leercontexten waarin retentie en begrip belangrijk zijn. Past Cognitive Load
  Theory, Mayers 12 principes voor multimediaal leren, het
  Assertion-Evidence-framework, ABT-narratief en Duarte's Sparkline, Peer
  Instruction, Gagné's 9 instructiegebeurtenissen, Bloom's herziene
  taxonomie, C.R.A.P.-ontwerpprincipes en WCAG 2.1
  AA-toegankelijkheidsnormen toe. Presentaties krijgen standaard de GLR Media
  Creative-huisstijl (Archivo/Atkinson Hyperlegible, GLR-groen accent), een
  visueel ritme met fullscreen foto's, split-bleed en donkere dia's,
  inhoudsversterkende beweging (geen decoratieve overgangen) en een handmatig
  Gemini-beeldpromptproces (VISUAL_PROMPTS.md).
  Activeer bij verzoeken om (1) educatieve of
  trainingspresentaties te maken, (2) slides voor les of workshops te
  ontwerpen, (3) bestaande educatieve presentaties te verbeteren, (4) inhoud om
  te zetten naar visuele presentaties, (5) toegankelijke en inclusieve
  presentaties te waarborgen, of (6) leerwetenschap toe te passen op
  presentatieontwerp.
license: MIT
metadata:
  author: Loos
  version: 1.4.0
  language: nl
  based_on: "guia-matthieu/clawfu-skills — educational-presentation"
---

# Educatief presentatieontwerp

Maak van elke presentatie een cognitief geoptimaliseerd leermiddel, gebaseerd op bewijs uit de leerwetenschap.

## Kernfilosofie: Minimaliseer cognitieve belasting

**Eerste richtlijn**: Elke ontwerpbeslissing moet het leren dienen door:
1. Extraneous load te verlagen (afleidingen elimineren)
2. Intrinsic load te beheren (complexe inhoud opdelen in chunks)
3. Germane load te optimaliseren (mentale capaciteit maximaal inzetten voor écht leren)

**Kritieke regel**: Als een ontwerpelement het leren niet direct ondersteunt, verwijder het dan.

---

## Essentiële principes (Niet-onderhandelbaar)

### Mayers 3 meest kritieke principes

#### 1. Coherentieprincipe ⭐ BELANGRIJKSTE
**Regel**: Sluit al het overbodige materiaal uit — geen decoratieve clipart, drukke achtergronden of irrelevante details.
**Toepassing**: Elk slide-element moet een duidelijk instructiedoel hebben.

#### 2. Redundantieprincipe ⭐ KRITIEK
**Regel**: Zet GEEN tekst-alinea's op slides die hardop worden voorgelezen.
**Waarom**: Veroorzaakt een "cognitieve kanaaloorlog" — het publiek kan niet tegelijk lezen én luisteren.
**Oplossing**:
- Visuals + vertelling = GOED ✅
- Visuals + tekstmuur + vertelling = COGNITIEVE OVERBELASTING ❌
- Verplaats alle alineatekst naar de sprekersnotities
- Slides bevatten alleen: kernwoorden, grafieken of diagrammen

#### 3. Segmentatieprincipe ⭐ ESSENTIEEL
**Regel**: Breek inhoud op in door de gebruiker bestuurde chunks via progressive disclosure of meerdere slides.
**Toepassing**: Overweldig nooit met één volle slide — verdeel in plaats daarvan over 3–5 slides.

**Voor alle 12 principes van Mayer met gedetailleerde toepassingen**, lees [`references/quick-reference.md`](references/quick-reference.md).

---

## Macrostructuur: Gagné's 9 gebeurtenissen

Elke educatieve presentatie MOET deze structuur volgen:

### Gebeurtenis 1: Aandacht trekken
- Prikkelende vraag, verrassende statistiek of boeiende casestudy
- Stimuleert nieuwsgierigheid en focus

### Gebeurtenis 2: Leerdoelen communiceren
- "Aan het einde van deze sessie kun je…"
- Gebruik meetbare actiewerkwoorden (Analyseren, Vergelijken, Toepassen, Evalueren, Creëren)

### Gebeurtenis 3: Voorkennis activeren
- Pollvraag: "Wat weet je al over X?"
- Activeert bestaande kennis als fundament

### Gebeurtenis 4: Inhoud presenteren
- Hoofdinhoud-slides met visuals + vertelling (geen tekstmuren)
- Breek op in behapbare chunks van 3–5 minuten
- Pas progressive disclosure toe

### Gebeurtenis 5: Leerbegeleiding bieden
- Uitgewerkte voorbeelden, non-voorbeelden, analogieën, casestudy's
- Grafische organisatoren en ezelsbruggetjes

### Gebeurtenis 6: Prestatie uitlokken
- "Probeer dit probleem" of "Bespreek met je buur"
- Interactieve quiz of toepassingsoefening (niet beoordeeld)

### Gebeurtenis 7: Feedback geven
- Correct antwoord met uitleg
- Model van het ideale antwoord en veelgemaakte fouten om te vermijden

### Gebeurtenis 8: Prestatie beoordelen
- Formele quiz, projectopdracht of eindpresentatie
- Meet of het leerdoel is behaald

### Gebeurtenis 9: Retentie en transfer bevorderen
- Eind-samenvatting en transfervraag: "Hoe ga je dit gebruiken in je werk?"
- Praktijkprobleem om op te lossen

**Voor gedetailleerde templates per gebeurtenis**, lees [`references/slide-templates.md`](references/slide-templates.md).

---

## Macroverhaal: ABT & Sparkline

Gagné bepaalt *welke* leerfasen een presentatie doorloopt; ABT en Sparkline bepalen *hoe* je die fasen tot één verhaal rijgt.

### ABT (Randy Olson): En-Maar-Daarom

Eén kernzin met drie delen:
- **EN** (context): de bestaande situatie en gedeelde basiskennis
- **MAAR** (spanning): het probleem, de anomalie of de kennislacune
- **DAAROM** (oplossing): jouw bevinding, aanpak of takeaway

Vb: "Teams gebruiken al jaren bullet-slides [EN], maar het publiek onthoudt er te weinig van [MAAR], daarom werkt deze training met bewering + visueel bewijs [DAAROM]."

**Twee anti-patronen vermijden**:
1. **En-en-en (AAA)**: eindeloze opsomming zonder probleem → pure ruis en desinteresse
2. **Ondanks-echter-behalve**: te veel caveats en zijpaden → verwarring

### Sparkline (Nancy Duarte): Wat Is ↔ Wat Zou Kunnen Zijn

- **Wat Is**: de huidige realiteit, het probleem, de status quo
- **Wat Zou Kunnen Zijn**: de mogelijke toekomst, de oplossing, het verhoogde model
- Slinger systematisch heen en weer: spanning → oplossing → nieuwe spanning → oplossing
- Eindig met de **New Bliss**: de ultieme waarde, impact en transformatie als het idee wordt omarmd

### Integratie met Gagné

- **ABT** = de rode draad over de hele presentatie (de MAAR is je openingshaak, de DAAROM is je kernboodschap)
- **Sparkline** = de ritmiek binnen elke module (contrasteer probleem en oplossing per blok)
- **Gagné** = de pedagogische volgorde (aandacht → doelen → … → transfer)

---

## Micro-ontwerp: Assertion-Evidence (AE)

Het Assertion-Evidence-framework (Michael Alley, Penn State) vervangt bullets door één **declaratieve bewering** in de titel, ondersteund door **visueel bewijs**. Dit is de standaard voor alle inhoudsslides.

### De 3 regels

1. **Regel 1 — Declaratieve titelbewering**: de titel is een volledige zin die de kernboodschap van de slide uitspreekt (max. 12–15 woorden, 1–2 regels).
   - ❌ "Onderzoeksresultaten" → ✅ "Studenten onthouden 40% meer met gesproken uitleg"
2. **Regel 2 — Visueel bewijs in de body**: vervang bullets volledig door direct visueel bewijs (diagrammen, grafieken, foto's, modellen). Bodytekst mag alleen als korte callout direct bij het visuele element.
3. **Regel 3 — Extempore vertelling**: het visuele bewijs is het anker voor vrij vertelde uitleg. Zonder tekstblokken is verbatim voorlezen onmogelijk.

### Uitzondering (blend-regel)

- **Inhoudsslides** → altijd AE: declaratieve titel + visueel bewijs
- **Overgangs-, sectie- en agendaslides** → topic-titels toegestaan (bijv. "Deel 2: Analyse")

### Notes-off transitie

- Gebruik Presenter View-notities als gesproken prompts, niet als script
- Gebruik de callouts op de slide als retrieval cues
- Oefen de vertelling 2–3 keer hardop voordat je presenteert

### Empirisch bewijs

- Begrip: ~59% (AE) vs. ~42% (topic-bullets) in experimentele studies (p < 0,01)
- Tot 10× minder misconcepties bij technische onderwerpen

---

## Micro-ontwerp: C.R.A.P.-principes

### 1. Contrast
Creëer visuele hiërarchie met sterke verschillen:
- Grote titel (36–44pt) vs. kleinere broodtekst (24–32pt)
- Felle accentkleur op een neutrale achtergrond
- Vet vs. regulier gewicht

### 2. Repetitie (herhaling)
Hergebruik dezelfde lettertypen, kleuren en lay-outs:
- Consistente titelplaatsing
- Hetzelfde kleurenpalet op elke slide
- Maximaal 2 lettertypen voor de hele presentatie

### 3. Uitlijning (alignment)
Niets staat willekeurig:
- Gebruik een onzichtbaar raster (zet hulplijnen aan)
- Lijn broodtekst links uit (centreer nooit alinea's)
- Verbind elk element met een ander element

### 4. Nabijheid (proximity)
Groepeer verwante items dicht bij elkaar:
- Plaats labels direct naast de grafiek
- Gebruik witruimte om niet-verwante groepen te scheiden

**Voor gedetailleerde C.R.A.P.-toepassingen**, lees [`references/quick-reference.md`](references/quick-reference.md).

---

## Typografie & kleur

### Standaardstijl: GLR Media Creative
Alle presentaties gebruiken standaard het GLR-ontwerpsysteem. Volledige
kleur-, typografie- en spatiëringstokens en de geverifieerde contrasttabellen
staan in [`references/design-system.md`](references/design-system.md).

### Typografieregels
- **Titels & koppen**: Archivo (800), negatieve tracking
- **Broodtekst & labels**: Atkinson Hyperlegible Next (400–700); labels en code in Atkinson Hyperlegible Mono — max. 2 lettertypefamilies
- **Grootte**: Hoofdtitel 36–44pt (hero 48–64pt), broodtekst minimaal 24pt
- **Uitlijning**: Lijn alle broodtekst links uit, nooit centreren
- **Nadruk**: Gebruik vet of kleurcontrast, nooit onderstreept
- **ALL CAPS**: alleen voor korte labels/badges (≥ 24pt, ruime tracking),
  nooit voor titels of broodtekst
- **Fallback**: als Archivo/Atkinson niet beschikbaar zijn (bijv. in
  PowerPoint), gebruik dan Arial voor de héle presentatie (repetitie)

### Kleurstrategie: GLR-palet met de 60-30-10-regel

De regel werkt op **twee niveaus**: de balans per dia én het ritme van het hele
deck (Duarte's Sparkline). Wie 60% wit per dia afdwingt, krijgt een eentonig
deck van witte kaarten.

**Per dia (balans)**
- 60% canvas: wit `#FFFFFF` of `#F0F2F4`; op een foto- of donkere dia is het beeld of het zwart het canvas
- 30% structuur: zwart `#000000` (titels, randen, donkere kaarten)
- 10% accent: GLR-groen `#8FE507` als vlak, markering of kader, met zwarte tekst erop. Er is geen tweede accentkleur

**Over het deck (ritme)**
- Wissel wit canvas ↔ beeld ↔ zwart, zodat Wat Is en Wat Zou Kunnen Zijn ook visueel verschillen
- **Anti-eentonigheidsregel: nooit meer dan 3 witte kaart- of tekstdia's achter elkaar**
- Zie [Visueel ritme: layout per functie](#visueel-ritme-layout-per-functie)

**Toegankelijkheid (WCAG 2.1 AA)** — geverifieerde combinaties:
- Zwart op GLR-groen (`#000000` op `#8FE507`): **13,4:1**
- GLR-groen op zwart (`#8FE507` op `#000000`): **13,4:1**
- Zwart op wit **21:1** · `#666666` op wit **5,7:1** · wit op zwart **21:1**
- Groen als tekst op wit of `#F0F2F4` is verboden (**1,6:1 / 1,4:1**), ook voor grote tekst; groen is altijd een vlak, lijn of kader
- Nooit witte tekst op groen (1,6:1); nooit kleur als enige betekenisdrager
- Gebruik nooit rood/groen- of blauw/geel-combinaties
- Volledige tabel met alle geverifieerde en verboden combinaties:
  [`references/design-system.md`](references/design-system.md)

**Tools**: WebAIM Contrast Checker, Adobe Color, Coolors

---

## Visueel ritme: layout per functie

Een deck van alleen witte kaarten is vlak en vermoeit. Kies de layout bij de
**functie** van de dia; het thema (`shared/css/glr-theme.css`) levert ze kant-en-klaar.

| Functie in het verhaal | Layout | Waarom |
|---|---|---|
| Gagné 1 (hook), Wat Is ↔ Wat Zou Kunnen Zijn-wendingen, casussen uit de praktijk, Gagné 9 en New Bliss | **`slide-hero-scrim`**: fullscreen foto met scrim (`scrim-left` voor een stelling, `scrim-bottom` voor een vraag, `scrim-card` voor een onderschrift) | emotie en context; de foto draagt het verhaal |
| Assertion-Evidence-dia met een sterke bewering, 1–2 callouts en visueel bewijs | **`slide-split-bleed`**: 50/50 of 60/40, beeld tot de rand over de volle hoogte | bewering en bewijs naast elkaar (ruimtelijke nabijheid) |
| Concept Test (Gagné 6), cruciale waarschuwing of misvatting, dramatische code- of architectuurreveal | **`slide-invert`**: donkere dia | de harde ritmebreker; het publiek voelt dat er iets verandert |
| Proces, structuur, afweging, misvatting of planning | **svg-blueprint** (zie [`references/slide-templates.md`](references/slide-templates.md)) | diagram als bewijs, nooit een rij kaarten |
| De overige instructie- en oefendia's | wit canvas | rust en leesbaarheid |

**Regels**
- Nooit meer dan **3 witte kaart- of tekstdia's achter elkaar**.
- Kies per dia één layout; mix geen foto en donker op één dia.
- Tekst op een foto staat op de scrim (≥ 4,5:1); maak een foto niet donkerder met een algehele dekking.
- Beelden die nog niet bestaan: zie [Zelf beelden genereren](#zelf-beelden-genereren-visual_promptsmd).

---

## Visuele elementen & multimedia

### Kernregel: elk beeld dient het leren
Beelden zijn geen decoratie. Ze verlagen cognitieve belasting door het verbale kanaal te ontlasten (Dual Coding Theory). Als een beeld het leerdoel niet ondersteunt, verwijder het (Coherentieprincipe).

### Keuzegids: welk beeldtype?

| Je wilt… | Gebruik | Vermijd |
|----------|---------|---------|
| Concrete situatie/context tonen | Foto (stock of eigen) | Generieke clipart |
| Abstract concept duiden | Icoon, metafoor-foto of diagram | Nietszeggende foto |
| Proces/stappenreeks tonen | Diagram of iconenreeks | Één volgepropte afbeelding |
| Data communiceren | Grafiek (zie keuzegids onderaan) | 3D-effecten, decoratie |

### Afbeeldingen & foto's
- ✅ Hoogwaardige, relevante foto's (stock of eigen)
- ✅ Eén groot beeld per slide (geen collage van kleine plaatjes)
- ✅ Consistente stijl: zelfde fotograaf/collectie en kleurgradatie
- ❌ Geen decoratieve clipart of "seductive details"
- ❌ Geen clichés (handdruk, gloeilamp, generieke kantoorfoto's)
- ❌ Geen "talking head"-foto van de spreker als instructie-element (Mayer: image-principe levert geen leerwinst op en leidt af)

### Iconen
- ✅ Professionele iconen (Noun Project, Flaticon, Iconoir)
- ✅ Iconen kunnen bullets vervangen
- ✅ Consistente stijl (zelfde iconenpakket)

### Plaatsing & lay-out
- Full-bleed met scrim (`slide-hero-scrim`) voor hook-, casus- en transferdia's; split-bleed voor Assertion-Evidence; ingekaderd alleen voor kleine instructiebeelden
- Laat de blikrichting van personen naar de tekst wijzen
- Crop op het onderwerp; behoud altijd de beeldverhouding (nooit uitrekken)
- Tekst op een foto alleen met een contrastrijke overlay (≥ 4,5:1)
- Voeg altijd alt-tekst toe (zie Toegankelijkheid)

### Grafieken & diagrammen
- Vereenvoudig tot één duidelijke boodschap per grafiek
- Gebruik progressive disclosure voor complexe diagrammen
- Label direct op de elementen (geen aparte legenda)
- Proces, structuur, afweging, misvatting of planning: gebruik een inline svg-blueprint (pipeline, 2×2-matrix, gelaagde architectuur, misvatting versus model, tijdlijn) uit `reveal-slide-builder/templates/svg-blueprints.md`, geen rij tekstkaarten

### Gratis legale bronnen
- **Foto's**: Unsplash, Pexels, Pixabay, Wikimedia Commons, Openverse
- **Iconen**: Noun Project, Flaticon, Iconoir
- **Specifiek (gezondheid & wetenschap)**: NIH Image Gallery, CDC Public Health Image Library (PHIL)

⚠️ **Licentie & bronvermelding**: gebruik het **TASL**-framework (Title, Author, Source, License). CC0/publiek domein mag vrij; CC BY vereist naamsvermelding. Vermijd NC- en ND-licenties voor lesmateriaal.

**Voor het volledige beeld-playbook** (selectiecriteria, plaatsing, licenties, werkproces), lees [`references/afbeeldingen.md`](references/afbeeldingen.md).

### Zelf beelden genereren (`VISUAL_PROMPTS.md`)

Er worden geen betaalde beeld-API's aangeroepen. Heeft een deck fullscreen foto's, metaforen of maatwerk-illustraties nodig, dan:
1. bedraad je `slides.md` met vaste namen in `assets/` (`assets/NN-<rol>-<onderwerp>.png`, bijv. `assets/01-hook-checkout-wrijving.png`; zolang het bestand ontbreekt toont de slide een blueprint-vlak);
2. maak of werk je `VISUAL_PROMPTS.md` bij in de presentatiemap: per beeld de slide en bewering, de Save Target met verhouding, de compositie met safe scrim zone en een kopieer-en-plak-prompt voor Gemini Chat (Engels, drie presets: editorial fotografie, GLR Brutalist Conceptual Illustration, studio-object);
3. meld de gebruiker hoeveel prompts klaar staan om in zijn Gemini Chat (vaste prijs) te plakken.

**Harde regel**: elke prompt eindigt op *"Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image."* Alle Nederlandse labels en callouts staan als scherpe, bewerkbare html of svg in de slide. Specificatie en voorbeelden: [`references/afbeeldingen.md`](references/afbeeldingen.md) §8.

---

## Beweging: epistemisch, nooit decoratief

Beweging is geen versiering maar een didactisch middel. Het onderscheid volgt
Mayers multimediaprincipes: beweging die het begrip **bewijst** scoort, beweging
die alleen **versiert** kost punten.

### Verboden: decoratieve "PowerPoint-animaties" (Coherentieprincipe)

Ze voegen extraneous load toe en ogen gedateerd:
- Slide-overgangen zoals `cube`, `zoom`, `concave`, `convex` en wipes
- Stuiterende of draaiende onderdelen en vlieg-in vanaf de rand van de slide
- Beweging die blijft lopen op een stilstaande dia (lussen, pulserende iconen)
- Meerdere effecten op hetzelfde object en alles wat automatisch (niet op klik) start

### Verplicht waar passend: epistemische beweging

| Beweging | Principe | Gebruik |
|---|---|---|
| **`data-auto-animate`** met gelijke `data-id`'s | Ruimtelijke contiguïteit (Magic Move) | een toestand laten overgaan in de volgende; inzoomen van een 5-staps overzicht op één stap (de rest dockt in `.context-strip`); een misvatting of kapotte UI laten overgaan in het juiste model |
| **`.fragment.spotlight`** | Signalisering | dim de omringende complexiteit van een diagram of wireframe en markeer in GLR-groen het deel dat je nu uitlegt |
| **`.fragment.draw-path`** | Segmentatie, causale opbouw | pijlen en oorzaak-gevolgrelaties in een inline `<svg>` verschijnen klik voor klik in plaats van een volledig stroomschema ineens |
| **Stapsgewijze code** (`data-line-numbers="1-3\|5-8"`) | Segmentatie | loop een codeblok regelgroep voor regelgroep door in plaats van een muur van code |
| **`.fragment.strike-replace`** en **`.fragment.callout-pop`** | Signalisering, ruimtelijke contiguïteit | een misvatting zichtbaar doorstrepen en vervangen; een kort label direct naast het bewijs |

### Beslisboom: welke beweging?

```
Wat moet het publiek zien?
├─ Van overzicht naar detail, of van toestand A naar B → data-auto-animate
├─ Welk deel van dit beeld bedoel ik? → fragment spotlight
├─ Wat leidt waartoe? → fragment draw-path in een svg
├─ Wat gebeurt er regel voor regel? → [1-3|5-8] op het codeblok
├─ Wat klopt er niet, en wat dan wel? → strike-replace (+ callout-pop)
├─ Een lijst of rij onthullen → gewone fragment, op klik
└─ "Het ziet er leuk uit" → geen beweging (Coherentie)
```

### Implementatie
- **Reveal.js** (standaard): de klassen hierboven staan in `shared/css/glr-theme.css`; zie `reveal-slide-builder`. Bij `prefers-reduced-motion` valt alles terug op direct wisselen, en in de pdf tonen de bouwstenen hun eindstand.
- **PowerPoint**: overgang "Morph" ≈ `data-auto-animate`; "Verschijnen" of "Vervagen" alleen als opbouwstap, op "Bij klik". **Google Slides**: "In vervagen" op klik; voor een morph gebruik je twee dia's met dezelfde objecten op een andere plek.
- Bouw diagrammen altijd stukje voor stukje op; test de flow en timing.

---

## Interactieve pedagogiek: Bloom & Peer Instruction

### Bloom's herziene taxonomie (Anderson & Krathwohl, 2001)

Kies per leerdoel zowel het cognitieve niveau als de kennisdimensie:

**Kennisdimensies**: feitelijk (termen en losse feiten), conceptueel (relaties en modellen), procedureel (vaardigheden en methoden), metacognitief (eigen leerstrategie).

| Niveau | Werkwoorden | Slidestrategie | Interactie |
|--------|-------------|----------------|------------|
| Onthouden | benoemen, opsommen, definiëren, labelen | labels en callouts op eenvoudige diagrammen | snelle herkenningstoets |
| Begrijpen | uitleggen, samenvatten, classificeren | AE-visuals, schematische workflows | pair-share-samenvatting |
| Toepassen | toepassen, berekenen, uitvoeren | procedurele workflows, realistische casussen | oefenen met een nieuwe casus |
| Analyseren | vergelijken, ontleden, categoriseren | vergelijkende grafieken, analysematrices | data-analyse, oorzaakanalyse |
| Evalueren | beoordelen, beargumenteren, bekritiseren | trade-off-tabellen, evidencetabellen | debat of stemming over oplossingen |
| Creëren | ontwerpen, construeren, voorstellen | open kaders, systeemkaarten | collaboratief ontwerpen |

**Afstemmingsregel**: het werkwoord van het leerdoel, de slidedesign-strategie en de interactievorm liggen op hetzelfde cognitieve niveau.

### Peer Instruction (Eric Mazur)

Interleaveer elke 10–15 minuten een actief checkpoint:

1. **Korte uitleg** (10–15 min) met AE-slides
2. **Concepttoets**: meerkeuzevraag op Analyze- of Evaluate-niveau
3. **Stil nadenken + individueel stemmen** (zonder overleg)
4. **Overleggen in tweetallen** met verschillende antwoorden (2–3 min): leg je redenering uit
5. **Herstemmen + gerichte uitleg** met een visual die de misconceptie wegneemt

Peer Instruction-checkpoints zijn de concrete invulling van Gagné gebeurtenis 6 (prestatie uitlokken).

---

## Toegankelijkheid (WCAG 2.1 AA)

### Verplichte vereisten
1. **Alt-tekst** op alle afbeeldingen en grafieken
2. **Contrast** voldoet aan 4,5:1 (verifieer met tools)
3. **Ingebouwde lay-outs** (gebruik geen willekeurig zwevende tekstvakken)
4. **Leesvolgorde** gecontroleerd en gecorrigeerd
5. **Kleonafhankelijkheid** (vertrouw niet alleen op kleur voor betekenis)

### Tools
**PowerPoint**: Bestand > Info > Controleren op problemen > Toegankelijkheid controleren
**Google Slides**: Grackle Slides add-on

**Voor de volledige toegankelijkheidschecklist**, lees [`references/validation.md`](references/validation.md).

---

## Veelgemaakte fouten om te vermijden

### ❌ De dodelijke bullet-slide
**Probleem**: 8+ bullets met volledige zinnen, allemaal tegelijk getoond
**Oplossing**: Verdeel over 3–4 slides, één duidelijke boodschap per slide, gebruik progressive disclosure

### ❌ De tekstmuur
**Probleem**: Tekstalinea's op de slide terwijl de presentator hardop voorleest
**Oplossing**: Verplaats ALLE alineatekst naar sprekersnotities, laat alleen kernwoorden/grafieken staan

### ❌ De clipart-catastrofe
**Probleem**: Generieke clipart die het concept niet illustreert
**Oplossing**: Gebruik hoogwaardige, relevante foto's of professionele iconen

### ❌ Het overweldigende diagram
**Probleem**: Complex stroomschema dat in één keer volledig wordt getoond
**Oplossing**: Bouw stukje voor stukje op met progressive disclosure

### ❌ Alles gecentreerd
**Probleem**: Alle tekst gecentreerd op de slide
**Oplossing**: Lijn alle broodtekst links uit, gebruik een onzichtbaar raster

### ❌ De nietszeggende titel
**Probleem**: Generieke titels ("Resultaten", "Analyse") laten het publiek zelf de kernboodschap zoeken
**Oplossing**: Formuleer een declaratieve titelbewering die de takeaway uitspreekt (max. 12–15 woorden)

**Voor gedetailleerde voor/na-transformaties**, lees [`references/before-after.md`](references/before-after.md).

---

## Workflow: een presentatie maken

### Stap 1: Plan de structuur (5–10 minuten)
1. Formuleer de ABT-kernzin (EN → MAAR → DAAROM) als rode draad
2. Definieer leerdoelen (meetbare actiewerkwoorden volgens Bloom)
3. Maak een opzet met Gagné's 9 gebeurtenissen
4. Identificeer kernbegrippen die voorafgaande uitleg nodig hebben
5. Plan oefenmomenten, Peer Instruction-checkpoints (elke 10–15 min) en feedback

### Stap 2: Maak inhoudsslides (30–60 minuten)
1. Schrijf per slide een declaratieve titelbewering (max. 12–15 woorden; zie Assertion-Evidence)
2. Voeg direct visueel bewijs toe dat de titelbewering ondersteunt (geen decoratie)
3. Voeg alleen korte callouts toe bij het visuele element (geen bullets)
4. Schrijf gedetailleerde sprekersnotities als gesproken prompts (geen script)
5. Pas C.R.A.P.-principes consequent toe

### Stap 3: Kies layout en beweging (10–20 minuten)
1. Wijs per slide een layout toe volgens [Visueel ritme](#visueel-ritme-layout-per-functie) en controleer het ritme (max. 3 witte dia's achter elkaar)
2. Kies per proces, structuur of afweging een svg-blueprint
3. Voeg epistemische beweging toe waar het leren erom vraagt (beslisboom hierboven), altijd op klik
4. Test de flow en timing

### Stap 4: Beelden (5–10 minuten)
1. Bedraad de bestandsnamen in `assets/` en schrijf `VISUAL_PROMPTS.md` voor elk beeld dat nog niet bestaat
2. Meld de gebruiker hoeveel prompts klaarstaan

### Stap 5: Valideer vóór presentatie (10–15 minuten)
1. Voer de toegankelijkheidscontrole uit
2. Controleer contrastverhoudingen
3. Controleer de leesvolgorde
4. Bevestig dat alle afbeeldingen alt-tekst hebben
5. Test op het echte presentatiescherm

**Voor de uitgebreide validatiechecklist (214 punten)**, lees [`references/validation.md`](references/validation.md).

---

## Beslisbomen

### "Moet ik deze tekst op de slide zetten?"

```
Ga ik deze tekst hardop voorlezen?
├─ JA → Verplaats naar sprekersnotities ✅
│      (Gebruik alleen visueel + kernwoord op de slide)
└─ NEE → Overweeg om het op de slide te houden
       ├─ Is het een kernwoord/label? → Houden ✅
       ├─ Is het een technische term waarnaar verwezen moet worden? → Houden ✅
       └─ Is het een volledige zin/alinea? → Verplaats naar notities ✅
```

### "Welke grafiek moet ik gebruiken?"

```
Wat is het verhaal van je data?
├─ Categorieën vergelijken → Staaf-/kolomdiagram
├─ Trend in de tijd tonen → Lijngrafiek
├─ Deel-tot-geheel-relatie → Taart-/ringdiagram (max. 5 segmenten)
└─ Correlatie tussen variabelen → Spreidingsdiagram
```

### "Is mijn titel goed?"

```
Is de titel een volledige bewering met de takeaway?
├─ JA → AE-titel ✅ (max. 12–15 woorden, 1–2 regels)
└─ NEE → Is het een overgangs-, sectie- of agendaslide?
   ├─ JA → Topic-titel toegestaan ✅
   └─ NEE → Herschrijf als declaratieve bewering ✅
```

---

## Snelle validatiechecklist

Controleer vóór presentatie:

### Structuur ✓
- [ ] Volgt Gagné's 9 gebeurtenissen
- [ ] ABT-kernzin bepaalt de rode draad (EN → MAAR → DAAROM)
- [ ] Duidelijke leerdoelen vermeld
- [ ] Bevat oefenmoment en feedback
- [ ] Peer Instruction-checkpoints ingepland (elke 10–15 min)

### Cognitieve belasting ✓
- [ ] Geen slide heeft meer dan één hoofdidee
- [ ] Inhoudsslides volgen Assertion-Evidence (titel = bewering, body = visueel bewijs)
- [ ] Complexe inhoud is passend opgedeeld in chunks
- [ ] Alle decoratieve elementen verwijderd (Coherentie)
- [ ] Geen tekstmuren + vertelling (Redundantie)

### Ontwerp ✓
- [ ] Sterk contrast creëert duidelijke hiërarchie
- [ ] Consistente herhaling door de hele presentatie
- [ ] Alle elementen uitgelijnd op een raster
- [ ] Ruime witruimte op elke slide

### Ritme ✓
- [ ] Nooit meer dan 3 witte kaart- of tekstdia's achter elkaar
- [ ] Hook, wendingen, casus en transfer als fullscreen foto met scrim
- [ ] Assertion-Evidence met sterke bewering als split-bleed
- [ ] Concept Tests en waarschuwingen als donkere dia

### Typografie ✓
- [ ] Archivo (titels) + Atkinson Hyperlegible (tekst/labels) gebruikt
- [ ] Maximaal 2 lettertypefamilies
- [ ] Alle tekst minimaal 24pt
- [ ] Broodtekst links uitgelijnd

### Kleur ✓
- [ ] 60-30-10-regel op twee niveaus: per dia in balans én als deckritme (zwart, wit en foto wisselen)
- [ ] Alle tekst voldoet aan contrastverhouding 4,5:1 (geverifieerde combinaties)
- [ ] Geen rood/groen- of blauw/geel-combinaties

### Multimedia ✓
- [ ] Elke slide heeft woorden ÉN afbeeldingen
- [ ] Alleen hoogwaardige, relevante afbeeldingen
- [ ] Beeldstijl consistent over alle slides
- [ ] Licentie gecheckt en bronvermelding (TASL) toegevoegd
- [ ] Labels naast de grafiek geplaatst
- [ ] Gegenereerde beelden: entry in `VISUAL_PROMPTS.md`, prompt eindigt op de anti-tekstzin, aantal gemeld

### Interactie ✓
- [ ] Progressive disclosure toegepast waar relevant, op klik
- [ ] Epistemische beweging (auto-animate, spotlight, draw-path, stapsgewijze code) waar de inhoud erom vraagt
- [ ] Geen decoratieve overgangen of animaties (`cube`, `zoom`, `concave`, `convex`, wipes, vlieg-in, stuiteren)

### Toegankelijkheid ✓
- [ ] Alt-tekst op alle afbeeldingen/grafieken
- [ ] Ingebouwde lay-outs gebruikt
- [ ] Contrastverhoudingen geverifieerd

---

## Kernmantra's

1. **"Als het leren niet ondersteunt, verwijder het."** (Coherentieprincipe)
2. **"Visueel + vertelling, niet visueel + tekst + vertelling."** (Redundantieprincipe)
3. **"Eén slide, één idee."** (Segmentatieprincipe)
4. **"Schoon is niet leeg; schoon is gefocust."** (Witruimte)
5. **"Mooi is efficiënt."** (Cognitive Load Theory)
6. **"Ontwerp voor iedereen, of ontwerp voor niemand."** (Toegankelijkheid)
7. **"De titel is de conclusie."** (Assertion-Evidence)
8. **"Denken, stemmen, overleggen."** (Peer Instruction)
9. **"Beweging bewijst, versiert nooit."** (Coherentie + Signalering)
10. **"Wissel wit, beeld en zwart."** (Sparkline-ritme)

---

## Gids voor referentiebestanden

Deze skill bevat gedetailleerde referentiebestanden voor specifieke behoeften:

### [`references/quick-reference.md`](references/quick-reference.md)
**Gebruik wanneer**: je snelle beslissingen nodig hebt tijdens het maken, of een scanbare checklist wilt
**Bevat**:
- 30-secondenchecklist
- Mayers 12 in 12 seconden
- Gagné's 9 in 9 slides
- C.R.A.P. in 4 vragen
- Typografie-snelregels
- 60-30-10-kleurregel op twee niveaus (per dia en deckritme)
- Visueel ritme: layout per functie
- Gids voor progressive disclosure en epistemische beweging
- 5 must-haves voor toegankelijkheid
- Top 5 fouten om te vermijden
- Gids voor grafiekkeuze
- Assertion-Evidence in 3 regels
- ABT & Sparkline in 2 minuten
- Peer Instruction-cyclus
- Bloom 2D (niveau → slidestrategie → interactie)
- Empirische benchmarks

### [`references/design-system.md`](references/design-system.md)
**Gebruik wanneer**: je de standaardstijl (GLR Media Creative) toepast of controleert
**Bevat**:
- Kleur-, typografie- en spatiëringstokens van het live thema (Archivo, Atkinson Hyperlegible, GLR-groen `#8FE507`)
- Merk- en stijlprincipes (High-Contrast Brutalist Modernism)
- Typografische schaal voor slides
- 60-30-10 op twee niveaus en de layout per functie (hero-scrim, split-bleed, invert)
- Geverifieerde WCAG-contrastcombinaties en verboden combinaties
- Componenten op slides (kicker, badges, kaarten, scrim-kaartje, contextbalk, callout-label)
- Raster- en spatiëringsregels voor het 1280×720-canvas

### [`references/slide-templates.md`](references/slide-templates.md)
**Gebruik wanneer**: je kant-en-klare templates wilt voor specifieke slidettypen
**Bevat**:
- 20+ templates georganiseerd volgens Gagné's 9 gebeurtenissen
- Openingsslides (3 templates)
- Templates voor doelen, voorkennis, inhoud, begeleiding
- Templates voor oefening, feedback, beoordeling
- Templates voor transfer/toepassing
- Speciale slides (sectiescheiding, samenvatting, Q&A, bedankt, referenties)
- Template 4E: Assertion-Evidence-inhoudsslide (standaard)
- Template 6C: Concepttoets (Peer Instruction)
- Template 10F: "New Bliss"-afsluiting (Sparkline)
- Per template een regel **Reveal-layout** (hero-scrim, split-bleed, invert) en de bijbehorende beweging
- Overzicht van de 5 svg-blueprints (pipeline, 2×2-matrix, gelaagde architectuur, misvatting versus model, tijdlijn)
- Keuzegids per template en een voorbeeldstructuur met ritme

### [`references/before-after.md`](references/before-after.md)
**Gebruik wanneer**: je concrete transformaties wilt zien of veelgemaakte fouten wilt begrijpen
**Bevat**:
- 7 grote transformatievoorbeelden
- Transformatie: topic-titel → bewering + visueel bewijs (Assertion-Evidence)
- Cognitieve analyse van problemen
- Stapsgewijze toegepaste oplossingen
- C.R.A.P.-Mayer-scoring voor validatie
- Visuele vergelijkingen die verbeteringen tonen

### [`references/afbeeldingen.md`](references/afbeeldingen.md)
**Gebruik wanneer**: je beelden wilt kiezen, licenties wilt checken of afbeeldingen correct wilt plaatsen
**Bevat**:
- Keuzegids: foto, icoon, diagram of grafiek
- Selectiecriteria voor stockfoto's
- Plaatsings- en lay-outregels (scrim, split-bleed)
- Toegankelijkheid (alt-tekst, contrast)
- Licenties & bronvermelding (TASL)
- Bronnenlijst en werkproces
- §8: handmatig beeldpromptproces voor Gemini Chat (`VISUAL_PROMPTS.md`): entryformaat, safe scrim zones, drie presets, anti-teksthardregel en een uitgewerkt voorbeeld

### [`references/validation.md`](references/validation.md)
**Gebruik wanneer**: je uitgebreide validatie vóór presentatie nodig hebt
**Bevat**:
- Volledige validatiechecklist van 214 punten
- 15 evaluatiesecties met scoring
- Pedagogische structuur (20 pt)
- Mayer-principes (24 pt)
- C.R.A.P.-ontwerp (16 pt)
- Typografie, kleuren, visuals (46 pt)
- Beweging (epistemisch, nooit decoratief), witruimte, lay-out en visueel ritme, toegankelijkheid (36 pt)
- Inhoud, duur, narratief, consistentie (50 pt)
- Assertion-Evidence (12 pt)
- Actieve verwerking & Peer Instruction (10 pt)
- Scoresysteem: 95–100% = Uitmuntend, 85–94% = Zeer goed, 70–84% = Acceptabel, <70% = Herziening nodig

---

## Implementatie met technische tools

### PowerPoint/Google Slides
Bij het maken van presentaties in PowerPoint of Google Slides:
1. Pas deze principes handmatig toe
2. Gebruik de ingebouwde toegankelijkheidscontroles
3. Verifieer contrast met WebAIM of Coolors
4. Test de opbouw per klik (en bij Morph de overgang tussen twee dia's)

### Maken met een agent (pptx-skill)
Wanneer de agent daadwerkelijk .pptx-bestanden moet maken:
1. Deze skill levert het **pedagogisch ontwerp** en de **inhoudsstructuur**
2. De `pptx`-skill levert de **technische implementatie** (html2pptx, python-pptx)
3. Gebruik eerst deze skill om te ontwerpen, daarna de pptx-skill om te bouwen

**Workflow**:
1. Gebruik de educational-presentation-nl skill om structuur en inhoud te plannen
2. Maak gedetailleerde slide-opzetten met sprekersnotities in de
   GLR-standaardstijl ([`references/design-system.md`](references/design-system.md))
3. **Zoek per slide het juiste beeld** (foto/icoon/diagram), check de licentie en leg de TASL-bronvermelding vast
4. Gebruik de pptx-skill om het bestand technisch te realiseren (incl. alt-tekst per afbeelding)
5. Keer terug naar deze skill voor de eindvalidatie

---

## Kerntheorieën & verdere literatuur

**Fundamentele theorieën**:
- Cognitive Load Theory (Sweller)
- Mayers Cognitive Theory of Multimedia Learning
- Gagné's Nine Events of Instruction
- Bloom's herziene taxonomie (Anderson & Krathwohl)

**Presentatie- en verhaalframeworks**:
- Assertion-Evidence (Michael Alley)
- ABT-narratief (Randy Olson) & Sparkline (Nancy Duarte)
- Peer Instruction (Eric Mazur)

**Ontwerpprincipes**:
- Robin Williams' C.R.A.P.-principes
- WCAG 2.1 Toegankelijkheidsrichtlijnen

**Aanbevolen boeken**:
- "Presentation Zen" van Garr Reynolds
- "Slide:ology" van Nancy Duarte
- "Multimedia Learning" van Richard E. Mayer
- "The Craft of Scientific Presentations" van Michael Alley
- "Houston, We Have a Narrative" van Randy Olson
- "Resonate" van Nancy Duarte

---

## Samenvatting: begin hier

**Nieuw in educatieve presentaties?** Volg dit pad:
1. Lees dit SKILL.md-bestand volledig (15 minuten)
2. Bekijk [`references/quick-reference.md`](references/quick-reference.md) (10 minuten)
3. Begin met maken via [`references/slide-templates.md`](references/slide-templates.md) (5 minuten per template)
4. Valideer met de bovenstaande checklist vóór presentatie

**Bestaande presentaties verbeteren?** Volg dit pad:
1. Lees [`references/before-after.md`](references/before-after.md) om veelgemaakte fouten te herkennen (30 minuten)
2. Pas transformaties toe op je slides
3. Valideer met [`references/validation.md`](references/validation.md) (15–30 minuten)

**Snelle referentie tijdens het maken?** Houd [`references/quick-reference.md`](references/quick-reference.md) open

---

**Onthoud**: Mooie presentaties zijn cognitief efficiënte presentaties. Elke ontwerpkeuze moet het leren dienen, niet alleen de esthetiek.

---

## Wat de agent doet vs. wat jij beslist

| Agent regelt | Jij levert |
|---------------|-------------|
| Gagné's 9 gebeurtenissen-structuur toepassen | Leerdoelen en inhoud |
| Mayers 12 principes handhaven | Domeinkennis en voorbeelden |
| Toegankelijkheid controleren (WCAG 2.1 AA) | Voorkeuren voor visueel ontwerp |
| Progressive disclosure voorstellen | Tempo en presentatiestijl |
| Validatiechecklist uitvoeren | Eindgoedkeuring en verfijning |

---

## Skill-grenzen

### Deze skill blinkt uit voor:
- Trainings- en educatieve presentaties
- Workshop- en cursusmateriaal
- Leergerichte inhoud waar retentie belangrijk is
- Toegankelijk presentatieontwerp

### Deze skill is NIET ideaal voor:
- Sales-pitchdecks → Andere structuur nodig
- Entertainment-presentaties → Engagement boven retentie
- Infographics → Statisch ontwerp, niet progressief

**Wel bruikbaar voor keynotes en strategische verhalen**: gebruik dan vooral
ABT & Sparkline voor de narratieve boog; de volledige cognitieve
validatiechecklist is daar minder relevant dan bij leergerichte presentaties.

---

## Iteratiegids

| Ronde | Focus | Actie |
|------|-------|--------|
| **1e** | Structuur | Pas Gagné's 9 gebeurtenissen toe |
| **2e** | Cognitieve belasting | Controleer Coherentie, Redundantie, Segmentatie |
| **3e** | Ontwerp | Pas C.R.A.P.-principes toe |
| **4e** | Toegankelijkheid | Voer WCAG-checklist uit |

---

## Skill-metadata

```yaml
name: educational-presentation-nl
category: content
subcategory: presentations
version: 1.4.0
author: Loos
source_expert: Richard Mayer, Robert Gagné, Robin Williams, Michael Alley, Randy Olson, Nancy Duarte, Eric Mazur
source_work: Multimedia Learning, Conditions of Learning, The Non-Designer's Design Book, The Craft of Scientific Presentations, Houston We Have a Narrative, Resonate, Peer Instruction
difficulty: intermediate
mode: cyborg
language: nl
based_on: guia-matthieu/clawfu-skills (educational-presentation)
tags: [presentatie, educatie, training, cognitieve-belasting, mayer, gagne, assertion-evidence, storytelling, peer-instruction, toegankelijkheid, visueel-ritme, epistemische-motion, gemini-beeldprompts]
created: 2026-09-21
updated: 2026-12-09
```
