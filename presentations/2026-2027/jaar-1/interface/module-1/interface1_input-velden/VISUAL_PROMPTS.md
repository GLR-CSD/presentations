# Beeldprompts · Input velden

> Dit bestand staat naast `slides.md`. **Begin het nooit met `---` of `<!-- frontmatter`**: het zou dan voor een
> deck worden aangezien. Specificatie: `educational-presentation-nl/references/afbeeldingen.md` §8.

Er zijn **5 prompts klaar** voor Gemini Chat (vaste prijs, geen API-kosten). Alleen de slides waar een foto of beeld het bewijs levert hebben een prompt: bij de andere slides is het bewijs al een diagram, een live demo of code.

## Zo werk je ermee

1. Open een nieuwe Gemini Chat voor dit deck. Plak eerst de **deckstijl** (zie onder) zodat alle beelden bij elkaar passen.
2. Plak per slide de prompt uit het codeblok. Vraag zo nodig om een variant; kies er één.
3. Kopieer het beeld en druk in de Studio (Afbeelding › Gemini-prompt) op Ctrl/Cmd+V, of sla het op onder de **Save Target** in `assets/`. Zolang het bestand ontbreekt, toont de slide een blueprint-vlak met de bestandsnaam.
4. Zet het vinkje in de tabel (☑). Controleer of er geen tekst, cijfers of logo's in het beeld staan; genereer anders opnieuw. Alle woorden staan in de slide zelf, niet in het beeld.

## Status

| # | Slide | Bestand | Verhouding | Preset | Klaar |
|---|---|---|---|---|---|
| 01 | Hook · Input velden: van een leeg formulier naar een pagina die live reageert | `assets/01-hook-formulier-invullen-telefoon.png` | 16:9 | 1 · Editorial | ☐ |
| 05 | Context · Een slordig formulier frustreert gebruikers en stuurt de verkeerde data door | `assets/05-context-afhaken-checkout-formulier.png` | 16:9 | 1 · Editorial | ☐ |
| 12 | Bewijs · Een los vakje is een klein doel; met een label klik je ook op de tekst | `assets/12-split-klein-vakje-groot-label.png` | 4:5 | 2 · Brutalistisch | ☐ |
| 24 | Context · Een zoekbalk die suggesties geeft terwijl je typt, reageert op elke toets | `assets/24-context-zoekbalk-live-suggesties.png` | 16:9 | 1 · Editorial | ☐ |
| 35 | Transfer · Welk formulier heeft jouw eigen project nodig, en welke input types horen daarbij? | `assets/35-transfer-eigen-project-formulier.png` | 16:9 | 1 · Editorial | ☐ |

## Deckstijl

