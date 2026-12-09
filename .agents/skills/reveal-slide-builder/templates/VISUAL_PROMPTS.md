# Beeldprompts · Titel van de les

> Kopieer dit bestand naar de presentatiemap (naast `slides.md`) en vul het in.
> **Begin dit bestand nooit met `---` of `<!-- frontmatter`**: het zou dan voor een
> deck worden aangezien. De regels hieronder zijn de afspraken; de specificatie
> staat in `educational-presentation-nl/references/afbeeldingen.md` §8.

Er zijn **3 prompts klaar** voor Gemini Chat (vaste prijs, geen API-kosten).

## Zo werk je ermee

1. Open een nieuwe Gemini Chat voor dit deck. Plak eerst de **deckstijl** (zie onder) zodat alle beelden bij elkaar passen.
2. Plak per slide de prompt uit het codeblok. Vraag zo nodig om een variant; kies er één.
3. Sla het beeld op onder de **Save Target** (exact deze naam, in `assets/`). Zolang het bestand ontbreekt, toont de slide een blueprint-vlak met de bestandsnaam; zodra het er staat, verdwijnt dat vanzelf.
4. Zet het vinkje in de tabel. Controleer of er geen tekst, cijfers of logo's in het beeld staan; genereer anders opnieuw. Alle woorden staan in de slide zelf, niet in het beeld.

## Status

| # | Slide | Bestand | Verhouding | Preset | Klaar |
|---|---|---|---|---|---|
| 03 | Hook · bewering | `assets/03-hook-onderwerp.png` | 16:9 | 1 · Editorial | ☐ |
| 05 | Bewijs · bewering | `assets/05-split-bewijs.png` | 4:5 | 2 · Brutalistisch | ☐ |
| 20 | Transfer · vraag | `assets/20-transfer-onderwerp.png` | 16:9 | 1 · Editorial | ☐ |

## Deckstijl

Gekozen preset voor het hele deck: **1 · Editorial / documentaire fotografie** (hooks, cases, transfer) met **2 · GLR Brutalist Conceptual Illustration** voor abstracte bewijsbeelden. Meng binnen één slide nooit twee presets.

> Plak dit aan het begin van de chat: *We are making a consistent set of images for one slide deck. Keep the same visual language throughout: authentic, high-contrast, restrained, no stock-photo clichés. I will give you one image brief at a time. Never render text, letters, numbers or logos inside any image.*

De voorbeeldinvulling hieronder gaat over een les over wrijving in een webshop-checkout. Vervang de onderwerpen door die van je eigen les.

---

## 03 · Hook: "Eén extra formulierveld kost je een op de vijf klanten"

- **Layout**: `slide-hero-scrim scrim-left`
- **Save Target**: `assets/03-hook-onderwerp.png` · **16:9** (liefst 1920×1080 of groter)
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: onderwerp in het rechter derde van het kader; de linker 45% donkerder, rustig en zonder detail, voor de kop en de lede.
- **Alt-tekst voor de slide**: Een jonge vrouw kijkt 's avonds vermoeid naar een laptopscherm; haar hand hangt boven het toetsenbord.

```text
Editorial documentary photograph of a young woman in her late twenties sitting at a kitchen table late in the evening, looking tired and hesitant at an open laptop, one hand hovering above the keyboard as if about to give up. Composition: 16:9 widescreen frame. Place the main focal subject in the right third of the frame. Keep the left 45% of the frame darker, uncluttered, low-frequency negative space suitable for a headline overlay. Shot on a 35mm lens at f/2.0, shallow depth of field, available light from a single warm lamp plus cool screen glow on her face, natural skin texture, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no glowing brains, no handshakes in suits, no floating holograms, no staged smiling teams, no light bulbs. The laptop screen is turned away from the camera and shows nothing readable. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief** (echte documentaire foto): zoek op *tired woman laptop night kitchen*, *online shopping frustration laptop*, *abandoned shopping cart laptop* op Unsplash, Pexels of Openverse. Noteer **T**itle, **A**uthor, **S**ource en **L**icense (TASL) op de bronnenslide.

---

## 05 · Bewijs: "Het formulier is de plek waar klanten afhaken"

- **Layout**: `slide-split-bleed split-image-right split-60`
- **Save Target**: `assets/05-split-bewijs.png` · **4:5** (staand; het kader snijdt bij tot 768×720)
- **Preset**: 2 · GLR Brutalist Conceptual Illustration
- **Compositie & safe scrim zone**: geen scrim; het beeld staat naast de tekst. Houd het belangrijkste vlak in het midden-rechts van het kader en laat de linkerrand rustig, zodat het beeld bij het bijsnijden niets verliest.
- **Alt-tekst voor de slide**: Een zwarte trechter van rechthoeken die steeds smaller wordt; alleen de laatste opening is groen.

```text
Bold Swiss-brutalist editorial illustration of a funnel made of stacked flat rectangles that narrows step by step from top to bottom, symbolising customers dropping out of a checkout. Flat geometric forms, thick crisp edges, strict grid, generous negative space, subtle paper grain, 4:5 portrait frame. Strict three-color palette: pitch black (#000000), crisp off-white (#F0F2F4), and vivid electric lime green (#8FE507), where the lime green is used only once, as the single focal signal on the final narrow opening at the bottom. Compose the main structure slightly right of center and keep the left edge calm and uncluttered. No gradients, no 3D render, no generic clipart, no icon sets, no people, no drop shadows. No color-palette swatches or hex codes rendered in the image. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

---

## 20 · Transfer: "Wat verandert er als je dit in je eigen project toepast?"

- **Layout**: `slide-hero-scrim scrim-bottom`
- **Save Target**: `assets/20-transfer-onderwerp.png` · **16:9**
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: onderwerp in de bovenste 55% van het kader; de onderste 40% donker, rustig en zonder detail, voor de kop en de vraag.
- **Alt-tekst voor de slide**: Twee ontwerpers lopen samen een lichte werkruimte in, vol schetsen aan de wand.

```text
Editorial documentary photograph of two designers walking into a bright open studio, seen from behind and slightly from the side, wall full of paper sketches and prototypes ahead of them, a sense of starting something new. Composition: 16:9 widescreen frame. Place the main subjects and the bright wall in the upper 55% of the frame. Keep the lower 40% of the frame darker, uncluttered, low-frequency negative space suitable for a headline and a question overlay. Shot on a 28mm lens at f/4, natural daylight from tall windows, natural textures of concrete, paper and wood, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed. Avoid stock-photo cliches: no handshakes in suits, no glowing brains, no floating holograms, no light bulbs, no staged smiling teams. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief**: zoek op *design studio sketches wall*, *creative team workspace*, *prototype workshop* op Unsplash, Pexels of Openverse. Noteer TASL.

---

## Nieuwe entry toevoegen

Kopieer een blok hierboven en pas aan:

1. Slidenummer en bewering als kop (Nederlands, zoals op de slide).
2. Layout, Save Target (`assets/NN-<rol>-<onderwerp>.png`, `NN` = het slidenummer) en verhouding.
3. Compositie & safe scrim zone: bij `scrim-left` de linker 45% rustig; bij `scrim-bottom` de onderste 40%; bij `scrim-card at-right` de rechter 45%; bij `split-bleed` geen scrim.
4. Het prompt in het Engels, in een codeblok, **altijd eindigend** op: `Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.`
5. Werk de status en het aantal prompts bovenaan bij.
