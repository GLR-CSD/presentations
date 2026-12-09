# Slidetemplates - Educatieve presentatie

## Gebruiksgids

Deze templates zijn kant-en-klare modellen voor de meest voorkomende slidettypes in educatieve presentaties. Elke template respecteert de cognitieve en ontwerpprincipes van deze skill.

**Zo gebruik je ze**:
1. Identificeer het type inhoud dat je wilt presenteren
2. Kies de passende template
3. Vervang de placeholder-inhoud
4. Valideer met de snelle checklist

> **Standaardhuisstijl (GLR Media Creative)**: alle templates gebruiken
> standaard Archivo (titels), Atkinson Hyperlegible (tekst en labels),
> 0px-hoeken en het GLR-palet: canvas wit `#FFFFFF`/`#F0F2F4`, structuur zwart,
> accent GLR-groen `#8FE507` (altijd een vlak). Geverifieerd: zwart op groen en
> groen op zwart (13,4:1). Verboden: wit op groen en groen als tekst op wit
> (1,6:1).
> Details: [`design-system.md`](design-system.md).
>
> **Layout en ritme**: elk template heeft een regel **Reveal-layout** met de
> klasse uit het thema. Wissel de layouts: nooit meer dan 3 witte kaart- of
> tekstdia's achter elkaar. Beweging is altijd epistemisch (signaleren,
> opbouwen, continuïteit) en nooit decoratief; zie `SKILL.md`.

---

## CATEGORIE 1: Openingsslides (Gebeurtenis 1 van Gagné)

### Template 1A: Prikkelende vraag

```
╔══════════════════════════════════════════════╗
║                                              ║
║         WAAROM FAALT 90% VAN DE              ║
║              STARTUPS?                       ║
║                                              ║
║         (Vraag in 44pt, vet, links)          ║
║                                              ║
║    [Evocatieve foto over volledig scherm;    ║
║     donkere scrim links voor contrast]       ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
Deze presentatie beantwoordt deze vraag door de 3
meest voorkomende fatale fouten te verkennen en hoe je ze voorkomt.
```

**Wanneer gebruiken**: voor onderwerpen waar je nieuwsgierigheid wilt wekken
**Toegepast principe**: Gagné gebeurtenis 1 (aandacht trekken)
**Reveal-layout**: `slide-hero-scrim scrim-left`: fullscreen foto, vraag links op de scrim. Beeld via `VISUAL_PROMPTS.md` (preset 1, 16:9, onderwerp rechts).

---

### Template 1B: Schok-statistiek

```
╔══════════════════════════════════════════════╗
║                                              ║
║                   72%                        ║
║              (120pt, vet,                    ║
║              accentkleur)                    ║
║                                              ║
║         van de studenten vergeet 80%         ║
║         van de lesstof                       ║
║         binnen 24 uur                        ║
║         (28pt, regulier)                     ║
║                                              ║
║         ...tenzij je deze                    ║
║         technieken gebruikt.                 ║
║         (24pt, cursief)                      ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
Dit is bewezen door tientallen jaren onderzoek in de cognitieve
psychologie. Vandaag leer je 5 technieken gebaseerd op wetenschap
om informatieretentie te maximaliseren.
```

**Wanneer gebruiken**: voor onderwerpen rond prestaties, efficiëntie
**Toegepast principe**: Signalisering (sterk contrast), Gagné gebeurtenis 1
**Reveal-layout**: `slide-invert`: zwarte dia, het cijfer als `.highlight` of in groen. Geen beeld nodig.

---

### Template 1C: Concrete casus/verhaal

```
╔══════════════════════════════════════════════╗
║                                              ║
║  [Foto van een echte persoon of situatie]    ║
║  (Groot, hoogwaardig, 60% van de slide)      ║
║                                              ║
║  ┌────────────────────────────┐              ║
║  │ In 2019 verloor Sarah      │              ║
║  │ €50.000 in één dag.        │              ║
║  │                            │              ║
║  │ Dit is wat ze ervan leerde.│              ║
║  │ (24pt, semi-transparant)   │              ║
║  └────────────────────────────┘              ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Vertel het volledige verhaal in 60-90 seconden, creëer emotionele
verbinding, brug naar "en daarom vandaag..."]
```

**Wanneer gebruiken**: voor onderwerpen waar storytelling krachtig is
**Toegepast principe**: Personalisatie, emotionele betrokkenheid
**Reveal-layout**: `slide-hero-scrim scrim-card at-right`: onbedekte casusfoto met een zwart kaartje met groene rand, of `scrim-left` voor een stelling.

