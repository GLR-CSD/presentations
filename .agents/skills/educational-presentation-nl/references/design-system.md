---
name: GLR Media Creative (Drukproef)
bron: shared/css/glr-tokens.css en shared/css/glr-theme.css
colors:
  sheet: '#FFFFFF'
  stock: '#F0F2F4'
  key: '#000000'
  key-soft: '#444444'
  key-mute: '#666666'
  rule: '#E0E0E0'
  film: '#000000'
  film-soft: '#1A1A1A'
  surface-dark: '#1E1E1E'
  mark: '#8FE507'
  mark-ink: '#000000'
  mark-wash: '#E9F9C7'
typography:
  display:
    fontFamily: Archivo
    fontWeight: '800'
    letterSpacing: -0.015em
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontWeight: '400'
  mono:
    fontFamily: Atkinson Hyperlegible Mono
    fontWeight: '600'
    letterSpacing: 0.08em
spacing:
  canvas: 1280x720
  padding: 44px 69px 74px
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

# GLR Media Creative — standaard ontwerpsysteem

Dit is de **standaardstijl voor alle presentaties die met deze skill worden
gemaakt**: de GLR-huisstijl in de Drukproef-structuur zoals die in
`shared/css/glr-tokens.css` en `shared/css/glr-theme.css` staat. Die twee
bestanden zijn de bron van waarheid; dit document vertaalt ze naar slidegebruik
en naar de cognitieve en toegankelijkheidsregels uit [`../SKILL.md`](../SKILL.md).

