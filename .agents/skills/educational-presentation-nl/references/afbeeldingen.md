# Beeld-playbook - Foto's, iconen en visualisaties

## Inleiding

Deze gids helpt je het juiste beeld te kiezen, het correct te plaatsen en juridisch veilig te gebruiken. Kernregel: **elk beeld dient het leren** (Mayer's Coherentieprincipe). Als een beeld het leerdoel niet ondersteunt, verwijder het.

---

## 1. Keuzegids: welk beeldtype?

| Je wilt… | Gebruik | Vermijd |
|----------|---------|---------|
| Een concrete situatie of context tonen | Foto (stock of eigen) | Generieke clipart |
| Een abstract concept duiden | Icoon, metafoor-foto of diagram | Letterlijke, nietszeggende foto |
| Een proces of stappenreeks tonen | Diagram of iconenreeks | Één volgepropte afbeelding |
| Data communiceren | Grafiek (zie §6 in `SKILL.md`) | 3D-effecten, decoratie |
| Een emotie of hook creëren | Één full-bleed foto met scrim (`slide-hero-scrim`) | Collage van kleine plaatjes |
| Een abstract idee of metafoor in beeld brengen (maatwerk) | Brutalistische illustratie, gegenereerd met Gemini Chat (§8, preset 2) | Generieke clipart, gloeilampen, hersenen |
| Een fysiek prototype, voorwerp of apparaat tonen | Studiofoto via Gemini Chat (§8, preset 3) of eigen foto | Een nagemaakte interface met onleesbare tekst |

---

## 2. Stockfoto's kiezen: selectiecriteria

**✅ Wel**
- Relevant: het beeld illustreert direct het leerdoel
- Hoge resolutie (min. 1500 px breed voor een volledige slide)
- Consistente stijl: zelfde fotograaf/collectie, zelfde kleurgradatie
- Natuurlijk en geloofwaardig (geen geforceerde "corporate" scènes)
- Divers en inclusief: representatie passend bij het publiek
- Eén duidelijk onderwerp, rustige achtergrond
- Ruimte voor tekst (negatieve ruimte) indien nodig

**❌ Niet**
- Clichés: handdruk, gloeilamp, puzzelstukjes, generieke kantoorfoto's
- Clipart, watermerken of lage resolutie
- Decoratieve beelden zonder functie ("seductive details")
- Foto's vol tekst of logo's
- Sprekersfoto's ("talking heads") als instructie-element
- Herkenbare personen zonder model release (bij commercieel gebruik)

> **Mayer – Image-principe**: een statische foto van de spreker verbetert het leren niet en leidt vaak af. Gebruik het beeld voor de inhoud, niet voor de presentator.

---

## 3. Plaatsing & lay-out

- **Eén groot beeld** per slide verslaat meerdere kleine (geen collages)
- **Full-bleed met scrim** (`slide-hero-scrim`): standaard voor de hook (Gagné 1), Wat Is ↔ Wat Zou Kunnen Zijn-wendingen, casussen uit de praktijk en de transfer/New Bliss (Gagné 9). Laat de compositie een rustige zone vrij voor de tekst (§8)
- **Split-bleed** (`slide-split-bleed`): beeld over de volle hoogte aan één kant, bewering en 1–2 callouts aan de andere; de standaard voor Assertion-Evidence met foto- of illustratiebewijs
- **Ingekaderd** alleen voor instructie waarbij het beeld klein en onderdeel van een uitleg is
- **Blikrichting**: personen kijken naar de tekst, niet weg van de slide
- **Regel van derden**: plaats het onderwerp op een snijpunt
- **Crop op het onderwerp**; behoud altijd de beeldverhouding (nooit uitrekken)
- **Tekst op een foto** alleen met contrastrijke overlay (≥ 4,5:1)
- **Uitlijning (C.R.A.P.)**: lijn het beeld uit op het onzichtbare raster

---

## 4. Mayer's beeldprincipes toegepast

| Principe | Wat het betekent voor beelden |
|----------|-------------------------------|
| **Multimedia** | Woorden + beeld leren beter dan woorden alleen |
| **Coherentie** | Geen overbodige of decoratieve beelden |
| **Image** | Geen sprekersfoto als instructie (geen leerwinst) |
| **Ruimtelijke contiguïteit** | Labels en tekst direct naast het beeld |
| **Signalisering** | Highlight het relevante deel (pijl, kader, crop) |
| **Redundantie** | Beeld + vertelling, niet beeld + tekst + vertelling |

---

## 5. Toegankelijkheid (WCAG 2.1 AA)

- **Alt-tekst** op alle betekenisvolle afbeeldingen (beschrijf de functie, niet "afbeelding")
- **Decoratieve beelden** expliciet als decoratief markeren (lege alt)
- **Geen tekst in de afbeelding zelf** (onleesbaar voor schermlezers, niet vertaalbaar). Dat geldt ook voor gegenereerde beelden: elke prompt sluit af met de anti-tekstzin uit §8; Nederlandse labels staan als html of svg in de slide
- **Contrast** van tekst-op-beeld ≥ 4,5:1 (overlay toevoegen indien nodig)
- Betekenis nooit alleen via kleur overbrengen

---

## 6. Licenties & bronvermelding (TASL)

Gebruik het door Creative Commons aanbevolen **TASL**-framework:

- **T**itle - titel van het werk (indien aanwezig)
- **A**uthor - de maker (niet de website!)
- **S**ource - waar het vandaan komt (link)
- **L**icense - de licentienaam + versie (bv. CC BY 4.0)

### Licentieladder

| Licentie | Naamsvermelding | Bewerken | Delen onder zelfde licentie | Geschikt voor lesmateriaal |
|----------|-----------------|----------|-----------------------------|----------------------------|
| CC0 / Publiek domein | Nee | Ja | Nee | ✅ Ja |
| CC BY | Ja | Ja | Nee | ✅ Ja |
| CC BY-SA | Ja | Ja | Ja | ✅ Ja |
| CC BY-NC | Ja | Ja | Nee | ⚠️ Alleen niet-commercieel |
| CC BY-ND | Ja | Nee | Nee | ⚠️ Geen bewerkingen |

### Valkuilen
- Bronvermelding **niet** alleen in de alt-tekst of metadata zetten
- **Niet** de website crediteren i.p.v. de auteur
- De naam gebruiken die de auteur zelf kiest (ook pseudoniemen)
- Bij herkenbare personen: model release; geen zichtbare merken/logo's

---

## 7. Bronnen

**Foto's**
- unsplash.com - gratis, hoge kwaliteit (Unsplash-licentie)
- pexels.com - gratis (Pexels-licentie)
- pixabay.com - gratis (Pixabay-licentie)
- commons.wikimedia.org - publiek domein / CC
- openverse.org - zoekmachine voor CC-content

**Iconen**
- thenounproject.com
- flaticon.com
- iconoir.com

**Wetenschap & gezondheid**
- NIH Image Gallery
- CDC Public Health Image Library (PHIL)

---

## 8. Zelf beelden genereren met Gemini Chat (`VISUAL_PROMPTS.md`)

Er worden **geen betaalde beeld-API's** aangeroepen. De agent schrijft de prompts;
de gebruiker plakt ze handmatig in zijn Gemini Chat (vaste prijs) en slaat de
beelden op. Zo blijven de kosten nul en houdt de docent de regie over de beeldkeuze.

### 8.1 Werkproces

1. **Bedraad de bestanden** in `slides.md` met deterministische namen in de map `assets/` van het deck:
   `assets/NN-<rol>-<onderwerp>.png`. `NN` is het tweecijferige slidenummer; `<rol>` is `hook`, `split`, `context`, `invert`, `transfer` of `illustratie`; kebab-case, geen spaties of accenten. Voorbeelden: `assets/01-hook-checkout-wrijving.png`, `assets/04-split-mentaal-model.png`.
   Een ontbrekend bestand toont op de slide een blueprint-vlak met de naam; zodra het bestand bestaat, verdwijnt dat vanzelf.
2. **Maak of werk bij** `VISUAL_PROMPTS.md` in de presentatiemap (sjabloon: `reveal-slide-builder/templates/VISUAL_PROMPTS.md`). Het bestand begint met een `# `-kop, nooit met `---` of `<!-- frontmatter` (anders ziet de build het voor een deck aan). Bij een update blijven entries die de gebruiker op ☑ heeft gezet ongemoeid.
3. **Meld het aantal** aan de gebruiker: "N prompts klaar in `<pad>/VISUAL_PROMPTS.md`; plak ze in Gemini Chat en sla de beelden op onder de Save Target."

### 8.2 Wat elke entry bevat

| Veld | Inhoud |
|---|---|
| Slide # & bewering | Slidenummer en de Nederlandse AE-titel |
| Save Target | Exact relatief pad (`assets/01-hook-mars-habitat.png`) en verhouding: `16:9` voor `slide-hero-scrim`; `4:5` of `16:9` met onderwerp midden-rechts voor `slide-split-bleed` |
| Compositie & safe scrim zone | Expliciete kadrering zodat het onderwerp nooit botst met de tekst |
| Gemini Chat-prompt | Engels, in een codeblok, volgens een van de drie presets hieronder |
| Alt-tekst | De Nederlandse alt-tekst voor de slide |
| Gratis alternatief (optioneel) | 2–3 zoekopdrachten voor Unsplash, Pexels of Openverse en een TASL-herinnering, als echte documentaire fotografie ook past |

**Safe scrim zone per layout**

| Layout | Verhouding | Formulering in de prompt |
|---|---|---|
| `scrim-left` | 16:9 | "Compose the main focal subject in the right third of the 16:9 frame; keep the left 45% darker, uncluttered, low-frequency negative space for headline overlay." |
| `scrim-bottom` | 16:9 | "Place the subject in the upper 55% of the frame; keep the lower 40% darker, uncluttered negative space for headline overlay." |
| `scrim-card at-right` | 16:9 | "Keep the right 45% of the frame calm and uncluttered; the photo stays visible on the left." |
| `split-bleed` | 4:5 of 16:9 | "Weight the main subject center-right; no overlay is needed." |

### 8.3 Promptformule

Bouw elke prompt in deze volgorde:
**[Preset-stijl]** + **[Onderwerp en handeling]** + **[Compositie en safe zone]** + **[Licht en lens of vormtaal]** + **[Kleur]** + **[Anti-cliché]** + **[Anti-tekst-slotzin]**

### 8.4 De drie presets

**Preset 1 · Editorial / documentaire fotografie** (hooks, casussen, transfer)

```text
Editorial documentary photograph of [subject doing a specific action] in [real, specific setting]. Composition: 16:9 widescreen frame. [Safe zone sentence from 8.2.] Shot on a [28mm / 35mm / 85mm] lens at [f/2.0-f/4], [shallow / moderate] depth of field, [available window light / overcast daylight / single warm lamp], natural skin and material textures, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no light bulbs, no staged smiling teams. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Preset 2 · GLR Brutalist Conceptual Illustration** (abstracte begrippen, bewijsbeelden)

```text
Bold Swiss-brutalist editorial illustration of [concept as a single visual metaphor]. Flat geometric forms, thick crisp edges, strict grid, generous negative space, subtle paper grain, [4:5 portrait / 16:9] frame. Strict three-color palette: pitch black (#000000), crisp off-white (#F0F2F4), and vivid electric lime green (#8FE507), where the lime green is used only once, as the single focal signal on [the one element that matters]. [Safe zone sentence from 8.2.] No gradients, no 3D render, no generic clipart, no icon sets, no drop shadows. No color-palette swatches or hex codes rendered in the image. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

Kleurnamen gaan altijd samen met hun hexwaarde, en de regel over swatches staat vóór de slotzin; anders tekent Gemini soms kleurstroken of hexcodes in het beeld.

**Preset 3 · Studio-object / UI-metafoor** (prototypes, voorwerpen, apparaten)

```text
Crisp studio photograph of [physical prototype / tactile object / device] on [matte surface], seen from [angle]. Composition: [16:9 / 4:5] frame. [Safe zone sentence from 8.2.] Softbox key light from the left with a soft fill, hard clean shadow, 50mm macro lens at f/8, seamless off-white backdrop, tactile materials such as paper, aluminium and matte plastic, sharp focus across the object. Any screen is switched off or shows only an abstract blank glow, with no readable interface. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

### 8.5 Harde regel: geen tekst in het beeld

Elke prompt eindigt **woordelijk** met:

> `Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.`

Beeldmodellen maken van tekst snel een onleesbare brij, en tekst in het beeld is
niet bewerkbaar of vertaalbaar en onbereikbaar voor schermlezers. Alle Nederlandse
labels en callouts horen daarom als scherpe html of svg boven het beeld
(`.callout-tag`, svg-blueprints). De enige uitzondering is een authentiek fysiek
bord of document dat het onderwerp is; dan staat in de prompt precies welke tekst
dat is en waarom.

### 8.6 Uitgewerkt voorbeeld

> ### 01 · "Eén extra formulierveld kost je een op de vijf klanten"
> - **Save Target**: `assets/01-hook-checkout-wrijving.png` · 16:9
> - **Layout**: `slide-hero-scrim scrim-left` · **Preset**: 1
> - **Compositie & safe scrim zone**: onderwerp rechts; linker 45% rustig en donker.
> - **Alt-tekst**: Een vrouw kijkt 's avonds moe naar haar laptop.

```text
Editorial documentary photograph of a woman in her late twenties at a kitchen table late in the evening, looking tired and hesitant at an open laptop, one hand hovering above the keyboard. Composition: 16:9 widescreen frame. Compose the main focal subject in the right third of the 16:9 frame; keep the left 45% darker, uncluttered, low-frequency negative space for headline overlay. Shot on a 35mm lens at f/2.0, shallow depth of field, a single warm lamp plus cool screen glow on her face, natural skin texture, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no light bulbs, no staged smiling teams. The laptop screen faces away from the camera. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

> **Gratis alternatief**: zoek *tired woman laptop night*, *online shopping frustration*, *abandoned cart laptop* op Unsplash, Pexels of Openverse; noteer TASL.

### 8.7 Consistentie en bronvermelding

- **Eén preset per deck**, hooks en casussen in preset 1, abstracte bewijsbeelden in preset 2; meng twee presets nooit in één slide. Plak aan het begin van de Gemini-chat een korte stijlregel (staat in het sjabloon) en genereer het hele deck in dezelfde chat.
- Controleer elk resultaat op tekst, cijfers of logo's in het beeld; genereer anders opnieuw.
- Noem gegenereerde beelden op de bronnenslide: "Gegenereerd met Google Gemini, <datum>". Gebruik geen beelden van herkenbare bestaande personen.

---

## 9. Werkproces voor de agent

1. **Kies een beeldtype** per slide (§1)
2. **Zoek** een passend, relevant beeld (§7) met de selectiecriteria (§2), of kies een Gemini-beeld (§8)
3. **Check de licentie** en bepaal of bronvermelding nodig is (§6)
4. **Plaats** het beeld volgens de lay-outregels (§3)
5. **Voeg alt-tekst** toe en markeer decoratieve beelden (§5)
6. **Noteer de TASL-vermelding** op de slide of in de bronnenlijst
7. **Gegenereerde beelden**: bedraad de bestandsnamen, schrijf `VISUAL_PROMPTS.md` en meld het aantal prompts (§8)

---

## 10. Snelle checklist per afbeelding

```
☐ Draagt dit beeld bij aan het leerdoel? (anders: verwijderen)
☐ Hoge resolutie, geen watermerk, geen clipart
☐ Consistente stijl met de andere beelden
☐ Beeldverhouding behouden (niet uitgerekt)
☐ Geen tekst verwerkt in de afbeelding
☐ Alt-tekst toegevoegd (of als decoratief gemarkeerd)
☐ Licentie gecheckt + TASL-bronvermelding toegevoegd
☐ Gegenereerd beeld: entry in VISUAL_PROMPTS.md, prompt eindigt op de anti-tekstzin, safe zone klopt met de layout
```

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

Achtergrondafbeelding per slide: `<!-- .slide: class="slide-hero-scrim scrim-left" data-background-image="assets/01-hook-onderwerp.png" data-background-size="cover" -->`. Maak de foto niet donkerder met `data-background-opacity`; de scrim zorgt voor het contrast (≥ 4,5:1).
Een `data-placeholder` op de figure markeert een leeg beeldvak dat de Studio vult bij het invoegen van een afbeelding.

---

**Onthoud**: Het beste beeld is het beeld dat een concept onmiddellijk verduidelijkt zonder af te leiden. Minder beelden, beter gekozen, leren meer.