---

## CATEGORIE 2: Doelen (Gebeurtenis 2 van Gagné)

### Template 2A: Doelen met actiewerkwoorden

```
╔══════════════════════════════════════════════╗
║                                              ║
║  AAN HET EINDE VAN DEZE SESSIE KUN JE:       ║
║  (36pt, vet, primaire kleur)                 ║
║                                              ║
║  ✍️  SCHRIJVEN                               ║
║      krachtige professionele e-mails         ║
║      (werkwoord 32pt vet, beschrijving 24pt) ║
║                                              ║
║  🔍  ANALYSEREN                              ║
║      de toon en impact van je boodschappen   ║
║                                              ║
║  🎯  AANPASSEN                               ║
║      je stijl aan je publiek                 ║
║                                              ║
║  ⚡  VERMIJDEN                               ║
║      de 5 meest voorkomende fouten           ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
Deze 4 doelen zijn meetbaar en we bereiken ze samen door
voorbeelden, oefening en feedback.
```

**Wanneer gebruiken**: altijd! Dit is essentieel (gebeurtenis 2)
**Toegepast principe**: Bloom's Taxonomy, duidelijke verwachtingen

---

## CATEGORIE 3: Voorkennis ophalen (Gebeurtenis 3 van Gagné)

### Template 3A: Voorkennisvraag

```
╔══════════════════════════════════════════════╗
║                                              ║
║  🤔  VOORDAT WE BEGINNEN...                  ║
║      (32pt, accentkleur)                     ║
║                                              ║
║  Wat weet je al                              ║
║  over fotosynthese?                          ║
║  (36pt, hoofdvraag)                          ║
║                                              ║
║  💬  Neem 30 seconden om:                    ║
║      • er individueel over na te denken      ║
║      • het te delen met je buur              ║
║      (20pt, instructies)                     ║
║                                              ║
║  [Icoon van hersenen of gesprek]             ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Geef echt 30 seconden, vraag dan 2-3 antwoorden uit de zaal,
bevestig en verbind met de nieuwe les]
```

**Wanneer gebruiken**: vóór het introduceren van nieuwe complexe inhoud
**Toegepast principe**: voorkennis activeren (Gagné gebeurtenis 3)

---

## CATEGORIE 4: Hoofdinhoud (Gebeurtenis 4 van Gagné)

### Template 4A: Visueel + kernwoorden (meest gebruikt)

```
╔══════════════════════════════════════════════╗
║  DE REGEL VAN DERDEN IN FOTOGRAFIE           ║
║  (Titel 36pt, links uitgelijnd)              ║
╠══════════════════════════════════════════════╣
║                    │                          ║
║  [AFBEELDING]      │  🎯  Verdeel in 9        ║
║  Foto die de regel │                          ║
║  van derden toont  │  ⭐  Sterke punten       ║
║  (50-60% van de    │                          ║
║  slide, links)     │  📐  Evenwicht           ║
║                    │                          ║
║                    │  👁️  Stuurt de blik     ║
║                    │                          ║
║                    │  (Kernwoorden 24-28pt)   ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
De regel van derden verdeelt het beeld in 9 gelijke delen met 2
horizontale en 2 verticale lijnen. De snijpunten zijn de "sterke
punten" waar je belangrijke elementen plaatst. Dit creëert een
natuurlijk evenwicht en stuurt de blik van de kijker op een
intuïtieve manier. [Werk elk punt uit terwijl je de afbeelding toont]
```

**Wanneer gebruiken**: 70% van de inhoudsslides
**Toegepast principe**: Multimedia, modaliteit, ruimtelijke contiguïteit
**Reveal-layout**: wit canvas voor een uitleg met kernwoorden; kies `slide-split-bleed` zodra het beeld het bewijs is.

---

### Template 4B: 50/50-splitsing (vergelijking)