> **Belangrijkste regel**: het GLR-palet draait om extreem contrast, maar niet
> elke denkbare combinatie is even leesbaar. Gebruik uitsluitend de
> geverifieerde combinaties uit
> [Contrast & leesbaarheid](#contrast--leesbaarheid-wcag-21-aa).

## Merk & stijl

Een high-energy, gezaghebbende en hedendaagse media-tech-identiteit voor
Grafisch Lyceum Rotterdam: de spanning tussen industriële precisie en
rebelse creatieve jeugdcultuur. De richting is **High-Contrast Brutalist
Modernism** met **Clean Editorial Tech**: strak monochroom steigerwerk
(inktzwart en papierwit), één onmiskenbaar GLR-groen als signaal, zware
structuurlijnen, haarscherpe containers en 0px hoeken. Het groen betekent
overal hetzelfde: **"waar we nu naar kijken"**.

> **Cognitieve kanttekening**: dit systeem is expressief, maar de Coherentie- en
> Redundantieprincipes uit [`../SKILL.md`](../SKILL.md) blijven leidend. Gebruik
> brutalistische elementen (structuurlijnen, badges, kaders) als container en
> hiërarchie, nooit als decoratie naast de boodschap.

## Kleuren

| Token | Hex | Rol |
|-------|-----|-----|
| `sheet` / `--white` | `#FFFFFF` | het vel: witte canvasdia |
| `stock` | `#F0F2F4` | rustig tweede canvas, beeldvakken, neutrale vlakken |
| `key` | `#000000` | inkt: titels, tekst, randen, donkere dia's (`film`) |
| `key-soft` / `key-mute` | `#444444` / `#666666` | secundaire tekst (9,7:1 / 5,7:1 op wit) |
| `rule` | `#E0E0E0` | alleen decoratieve haarlijn |
| `film-soft` | `#1A1A1A` | kaarten op een donkere dia |
| `mark` | `#8FE507` | **GLR-groen**: het enige accent. Altijd een vlak, lijn of kader |
| `mark-wash` | `#E9F9C7` | lichte groene markering achter code of kernwoord |

Er is **geen tweede accentkleur** (geen kobalt). Wil je iets onderscheiden,
gebruik dan vorm, gewicht, een stippellijn of een label.

Kleurregels:

- Groen is **nooit tekstkleur op wit of `#F0F2F4`** (1,6:1 en 1,4:1). Groen als
  vlak met zwarte tekst is de veiligste combinatie (13,4:1); op zwart is groen
  wel leesbare tekst (13,4:1).
- Witte tekst op groen is verboden (1,6:1).
- Interactieve en actieve states werken via inversie (groen vlak met zwarte
  tekst, of zwart vlak met groene markering), niet via subtiele
  kleurverschuivingen.
- Kleur is nooit de enige betekenisdrager: voeg vorm, icoon of label toe
  (kleurenblindheid en zwart-witprint).

## Typografie

- **Koppen en titels (Archivo, 800)**: breed en zwaar, strakke negatieve tracking
  (−0,015em). Voor hero-displays, titelbeweringen en kernwoorden.
- **Broodtekst (Atkinson Hyperlegible Next, 400/600/700)**: ontworpen voor
  maximale leesbaarheid, ook op afstand en bij een visuele beperking.
- **Labels, kickers en code (Atkinson Hyperlegible Mono, 600)**: kapitalen met
  ruime tracking (0,08em), alleen voor korte labels (≥ 24pt op slides).

Maximaal 2 lettertypefamilies per presentatie: **Archivo** (koppen) en
**Atkinson Hyperlegible** (tekst en mono horen bij dezelfde familie). Voeg er
nooit een derde aan toe (repetitie).

| Rol | Font | px op het reveal-canvas | pt-equivalent op slides |
|-----|------|-------------------------|-------------------------|
| Hero / openingsclaim | Archivo 800 | 64–96 | 48–72 |
| AE-titelbewering | Archivo 800 | 44–56 | 36–44 |
| Tussenkop / kernwoord | Archivo 700 | 28–32 | 28–32 |
| Broodtekst / callout | Atkinson 400 | 24 (basis van het thema) | ≥ 24pt in PowerPoint-eenheden |
| Badge / kicker / label | Atkinson Mono 600, kapitalen | 15–22 | in PowerPoint ≥ 24pt |
| Datacijfer | Archivo 800 | 120–180 | 72–120 |

Het thema rekent op een canvas van 1280×720 met 24px als basis; PowerPoint en
Google Slides rekenen in pt (1pt = 4/3 px). Pas de minima van
[`../SKILL.md`](../SKILL.md) toe in de eenheid van je gereedschap.

## Layout & spatiëring

- **Canvas** 1280×720; binnenmarge `44px 69px 74px` (inhoudsbreedte 1142 px,
  hoogte 602 px). Reveal schaalt alles mee.
- Verticale ritmiek in veelvouden van 8px.
- Titel en broodtekst vertrekken vanaf dezelfde linkerrand; beeldvlakken vullen
  hele kolommen.
- De onderste 10% van de slide blijft vrij van essentiële inhoud (footer,
  projectie, ondertiteling).
- **Beeld tot de rand** is toegestaan in `slide-hero-scrim` en
  `slide-split-bleed`; daar vervangt de beeldrand de marge. De tekstkant houdt
  de normale marges.

## Diepte & elevatie

Geen diffuse schaduwen. Diepte ontstaat door **randen, vlakken en
contrast**: een zwart kaartje met groene rand op een foto, een kaart met een
groene bovenrand op een donkere dia, een 1px zwarte omlijning op wit. Eén
diepteniveau per slide (coherentie). `rule` (`#E0E0E0` op wit = 1,3:1) is alleen
een decoratieve haarlijn; gebruik voor betekenisvolle randen `#000000`.

## Vormen

Alle oppervlakken — kaarten, badges, knoppen, beeldkaders — hebben **0px
hoeken** (Sharp). Feedback en states ontstaan door lijnverschuivingen,
kleurinversie en een groene rand of markering, niet door vormverandering.
Hoekmarkeringen (crop marks) op elke dia zijn onderdeel van het thema.

## Componenten op slides

- **Kicker**: Mono-kapitalen met een groene chevron ervoor, boven de titel.
- **Badge / pill**: zwart vlak met groene of witte tekst, of groen vlak met
  zwarte tekst (13,4:1).
- **Kaart** (`.glr-card`, `.card`): wit vlak, 1px zwarte rand, groene
  bovenrand op een donkere dia. Variant `--accent`: groen vlak, zwarte tekst.
- **Definitieblok** (`.defbox`): kernbegrip met groene rand.
- **Highlight** (`.highlight`): groen vlak achter een kernwoord, zwarte tekst.
- **Scrim-kaartje** (`.scrim-card__panel`): zwart vlak met 4px groene
  linkerrand op een onbedekte foto.
- **Contextbalk** (`.context-strip` met `.step.is-active`): de overige stappen
  van een proces, de actieve in groen.
- **Callout-label** (`.callout-tag`): zwart label met groene rand dat bij het
  bewijs staat (ruimtelijke nabijheid).
- **Niet gebruiken op slides**: formuliervelden, checkboxen en marquee-tickers;
  vervang ze door statische badges of kernwoordkaarten.

### Lettertype-fallbacks

- Archivo en Atkinson Hyperlegible zijn vrije lettertypen en worden met het
  thema meegeleverd (`shared/fonts/`); in een reveal-deck hoef je niets te
  installeren.
- In een .pptx of Google Slides op een andere machine zijn ze mogelijk
  niet beschikbaar: gebruik dan **Arial voor de hele presentatie**, nooit een mix
  van fallback en systeemfonts (repetitie).
- Behoud de gewichten en groottes; vermijd synthetische cursief.

## Kleurtoepassing: 60-30-10 op twee niveaus

De regel werkt op twee niveaus tegelijk. Eén niveau is niet genoeg: wie 60%
wit **per dia** afdwingt, krijgt een eentonig deck van witte kaarten.

**1. Balans per dia**

- **60% canvas**: `#FFFFFF` of `#F0F2F4`; op een foto- of donkere dia is het
  beeld of het zwart het canvas.
- **30% structuur**: zwart (`#000000`): titels, structuurlijnen, kaders,
  donkere kaarten.
- **10% accent**: GLR-groen `#8FE507` als vlak, markering of kader; zwarte tekst
  erop. Nooit als tekstkleur op wit.

**2. Ritme over het deck (Sparkline)**

- Het deck wisselt tussen *wit canvas*, *beeld* en *zwart*. Zo voelt de wissel
  tussen Wat Is en Wat Zou Kunnen Zijn ook visueel.
- **Anti-eentonigheidsregel: nooit meer dan 3 witte kaart- of tekstdia's achter
  elkaar.** De vierde is een foto-, split-bleed- of donkere dia, of een
  diagram met beweging.
- Richtlijn voor de verdeling in een deck van ± 20 dia's: 8–11 witte
  instructiedia's, 3–5 foto- of split-bleed-dia's, 2–4 donkere dia's.

| Layout | Standaard voor |
|--------|----------------|
| `slide-hero-scrim` (`scrim-left`, `scrim-bottom`, `scrim-card`) | Gagné 1 (hook), Wat Is ↔ Wat Zou Kunnen Zijn-wendingen, casussen uit de praktijk, Gagné 9 en New Bliss |
| `slide-split-bleed` | Assertion-Evidence-dia met een sterke bewering, 1–2 callouts en beeld over de volle hoogte als bewijs |
| `slide-invert` | Concept Tests (Gagné 6), cruciale waarschuwingen en misvattingen, dramatische code- of architectuurreveals |
| wit canvas | de overige instructie- en oefendia's |

**Kerncijfers**: zwart op wit (21,0:1) of zwart op groen (13,4:1). Op een donkere
dia: wit of groen.

## Contrast & leesbaarheid (WCAG 2.1 AA)

Alle waarden zijn berekend met de WCAG 2.1-relatieve luminantieformule (sRGB).
"Normale tekst" vereist ≥ 4,5:1; "grote tekst" (≥ 18pt of 14pt vet) vereist
≥ 3:1; grafische elementen die informatie dragen vereisen ≥ 3:1.

### Geverifieerde combinaties (✅)

| Tekst | Achtergrond | Ratio | Normaal | Groot |
|-------|-------------|-------|---------|-------|
| `#000000` | `#FFFFFF` | 21,0:1 | ✅ | ✅ |
| `#000000` | `#F0F2F4` | 18,7:1 | ✅ | ✅ |
| `#000000` | `#8FE507` (mark) | 13,4:1 | ✅ | ✅ |
| `#8FE507` | `#000000` | 13,4:1 | ✅ | ✅ |
| `#8FE507` | `#1A1A1A` (kaart op donker) | 11,1:1 | ✅ | ✅ |
| `#000000` | `#E9F9C7` (mark-wash) | 18,8:1 | ✅ | ✅ |
| `#FFFFFF` | `#000000` | 21,0:1 | ✅ | ✅ |
| `#FFFFFF` | `#1A1A1A` | 17,4:1 | ✅ | ✅ |
| `#F0F2F4` | `#000000` | 18,7:1 | ✅ | ✅ |
| `#E4E4E4` | `#000000` | 16,5:1 | ✅ | ✅ |
| `#C9C9C9` | `#000000` | 12,7:1 | ✅ | ✅ |
| `#A1A1AA` | `#000000` | 8,2:1 | ✅ | ✅ |
| `#444444` (key-soft) | `#FFFFFF` | 9,7:1 | ✅ | ✅ |
| `#444444` | `#F0F2F4` | 8,7:1 | ✅ | ✅ |
| `#666666` (key-mute) | `#FFFFFF` | 5,7:1 | ✅ | ✅ |
| `#666666` | `#F0F2F4` | 5,1:1 | ✅ | ✅ |
| `#666666` | `#E9F9C7` | 5,2:1 | ✅ | ✅ |

### Verboden combinaties (❌)

| Combinatie | Ratio | Toelichting |
|------------|-------|-------------|
| `#FFFFFF` op `#8FE507` | 1,6:1 | Faalt voor normale én grote tekst |
| `#8FE507` op `#FFFFFF` | 1,6:1 | Groen nooit als tekst op wit; alleen als vlak met zwarte tekst |
| `#8FE507` op `#F0F2F4` | 1,4:1 | Idem |
| `#666666` op `#000000` | 3,7:1 | Te laag voor normale tekst; gebruik `#A1A1AA` of lichter |
| `#A1A1AA` op `#FFFFFF` | 2,6:1 | Alleen op donker gebruiken |
| `#E0E0E0` (rule) op `#FFFFFF` | 1,3:1 | Alleen decoratieve lijn, nooit betekenisvolle grens of tekst |

### Tekst op foto's

Tekst op een foto staat altijd op een donkere gradient (scrim) of in een zwart
kaartje: wit (`#FFFFFF`/`#F0F2F4`) op de donkere zone (≥ 90% zwart) is ≥ 15:1.
Controleer altijd de plek waar de tekst werkelijk staat. Maak de foto niet
donkerder met een algehele dekking; de scrim zorgt voor het contrast en de
foto blijft helder. Laat de compositie van het beeld zelf de tekstzone vrij
(zie [`afbeeldingen.md`](afbeeldingen.md) §8).

### Kleurenblindheid & niet-tekstueel contrast

- Groen/zwart en zwart/wit blijven onderscheiden bij elke vorm van
  kleurenblindheid, doordat het helderheidsverschil het onderscheid draagt.
- Gebruik kleur nooit als enige signaal: koppel groen altijd aan vorm, label,
  stippellijn of icoon (zie de svg-blueprints in
  `reveal-slide-builder/templates/svg-blueprints.md`).
- Grafische elementen die informatie dragen (lijnen, blokken, iconen):
  ≥ 3:1 tegen hun achtergrond: zwart op wit 21:1, groen op zwart 13,4:1. Een
  groene rand om een onderdeel op wit (1,6:1) is alleen een aanvullende
  markering naast een vorm of label, nooit de enige.

### Checklist voor elke slide

```
☐ Uitsluitend geverifieerde tekst/achtergrondcombinaties gebruikt
☐ Broodtekst ≥ 24pt; titels 36–44pt (hero 48–64pt)
☐ Archivo + Atkinson (of Arial-fallback voor het hele deck)
☐ 0px hoeken; structuurlijnen en kaders als hiërarchie, niet als decoratie
☐ 60-30-10: balans per dia én ritme over het deck (max. 3 witte dia's achter elkaar)
☐ Kleur nooit als enige betekenisdrager
☐ Eén idee per slide; AE-titel + visueel bewijs
☐ Beweging is epistemisch (signaleren, opbouwen, continuïteit), nooit decoratief
☐ Alt-tekst op beeld en grafieken
```

> Deze checklist is de visuele aanvulling op de volledige validatie in
> [`validation.md`](validation.md). Bij twijfel: kies het eenvoudigste ontwerp
> dat de boodschap draagt (coherentieprincipe).