Gekozen preset voor het hele deck: **1 · Editorial · Editorial / documentaire fotografie** voor de hook, de twee cases en de transfer (echte, onopgesmukte avond- en schemerfoto's: frustratie bij een formulier), met **2 · Brutalistisch · GLR Brutalist Conceptual Illustration** voor het ene abstracte bewijsbeeld (slide 12). Meng binnen één slide nooit twee presets. Op elke foto is een scherm afgewend of onleesbaar, zodat er nooit interface-tekst in het beeld staat.

> Plak dit aan het begin van de chat: *We are making a consistent set of images for one slide deck. Keep the same visual language throughout: authentic, high-contrast, restrained, no stock-photo clichés. I will give you one image brief at a time. Never render text, letters, numbers or logos inside any image.*

---

## 01 · Hook: "Input velden: van een leeg formulier naar een pagina die live reageert"

- **Layout**: `slide-hero-scrim scrim-left`
- **Save Target**: `assets/01-hook-formulier-invullen-telefoon.png` · **16:9** (liefst 1920×1080 of groter)
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: onderwerp in het rechter derde van het kader; de linker 45% donkerder, rustig en zonder detail, voor de kop en de lede.
- **Alt-tekst voor de slide**: Een jonge student staat bij een tramhalte in de schemering en kijkt gefrustreerd naar zijn telefoon.

```text
Editorial documentary photograph of a teenage vocational-school student standing at a tram stop at dusk, frowning at a smartphone held in both hands, a thumb hovering over the screen as if a form field just refused the input, soft blurred city lights behind. The phone screen faces away from the camera and shows nothing readable. Composition: 16:9 widescreen frame. Compose the main focal subject in the right third of the 16:9 frame; keep the left 45% darker, uncluttered, low-frequency negative space for headline overlay. Shot on a 35mm lens at f/2.0, shallow depth of field, available window light, natural skin and material textures, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no light bulbs, no staged smiling teams. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief** (echte foto): zoek op *frustrated teenager phone tram stop*, *person annoyed smartphone evening*, *mobile form frustration* op Unsplash, Pexels of Openverse. Noteer **T**itle, **A**uthor, **S**ource en **L**icense (TASL) op de bronnenslide.

---

## 05 · Context: "Een slordig formulier frustreert gebruikers en stuurt de verkeerde data door"

- **Layout**: `slide-hero-scrim scrim-card at-right`
- **Save Target**: `assets/05-context-afhaken-checkout-formulier.png` · **16:9** (liefst 1920×1080 of groter)
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: houd de rechter 45% van het kader rustig en zonder detail; de foto blijft links zichtbaar (bij `at-bottom`: de onderste 40%).
- **Alt-tekst voor de slide**: Een jonge man leunt gefrustreerd achterover bij zijn laptop; naast hem staat een half ingepakt pakket.

```text
Editorial documentary photograph of a young man seen from the side on the left half of the frame, leaning back from an open laptop at a cluttered desk at night with one hand over his mouth in frustration, a half-packed parcel and a coffee mug next to him. The laptop screen is turned away from the camera and shows only an abstract blank glow. Composition: 16:9 widescreen frame. Keep the right 45% of the frame calm and uncluttered; the photo stays visible on the left. Shot on a 35mm lens at f/2.0, shallow depth of field, available window light, natural skin and material textures, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no light bulbs, no staged smiling teams. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief** (echte foto): zoek op *frustrated man laptop night*, *abandoned online order laptop*, *online shopping frustration* op Unsplash, Pexels of Openverse. Noteer **T**itle, **A**uthor, **S**ource en **L**icense (TASL) op de bronnenslide.

---

## 12 · Bewijs: "Een los vakje is een klein doel; met een label klik je ook op de tekst"

- **Layout**: `slide-split-bleed split-image-right split-60`
- **Save Target**: `assets/12-split-klein-vakje-groot-label.png` · **4:5** (staand; het kader snijdt bij tot 768×720)
- **Preset**: 2 · GLR Brutalist Conceptual Illustration
- **Compositie & safe scrim zone**: geen scrim; het beeld staat naast de tekst. Houd het belangrijkste vlak midden-rechts en de linkerrand rustig, zodat bijsnijden niets verliest.
- **Alt-tekst voor de slide**: Een klein zwart vierkantje naast een lange balk; samen vormen ze één groot groen klikvlak.

```text
Bold Swiss-brutalist editorial illustration of a very small black square standing next to a long wide black bar with a thin gap between them, like a tiny checkbox beside its label, while one large lime-green rectangle sits behind both shapes and covers their whole combined area as the big clickable target. Composition: 4:5 portrait frame. Weight the main subject center-right; no overlay is needed. Flat geometric forms, thick crisp edges, strict grid, generous negative space, subtle paper grain. Strict three-color palette: pitch black (#000000), crisp off-white (#F0F2F4), and vivid electric lime green (#8FE507), where the lime green is used only once, as the single focal signal on the one element that matters. No gradients, no 3D render, no generic clipart, no icon sets, no drop shadows. No color-palette swatches or hex codes rendered in the image. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · zelf maken**: dit is een eenvoudige vorm (twee vlakken en één groot vlak erachter); je kunt hem ook zelf tekenen in Figma met de huisstijlkleuren zwart, wit en groen.

---

## 24 · Context: "Een zoekbalk die suggesties geeft terwijl je typt, reageert op elke toets"

- **Layout**: `slide-hero-scrim scrim-card at-right`
- **Save Target**: `assets/24-context-zoekbalk-live-suggesties.png` · **16:9** (liefst 1920×1080 of groter)
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: houd de rechter 45% van het kader rustig en zonder detail; de foto blijft links zichtbaar (bij `at-bottom`: de onderste 40%).
- **Alt-tekst voor de slide**: Handen typen snel op een laptoptoetsenbord in een schemerig café.

```text
Editorial documentary photograph of a pair of hands typing quickly on a laptop keyboard in a dim cafe, positioned on the left half of the frame, steaming coffee at the edge, soft bokeh lights of the street reflected in the window behind. The laptop screen is angled away from the camera so nothing on it is visible. Composition: 16:9 widescreen frame. Keep the right 45% of the frame calm and uncluttered; the photo stays visible on the left. Shot on a 35mm lens at f/2.0, shallow depth of field, available window light, natural skin and material textures, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no light bulbs, no staged smiling teams. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief** (echte foto): zoek op *hands typing laptop cafe*, *typing keyboard close up night*, *person searching laptop cafe* op Unsplash, Pexels of Openverse. Noteer **T**itle, **A**uthor, **S**ource en **L**icense (TASL) op de bronnenslide.

---

## 35 · Transfer: "Welk formulier heeft jouw eigen project nodig, en welke input types horen daarbij?"

- **Layout**: `slide-hero-scrim scrim-bottom`
- **Save Target**: `assets/35-transfer-eigen-project-formulier.png` · **16:9** (liefst 1920×1080 of groter)
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: onderwerp in de bovenste 55% van het kader; de onderste 40% donker, rustig en zonder detail, voor de kop en de vraag.
- **Alt-tekst voor de slide**: Twee studenten staan bij een muur vol schetsen en plannen voor hun eigen project.

```text
Editorial documentary photograph of two students seen from behind at a bright classroom wall covered with taped paper sketches and hand-drawn boxes, one of them pointing at a sketch while they plan their own project together. The sketches are abstract boxes and lines only, with no readable writing. Composition: 16:9 widescreen frame. Place the subject in the upper 55% of the frame; keep the lower 40% darker, uncluttered negative space for headline overlay. Shot on a 35mm lens at f/2.0, shallow depth of field, available window light, natural skin and material textures, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no light bulbs, no staged smiling teams. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief** (echte foto): zoek op *students planning wall sketches*, *design team sketches wall*, *prototype workshop paper wireframes* op Unsplash, Pexels of Openverse. Noteer **T**itle, **A**uthor, **S**ource en **L**icense (TASL) op de bronnenslide.