```
╔══════════════════════════════════════════════╗
║  AANPAK A vs. AANPAK B                       ║
╠══════════════════════════════════════════════╣
║                    │                          ║
║   ❌  METHODE      │   ✅  METHODE            ║
║   TRADITIONEEL    │   MODERN                 ║
║                    │                          ║
║   [Afbeelding/    │   [Afbeelding/            ║
║    icoon]          │    icoon]                 ║
║                    │                          ║
║   • Punt 1         │   • Punt 1                ║
║   • Punt 2         │   • Punt 2                ║
║   • Punt 3         │   • Punt 3                ║
║                    │                          ║
║   Tijd: 2 uur      │   Tijd: 30 min            ║
║   Kosten: $$$$     │   Kosten: $$              ║
║                    │                          ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Leg de verschillen punt voor punt uit en concludeer waarom
de moderne methode de voorkeur verdient]
```

**Wanneer gebruiken**: voor vergelijkingen, "voor/na"
**Toegepast principe**: Contrast, signalisering
**Reveal-layout**: svg-blueprint 4 (misvatting versus model) of `slide-split-bleed split-60`; laat elke kant per klik verschijnen met `fragment`.

---

### Template 4C: Sequentieel proces

```
╔══════════════════════════════════════════════╗
║  ONS PROCES IN 4 STAPPEN                     ║
╠══════════════════════════════════════════════╣
║                                              ║
║  1️⃣          2️⃣          3️⃣          4️⃣    ║
║  ANALYSEREN  PLANNEN    UITVOEREN  EVALUEREN ║
║                                              ║
║  [Icoon]    [Icoon]     [Icoon]    [Icoon]   ║
║                                              ║
║     ↓          ↓           ↓          ↓      ║
║                                              ║
║  Volledige  Gedetail-   Concrete   Meetbare  ║
║  diagnose   leerde      actie      resultaten║
║             strategie                        ║
║  (18pt)     (18pt)      (18pt)     (18pt)    ║
║                                              ║
║  ────────────────────────────────────────    ║
║  2 dagen    1 week      4 weken    Continu   ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Leg elke stap uit en geef een concreet voorbeeld van wat er
in elke fase gebeurt]
```

**Wanneer gebruiken**: processen, methodologieën, frameworks
**Toegepast principe**: Segmentatie, signalisering (nummers)
**Reveal-layout**: svg-blueprint 1 (proces) met `fragment draw-path`: de pijlen tekenen zich per klik en de volgende stap verschijnt gelijk.

---

### Template 4D: Centraal concept (mindmap-stijl)

```
╔══════════════════════════════════════════════╗
║                                              ║
║              Concept 1                       ║
║                  ↓                           ║
║                  ↓                           ║
║  Concept 2  ←  [CENTRAAL   → Concept 3       ║
║                 IDEE]                        ║
║                 (40pt vet,                   ║
║                 accent-    → Concept 4       ║
║                 kleur)                       ║
║                  ↓                           ║
║                  ↓                           ║
║              Concept 5                       ║
║                                              ║
║  (Satellietconcepten 24pt met iconen)        ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Licht elk satellietconcept per klik uit met een spotlight en leg
de verbinding met het centrale concept uit]
```

**Wanneer gebruiken**: complexe relaties, onderling verbonden systemen
**Toegepast principe**: Progressive disclosure, ruimtelijke organisatie
**Reveal-layout**: `.spotlight-stage` met `fragment spotlight` per satelliet; bij een 5-staps overzicht `data-auto-animate` met een `.context-strip`.

---

### Template 4E: Assertion-Evidence-inhoudsslide (standaard)

```
╔══════════════════════════════════════════════╗
║  DE INTERVENTIEGROEP SCOORDE 22% HOGER       ║
║  DAN DE CONTROLEGROEP                        ║
║  (Declaratieve beweringstitel, 32-36pt,      ║
║   links, max. 12-15 woorden, 1-2 regels)     ║
╠══════════════════════════════════════════════╣
║                                              ║
║       [GRAFIEK / DIAGRAM / FOTO]             ║
║       Direct visueel bewijs dat de           ║
║       titelbewering aantoont (50-70%)        ║
║                                              ║
║   ① Callout bij datapunt (24pt)             ║
║   ② Callout bij trendlijn (24pt)            ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Geen script: noteer 3-4 gesproken prompts. De callouts op de
slide zijn je retrieval cues. Vertel vrij; lees niets voor.]
```

**Wanneer gebruiken**: alle inhoudsslides (standaard); uitzondering: overgangs-, sectie- en agendaslides
**Toegepast principe**: Assertion-Evidence (regels 1-3), multimedia, ruimtelijke contiguïteit, modaliteit
**Reveal-layout**: `slide-split-bleed` met foto of illustratie als bewijs en 1–2 callouts, of een svg-blueprint (2 afweging, 3 architectuur, 5 tijdlijn); labels bij het bewijs als `.callout-tag.fragment.callout-pop`.

