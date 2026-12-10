# Beeldprompts · Van design naar issues, les 1

> De regels hieronder zijn de afspraken; de specificatie staat in
> `educational-presentation-nl/references/afbeeldingen.md` §8.

Er zijn **2 prompts klaar** voor Gemini Chat (vaste prijs, geen API-kosten). De hero op slide 01 (`assets/01-hook-ontwerp-eisen.png`) bestaat al en blijft staan.

## Zo werk je ermee

1. Open een nieuwe Gemini Chat voor dit deck. Plak eerst de **deckstijl** (zie onder) zodat de beelden bij elkaar passen.
2. Plak per slide de prompt uit het codeblok. Vraag zo nodig om een variant; kies er één.
3. Sla het beeld op onder de **Save Target** (exact deze naam, in `assets/`). Zolang het bestand ontbreekt, toont de slide een blueprint-vlak met de bestandsnaam; zodra het er staat, verdwijnt dat vanzelf.
4. Zet het vinkje in de tabel. Controleer of er geen tekst, cijfers of logo's in het beeld staan; genereer anders opnieuw. Alle woorden staan in de slide zelf, niet in het beeld.

## Status

| # | Slide | Bestand | Verhouding | Preset | Klaar |
|---|---|---|---|---|---|
| 04 | Casus · Buurtbieb | `assets/04-split-buurtbieb-ladder.png` | 4:5 | 1 · Editorial | ☐ |
| 20 | Brug · projectwerktijd | `assets/20-transfer-team-backlog.png` | 16:9 | 1 · Editorial | ☐ |

## Deckstijl

Gekozen preset voor het hele deck: **1 · Editorial / documentaire fotografie** (casus en brug). De bestaande hero op slide 01 is een brutalistische illustratie (preset 2); houd die op slide 01 en meng binnen één slide nooit twee presets.

> Plak dit aan het begin van de chat: *We are making a consistent set of images for one slide deck. Keep the same visual language throughout: authentic, high-contrast, restrained, no stock-photo clichés. I will give you one image brief at a time. Never render text, letters, numbers or logos inside any image.*

---

## 04 · Casus: "Buurtbieb: buren lenen spullen van elkaar"

- **Layout**: `slide-split-bleed split-image-left split-40`
- **Save Target**: `assets/04-split-buurtbieb-ladder.png` · **4:5** (staand; het kader snijdt bij tot 512×720)
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: geen scrim; het beeld staat naast de tekst. Houd de overdracht van de ladder in het midden-rechts van het kader en laat de linkerrand rustig, zodat het beeld bij het bijsnijden niets verliest.
- **Alt-tekst voor de slide**: Een buurman geeft een ladder over een tuinhek aan zijn buurvrouw.

```text
Editorial documentary photograph of a middle-aged man handing an aluminium ladder over a low garden fence to a smiling woman neighbour on a quiet residential street, early evening, a sense of everyday neighbourly sharing. Composition: 4:5 portrait frame. Place the hands and the ladder in the middle-right of the frame, keep the left edge calm and uncluttered, with soft out-of-focus hedges and brick facades. Shot on a 35mm lens at f/2.8, shallow depth of field, warm low sunlight from the side, natural skin and metal textures, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no handshakes in suits, no staged smiling teams, no glowing icons, no floating holograms, no light bulbs. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief** (echte documentaire foto): zoek op *neighbours sharing ladder fence*, *borrowing tools neighbour*, *community tool library* op Unsplash, Pexels of Openverse. Noteer **T**itle, **A**uthor, **S**ource en **L**icense (TASL) op de bronnenslide.

---

## 20 · Brug: "Een eis is testbaar en heeft een bron, een taartpunt heeft scherm, PHP en tabel"

- **Layout**: `slide-hero-scrim scrim-bottom`
- **Save Target**: `assets/20-transfer-team-backlog.png` · **16:9** (liefst 1920×1080 of groter)
- **Preset**: 1 · Editorial / documentaire fotografie
- **Compositie & safe scrim zone**: onderwerp in de bovenste 40% van het kader; de onderste 55% donker, rustig en zonder detail. Op deze dia staan kop, drie acties en een regel; die beginnen op ongeveer 40% van de hoogte, dus de donkere zone is groter dan de standaard 40%.
- **Alt-tekst voor de slide**: Een studententeam staat rond een muur vol geordende kaartjes en post-its en overlegt over de volgorde.

```text
Editorial documentary photograph of four students standing in front of a wall covered with neatly arranged paper cards and sticky notes, one pointing at a card while the others discuss, laptops open on a table in the foreground, a bright open school workspace. Composition: 16:9 widescreen frame. Place the main subjects and the wall in the upper 40% of the frame. Keep the lower 55% of the frame darker, uncluttered, low-frequency negative space suitable for a headline and a short list overlay. Shot on a 28mm lens at f/4, natural daylight from tall windows, natural textures of paper, wood and concrete, subtle film grain, high-contrast editorial color grade with deep blacks. Candid, unposed, authentic. Avoid stock-photo cliches: no handshakes in suits, no glowing brains, no floating holograms, no light bulbs, no staged smiling teams. The cards and sticky notes show nothing readable and the laptop screens are turned away from the camera. Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.
```

**Optioneel · gratis alternatief**: zoek op *students sticky notes wall*, *team planning board workshop*, *kanban wall team* op Unsplash, Pexels of Openverse. Noteer TASL.

---

## Nieuwe entry toevoegen

Kopieer een blok hierboven en pas aan:

1. Slidenummer en bewering als kop (Nederlands, zoals op de slide).
2. Layout, Save Target (`assets/NN-<rol>-<onderwerp>.png`, `NN` = het slidenummer) en verhouding.
3. Compositie & safe scrim zone: bij `scrim-left` de linker 45% rustig; bij `scrim-bottom` de onderste 40%; bij `scrim-card at-right` de rechter 45%; bij `split-bleed` geen scrim.
4. Het prompt in het Engels, in een codeblok, **altijd eindigend** op: `Do not include any text, letters, numbers, labels, UI words, or watermarks inside the image.`
5. Werk de status en het aantal prompts bovenaan bij.