---

## CATEGORIE 5: Begeleiding/voorbeelden (Gebeurtenis 5 van Gagné)

### Template 5A: Uitgewerkt voorbeeld

```
╔══════════════════════════════════════════════╗
║  GROEI BEREKENEN - VOORBEELD                 ║
╠══════════════════════════════════════════════╣
║                                              ║
║  Gegevens:                                   ║
║  • Vorige maand: €10.000                     ║
║  • Huidige maand: €12.500                    ║
║                                              ║
║  ┌────────────────────────────┐              ║
║  │ Formule:                   │              ║
║  │ (Nieuw - Oud) / Oud × 100  │              ║
║  └────────────────────────────┘              ║
║                                              ║
║  Berekening:                                 ║
║  (12.500 - 10.000) / 10.000 × 100            ║
║  = 2.500 / 10.000 × 100                      ║
║  = 0,25 × 100                                ║
║  = 25%                                       ║
║                                              ║
║  ✅ Resultaat: +25% groei                    ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Leg elke stap langzaam uit, zorg dat iedereen volgt, gebruik
progressive disclosure om de berekening regel voor regel te onthullen]
```

**Wanneer gebruiken**: procedures, berekeningen, te volgen processen
**Toegepast principe**: Scaffolding, uitgewerkt-voorbeeldeffect

---

### Template 5B: Non-voorbeeld (wat je NIET moet doen)

```
╔══════════════════════════════════════════════╗
║  ❌  VEELVOORKOMENDE FOUT                    ║
╠══════════════════════════════════════════════╣
║                                              ║
║  [Screenshot of afbeelding van een slecht    ║
║  voorbeeld]                                  ║
║  (50% van de slide, links)                   ║
║                                              ║
║  Waarom dit problematisch is:                ║
║                                              ║
║  🚫  Geen contrast                           ║
║       → Onleesbaar                           ║
║                                              ║
║  🚫  Te veel tekst                           ║
║       → Cognitieve overbelasting             ║
║                                              ║
║  🚫  Afleidende clipart                      ║
║       → Verlies van focus                    ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
Non-voorbeelden zijn net zo belangrijk als goede voorbeelden.
Ze helpen de grenzen van het concept af te bakenen en
veelvoorkomende fouten te vermijden.
```

**Wanneer gebruiken**: om grenzen te verduidelijken, fouten te vermijden
**Toegepast principe**: Contrast (goed vs. slecht), leren van fouten
**Reveal-layout**: `.morph-card.is-wrong` in `data-auto-animate`, of `fragment strike-replace`: de misvatting wordt doorgestreept, de correctie verschijnt ernaast.

---

### Template 5C: Analogie/metafoor

```
╔══════════════════════════════════════════════╗
║  💡  DENK ERAAN ALS...                        ║
║                                              ║
║  [Grote afbeelding die de analogie           ║
║  illustreert]                                ║
║  Vb: afbeelding van een dirigent om          ║
║      de rol van een manager uit te leggen    ║
║                                              ║
║  "Een manager is als een dirigent:           ║
║  hij bespeelt niet alle instrumenten,        ║
║  maar hij coördineert om harmonie te         ║
║  creëren."                                   ║
║  (24pt, citaatstijl)                         ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Werk de analogie uit: elke muzikant = teamlid, partituur =
doelstellingen, concert = project, enz.]
```

**Wanneer gebruiken**: abstracte concepten die moeilijk te visualiseren zijn
**Toegepast principe**: overdracht van concreet naar abstract, scaffolding

---

## CATEGORIE 6: Oefening (Gebeurtenis 6 van Gagné)

### Template 6A: Individuele oefening

```
╔══════════════════════════════════════════════╗
║  🎯  AAN JOU!                                ║
║      (40pt, vet, accentkleur)                ║
║                                              ║
║  ┌────────────────────────────┐              ║
║  │ Scenario:                  │              ║
║  │ Je moet je kwartaal-       │              ║
║  │ resultaten presenteren     │              ║
║  │ aan je team.               │              ║
║  │                            │              ║
║  │ Taak:                      │              ║
║  │ Maak een impactvolle       │              ║
║  │ titelslide die de aandacht │              ║
║  │ trekt.                     │              ║
║  │                            │              ║
║  │ Tijd: ⏱️ 3 minuten         │              ║
║  └────────────────────────────┘              ║
║                                              ║
║  📝  Gebruik papier/potlood of je laptop     ║
║                                              ║
║  [Animatietimer weergegeven]                 ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Start de timer, loop indien mogelijk door de zaal, moedig aan]
```

**Wanneer gebruiken**: altijd! Oefening is essentieel
**Toegepast principe**: Actief leren, prestatie uitlokken

---

### Template 6B: Samenwerkingsoefening

```
╔══════════════════════════════════════════════╗
║  👥  WERK IN TWEETALLEN                       ║
║                                              ║
║  [Icoon van 2 pratende personen]             ║
║                                              ║
║  1️⃣  Zoek een partner                       ║
║      (30 seconden)                           ║
║                                              ║
║  2️⃣  Persoon A legt het concept uit         ║
║      aan persoon B                           ║
║      (2 minuten)                             ║
║                                              ║
║  3️⃣  Wissel de rollen om                    ║
║      (2 minuten)                             ║
║                                              ║
║  4️⃣  Bespreek: welke moeilijkheden?         ║
║      (1 minuut)                              ║
║                                              ║
║  ⏱️  Totaal: 5-6 minuten                    ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Faciliteer de paarvorming, time elke stap, vraag na afloop
feedback aan enkele paren]
```

**Wanneer gebruiken**: om begrip te versterken door uitleg geven
**Toegepast principe**: Peer teaching, elaboratie

---

### Template 6C: Concepttoets (Peer Instruction)

```
╔══════════════════════════════════════════════╗
║  WELKE GRAFIEK ONDERSTEUNT DE TITELBEWERING  ║
║  HET STERKST?                                ║
║  (Vraag 28-32pt, links uitgelijnd)           ║
╠══════════════════════════════════════════════╣
║                                              ║
║  A. [Grafiek 1]        B. [Grafiek 2]        ║
║                                              ║
║  C. [Grafiek 3]        D. [Grafiek 4]        ║
║                                              ║
║  (Visuals met labels 24pt+; 1 duidelijk      ║
║   beste antwoord)                            ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
1. Stil nadenken (~1 min) - nog niet overleggen
2. Individueel stemmen
3. Tweetallen met verschillend antwoord overleggen (2-3 min)
4. Herstemmen
5. Gerichte uitleg met visueel bewijs (volgende slide)
```

**Wanneer gebruiken**: als actief checkpoint elke 10-15 minuten (Gagné gebeurtenis 6)
**Toegepast principe**: Peer Instruction (Mazur), retrieval practice, actief leren
**Reveal-layout**: `slide-invert`: de concepttoets als donkere dia; het juiste antwoord is `.glr-card--accent.fragment.custom` en verschijnt pas na het herstemmen.

---

## CATEGORIE 7: Feedback (Gebeurtenis 7 van Gagné)

### Template 7A: Oplossing met uitleg

```
╔══════════════════════════════════════════════╗
║  ✅  VOORBEELDOPLOSSING                      ║
╠══════════════════════════════════════════════╣
║                                              ║
║  [Afbeelding/screenshot van de juiste        ║
║  oplossing]                                  ║
║  (50% bovenaan de slide)                     ║
║                                              ║
║  ──────────────────────────────────────      ║
║                                              ║
║  Kernpunten:                                 ║
║                                              ║
║  ✓  Sterk contrast (4,5:1)                  ║
║  ✓  Duidelijke hiërarchie (titel 40pt)      ║
║  ✓  Ruime witruimte                          ║
║                                              ║
║  💡 Tip: gebruik hulplijnen om              ║
║      perfecte uitlijning te garanderen       ║
║                                              ║
║  ⚠️  Veelvoorkomende fout:                  ║
║      alle tekst centreren                    ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Leg uit WAAROM elk element belangrijk is, niet alleen WAT.
Anticipeer op veelvoorkomende fouten en benoem ze.]
```

**Wanneer gebruiken**: na ELKE oefening
**Toegepast principe**: onmiddellijke feedback, corrigerende informatie
**Reveal-layout**: `slide-invert` direct na de concepttoets, met svg-blueprint 4 om de misvatting weg te nemen.

---

## CATEGORIE 8: Beoordeling (Gebeurtenis 8 van Gagné)

### Template 8A: Quizvraag

```
╔══════════════════════════════════════════════╗
║                                              ║
║  ❓ VRAAG 3/5                               ║
║                                              ║
║  Welk minimumcontrast is vereist             ║
║  voor normale tekst volgens WCAG 2.1?        ║
║  (28pt, duidelijke vraag)                    ║
║                                              ║
║  A. 3:1                                      ║
║                                              ║
║  B. 4,5:1                                    ║
║                                              ║
║  C. 7:1                                      ║
║                                              ║
║  D. Geen minimum                             ║
║                                              ║
║  (Opties 24pt, ruim gespatieerd)             ║
║                                              ║
║  [Timer of poll-modus indien interactief]    ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Geef 30 seconden om na te denken, verzamel antwoorden, onthul
vervolgens het juiste antwoord met uitleg op de volgende slide]
```

**Wanneer gebruiken**: einde van een sectie of einde van de presentatie
**Toegepast principe**: leren beoordelen, retrieval practice

---

## CATEGORIE 9: Transfer (Gebeurtenis 9 van Gagné)

### Template 9A: Toepassing in de praktijk

```
╔══════════════════════════════════════════════╗
║  🌍  NU ZELF TOEPASSEN                       ║
║                                              ║
║  In jouw professionele context:              ║
║                                              ║
║  💼  Welke presentatie moet je               ║
║      binnenkort maken?                       ║
║                                              ║
║  🎯  Welk principe pas je                    ║
║      als EERSTE toe op deze presentatie?     ║
║                                              ║
║  📅  Wanneer ga je het doen?                 ║
║      (Vandaag? Deze week?)                   ║
║                                              ║
║  💬  Deel je voornemen met                   ║
║      een collega of op ons forum             ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Moedig echt aan om een concreet voornemen te maken.
Faciliteer het delen indien mogelijk.]
```

**Wanneer gebruiken**: altijd aan het einde van de presentatie
**Toegepast principe**: transfer naar de praktijk, commitment
**Reveal-layout**: `slide-hero-scrim scrim-bottom`: de transfervraag onderin op een foto van de eigen praktijk.

---

## CATEGORIE 10: Speciale slides

### Template 10A: Impactvol citaat

```
╔══════════════════════════════════════════════╗
║                                              ║
║     "                                        ║
║      Als je het niet eenvoudig               ║
║      kunt uitleggen, begrijp je              ║
║      het niet goed genoeg.                   ║
║                                        "     ║
║                                              ║
║     (32pt, cursief, links)                   ║
║                                              ║
║     — Albert Einstein                        ║
║     (20pt, rechts uitgelijnd)                ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Laat het citaat even inwerken, pauze van 3-5 seconden,
verbind het dan met je boodschap]
```

**Wanneer gebruiken**: om een punt te versterken, als overgang
**Toegepast principe**: emotionele impact, autoriteit
**Reveal-layout**: `slide-hero-scrim scrim-card` of `slide-invert`: het citaat als groot, rustig vlak.

---

### Template 10B: Overgangs-/sectieslide

```
╔══════════════════════════════════════════════╗
║                                              ║
║                                              ║
║              DEEL 2                          ║
║                                              ║
║         DE ONTWERPPRINCIPES                  ║
║                                              ║
║         (48pt, vet, links,                   ║
║          groen vlak achter het kernwoord)    ║
║                                              ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Pauze, nieuwe energie, kondig aan wat er komt]
```

**Wanneer gebruiken**: tussen grote secties
**Toegepast principe**: Segmentatie, duidelijke structuur
**Reveal-layout**: `slide-invert`: de sectieovergang als donkere dia is de ritmebreker.

---

### Template 10C: "Pauze/vragen"-slide

```
╔══════════════════════════════════════════════╗
║                                              ║
║                                              ║
║              ❓                              ║
║           VRAGEN?                            ║
║                                              ║
║         (Icoon 80pt, tekst 40pt)             ║
║                                              ║
║     [Subtiele achtergrondafbeelding          ║
║      gerelateerd aan het onderwerp]          ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Geef echt de tijd voor vragen, moedig aan]
```

**Wanneer gebruiken**: midden of einde van de presentatie
**Toegepast principe**: Interactie, verduidelijking

---

### Template 10D: Enkel cijfer/statistiek

```
╔══════════════════════════════════════════════╗
║                                              ║
║                                              ║
║                +47%                          ║
║                                              ║
║            (140pt, vet,                      ║
║            groen of wit op zwart,            ║
║            links)                            ║
║                                              ║
║            groei                             ║
║            (28pt, onder het cijfer)          ║
║                                              ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Laat het cijfer zijn impact hebben, pauzeer 2 seconden,
leg dan de context uit]
```

**Wanneer gebruiken**: voor de emotionele impact van een kerncijfer
**Toegepast principe**: Signalisering (extreem contrast), less is more
**Reveal-layout**: `slide-invert`: het kerncijfer groot op zwart, in wit of in groen.

---

### Template 10E: "Bedankt/contact"-slide

```
╔══════════════════════════════════════════════╗
║  BEDANKT!                                    ║
║  (44pt, vet)                                 ║
║                                              ║
║  📧  naam@voorbeeld.nl                       ║
║  🌐  www.mijnsite.nl                         ║
║  💼  LinkedIn: /naam                          ║
║                                              ║
║  (24pt, met iconen voor scannbaarheid)       ║
║                                              ║
║  📥  Slides beschikbaar op:                  ║
║      www.mijnsite.nl/presentaties            ║
║                                              ║
║  [QR-code indien van toepassing,             ║
║   rechtsonder]                               ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Blijf beschikbaar voor aanvullende vragen]
```

**Wanneer gebruiken**: laatste slide
**Toegepast principe**: Call-to-action, toegankelijkheid

---

### Template 10F: "New Bliss"-afsluiting (Sparkline)

```
╔══════════════════════════════════════════════╗
║                                              ║
║  [BEELD VAN DE GEWENSTE TOEKOMST]            ║
║                                              ║
║  STEL JE VOOR: VOLGENDE MAAND PRESENTEREN    ║
║  ALLE TEAMS MET 60% MEER RETENTIE            ║
║  (36-40pt, vet, over het beeld)              ║
║                                              ║
╚══════════════════════════════════════════════╝

SPREKERSNOTITIES:
[Sluit af met de New Bliss: de ultieme waarde als het publiek
het idee omarmt. Koppel terug aan de ABT-kernzin (DAAROM) en
eindig met een concrete call-to-action.]
```

**Wanneer gebruiken**: laatste inhoudelijke slide, vóór bedankt/contact
**Toegepast principe**: Sparkline (Duarte), emotionele verbinding, call-to-action
**Reveal-layout**: `slide-hero-scrim scrim-bottom`: foto van de gewenste toekomst, de New Bliss onderin op de scrim.

---

## SVG-BLUEPRINTS (visueel bewijs bij Assertion-Evidence)

Gaat de bewering van de titel over een proces, structuur, afweging, misvatting
of planning, gebruik dan een inline `<svg>` en geen rij tekstkaarten. De
kant-en-klare, huisstijlgetrouwe diagrammen staan in
[`reveal-slide-builder/templates/svg-blueprints.md`](../../reveal-slide-builder/templates/svg-blueprints.md).

| Blueprint | Past bij template | Bloom-niveau | Beweging |
|-----------|-------------------|--------------|----------|
| 1 · Proces / pipeline | 4C | Begrijpen, Toepassen | `fragment draw-path` |
| 2 · 2×2-afwegingsmatrix | 4E, 6C | Analyseren, Evalueren | `fragment spotlight` per kwadrant |
| 3 · Gelaagde architectuur met zoom | 4D, 4E | Begrijpen, Analyseren | `data-auto-animate` + `data-id` |
| 4 · Misvatting versus mentaal model | 4B, 5B, 7A | Begrijpen, Evalueren | `spotlight`, `strike-replace`, `callout-pop` |
| 5 · Tijdlijn / sprintstrook | 4C, 9A | Onthouden, Toepassen | `fragment draw-path` |

---

## SNELLE KEUZEGIDS

**Welke template moet je gebruiken?**

```
┌─ Opening van de presentatie
│  └─ Vraag? → Template 1A
│  └─ Schok-statistiek? → Template 1B
│  └─ Verhaal? → Template 1C
│
├─ Leerdoelen → Template 2A
│
├─ Voorkennis ophalen → Template 3A
│
├─ Hoofdinhoud
│  └─ Declaratieve bewering + visueel bewijs → Template 4E (standaard; split-bleed)
│  └─ Concept + details → Template 4A
│  └─ Vergelijking A vs. B → Template 4B (svg-blueprint 4)
│  └─ Stappenproces → Template 4C (svg-blueprint 1)
│  └─ Complexe relaties → Template 4D (spotlight of svg-blueprint 3)
│  └─ Afweging / planning → svg-blueprint 2 / 5
│
├─ Voorbeelden/begeleiding
│  └─ Demonstratie → Template 5A
│  └─ Te vermijden fout → Template 5B
│  └─ Analogie → Template 5C
│
├─ Oefening
│  └─ Individueel → Template 6A
│  └─ Groep → Template 6B
│  └─ Concepttoets (Peer Instruction) → Template 6C
│
├─ Feedback → Template 7A
│
├─ Beoordeling → Template 8A
│
├─ Toepassing in de praktijk → Template 9A
│
└─ Speciaal
   └─ Citaat → Template 10A
   └─ Overgang → Template 10B
   └─ Vragen → Template 10C
   └─ Enkel cijfer → Template 10D
   └─ Bedankt → Template 10E
   └─ New Bliss-afsluiting → Template 10F
```

---

## AANPASSINGSRICHTLIJNEN

### Hoe pas je een template aan

1. **Behoud de structuur** (plaatsing van elementen, hiërarchie)
2. **Vervang de inhoud** (jouw tekst, jouw afbeeldingen)
3. **Handhaaf de groottes** (lettertype ≥ 24pt)
4. **Behoud de uitlijning** (onzichtbaar raster)
5. **Valideer het contrast** (minimaal 4,5:1)

### Aanpasbare variabelen

✅ **Aan te passen aan de context**:
- Accentkleur (standaard: GLR-groen `#8FE507`; pas alleen aan volgens merk)
- Specifieke afbeeldingen
- Inhoudstekst
- Iconen (samenhangende stijl)

❌ **NIET aanpassen**:
- Algemene structuur
- Lettergroottes
- Uitlijnprincipes
- Hoeveelheid tekst (minimaal houden)

---

## TEMPLATE-COMBINATIES

### Presentatie van 15 minuten (voorbeeldstructuur)

```
Slide  Template                          Layout                          Ritme
1      1B  Schok-statistiek              slide-invert                    ■ donker
2      2A  Doelen                        wit                             □
3      3A  Voorkennis                    wit                             □
4      4E  Hoofdinhoud 1 (AE)            slide-split-bleed               ▨ beeld
5      4C  Hoofdinhoud 2 (proces)        svg-blueprint 1                 □
6      4A  Hoofdinhoud 3                 wit                             □
7      5A  Uitgewerkt voorbeeld          wit                             □  (3e witte dia)
8      6C  Concepttoets                  slide-invert                    ■ donker
9      7A  Feedback (blueprint 4)        slide-invert                    ■ donker
10     9A  Toepassing                    slide-hero-scrim scrim-bottom   ▨ beeld
11     10E Bedankt                       wit                             □
```

Totaal: ~11 slides voor 15 min (comfortabel). Nergens meer dan 3 witte dia's
achter elkaar: foto-, split-bleed- en donkere dia's zijn de ritmebrekers.

---

## SNELLE CHECKLIST PER TEMPLATE

Voor elke slide die je maakt op basis van een template:

```
☐ Inhoud vervangen (geen placeholders over)
☐ Lettertype ≥ 24pt (broodtekst) en 36pt+ (titel)
☐ Contrast geverifieerd (minimaal 4,5:1)
☐ Alt-tekst toegevoegd aan afbeeldingen
☐ Uitlijning gerespecteerd (raster)
☐ Witruimte behouden
☐ Consistent met eerdere slides (repetitie)
☐ Layout past bij de functie en breekt het ritme (max. 3 witte dia's achter elkaar)
☐ Beweging is epistemisch (spotlight, draw-path, auto-animate, stapsgewijze code), nooit decoratief
☐ Proces/structuur/afweging als svg-blueprint, niet als rij kaarten
☐ 1 enkel hoofdidee
☐ Sprekersnotities ingevuld
```

---

## CONCLUSIE

Deze templates zijn je geoptimaliseerde "startpunten". Ze garanderen dat:
- ✅ cognitieve principes worden gerespecteerd
- ✅ het ontwerp toegankelijk is
- ✅ de pedagogische structuur solide is
- ✅ je tijd bespaart

**Gouden regel**: kies bij twijfel de eenvoudigste template. Eenvoud is nooit een fout in educatief ontwerp.

**Volgende stap**: neem een template, pas hem aan jouw inhoud aan, valideer met de checklist, en maak een presentatie die het leren maximaliseert!