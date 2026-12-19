---
name: GLR CSD Lespresentaties
description: Lessen als proefvellen — zwart-wit drukproef met GLR-groen als markeerinkt
colors:
  sheet: "#FFFFFF"
  stock: "#F0F2F4"
  key: "#000000"
  key-soft: "#444444"
  key-mute: "#666666"
  rule: "#E0E0E0"
  film: "#000000"
  film-soft: "#1A1A1A"
  mark: "#8FE507"
  mark-wash: "#E9F9C7"
  ui-canvas: "#E9E8E4"
  ui-panel: "#FFFFFF"
  ui-border: "#C9C8C4"
  ui-muted: "#595959"
  ui-blue: "#002BFF"
typography:
  display:
    fontFamily: "Archivo, Arial Black, system-ui, sans-serif"
    fontSize: "84px"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Archivo, Arial Black, system-ui, sans-serif"
    fontSize: "52px"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Archivo, Arial Black, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Atkinson Hyperlegible Next, Helvetica Neue, Arial, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "0em"
  label:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
rounded:
  paper: "0px"
  field: "5px"
  control: "6px"
  panel: "8px"
  modal: "14px"
spacing:
  sheet-top: "44px"
  sheet-side: "69px"
  sheet-foot: "74px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "22px"
  xl: "26px"
  xxl: "34px"
components:
  card:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.key-soft}"
    rounded: "{rounded.paper}"
    padding: "20px 20px 18px"
  card-accent:
    backgroundColor: "{colors.key}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.paper}"
    padding: "20px 20px 18px"
  card-quiz-revealed:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.key}"
    rounded: "{rounded.paper}"
    padding: "20px 20px 18px"
  defbox:
    backgroundColor: "{colors.stock}"
    textColor: "{colors.key}"
    rounded: "{rounded.paper}"
    padding: "26px 30px"
  pill:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.key}"
    rounded: "{rounded.paper}"
    padding: "6px 12px"
  pill-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.key}"
    rounded: "{rounded.paper}"
    padding: "6px 12px"
  studio-button-primary:
    backgroundColor: "{colors.mark}"
    textColor: "{colors.key}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  portal-field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.key}"
    rounded: "{rounded.paper}"
    padding: "10px 44px"
    height: "46px"
---

# Design System: GLR CSD Lespresentaties

## Overview

**Creative North Star: "De Drukproef"**

Every lesson is a press proof pulled from its source. A sheet does not pretend to be a website: it shows its production truth — where the deck lives in the repository, which page you are on, which version you are reading — and the teacher marks it up live in proof-correction ink. The students see the same sheet the teacher is marking, projected at the back of the room.

The world is made of two materials only. Paper: white bond (Sheet), Key-black type, hairlines, crop marks and a mono imprint line at the foot. Ink: GLR green #8FE507, reserved for one single job — what we are looking at now (the highlight, the current fragment, the focus ring, the current row in a timeline, the teacher's pen). When a slide has to shout, it does not get colour; it becomes the film negative: black ground, white type, cards in #1A1A1A. Type is set in Archivo for display, Atkinson Hyperlegible Next for reading, Atkinson Hyperlegible Mono for the machinery (imprint, kickers, code, labels).

It refuses the lime-accent tech deck and the file tree with pill buttons. There is no secondary palette, no gradient furniture and no decorative motion. The portal and GLR Slide Studio inherit the same ink on a grey desk: the editor is chrome around the sheet, never a different brand. Identity comes from the GLR logo (logo-green on paper, logo-white on film) and the green mark, not from extra hues.

**Key Characteristics:**
- White sheet, black key line, green mark — three colours, no fourth.
- Square paper (0px radius) and hairline structure; the only "shadow" on the sheet is a printed rule.
- Drukproef furniture: 22px crop marks at 14px inset, mono imprint bar with deck path, page and version.
- Green is a surface, never type on paper; black-on-green reads at 13.4:1.
- Dark slides are film negatives of the same layout, not a separate theme.
- Motion is epistemic: spotlight, drawn cause-effect paths, misvatting → correctie. Nothing decorative.

## Colors

A two-material palette: paper and ink, with film as the inverted stock; the single accent is the house green doing one job.

### Primary

- **Key Black** (#000000): all type, rules, borders, the top rule of every card, the topbar of Studio, code ground. 21:1 on Sheet.
- **GLR Green / Mark** (#8FE507): marking ink only — text highlights, the active fragment, focus rings, current timeline row, quiz reveal. Always with black type on it (13.4:1); on film it may be type itself. Never type on white (1.6:1).
- **Mark Wash** (#E9F9C7): the quietest green, only behind inline code in a heading and portal chip hover. It is a trace of the pen, not a background colour.

### Neutral

- **Sheet** (#FFFFFF): the slide ground, the portal's content surface, Studio panels.
- **Stock** (#F0F2F4): the portal page ground and every subtle panel on the sheet (cards, definition blocks, callouts, blockquote, harm cards).
- **Key Soft** (#444444): running body copy on paper.
- **Key Mute** (#666666): ledes, captions, footers and secondary lines; 5.7:1 on Sheet is the floor, never lighter.
- **Rule** (#E0E0E0): hairlines between rows and above footers. Structural edges use Key Black, not the hairline.
- **Film** (#000000) and **Film Soft** (#1A1A1A): the inverted slide ground and the cards that sit on it; code blocks always live on film.
- **Studio desk** — Ui Canvas #E9E8E4, Ui Panel #FFFFFF, Ui Border #C9C8C4, Ui Muted #595959: the editor chrome, deliberately greyer and softer than the sheet so the preview stays the brightest object. Ui Blue #002BFF is the editor's signal for raw inline HTML that cannot be edited as a block (dashed underline).

### Named Rules

**The One Job Rule.** Green answers exactly one question: *what are we looking at now?* If a green element is not the current thing, it is the wrong colour — status, decoration, branding and "nice accent" are not jobs.

**The No Green Type Rule.** On paper, green is a surface: it may sit behind black type or be a rule/kader, never be type itself. On film the pair inverts (green type on black is 13.4:1). Never lighten the mute grey past #666 on white.

## Typography

**Display Font:** Archivo (variable, weight 100–900, width 62–125%), fallback Arial Black — the wide, heavy stand-in for glr.nl's Sequel 100 Black. **Body Font:** Atkinson Hyperlegible Next, chosen for dyslexia-friendly letterforms before style. **Label-Mono Font:** Atkinson Hyperlegible Mono for anything that behaves like machine output: kickers, imprints, footers, code, table heads, step chips.

### Hierarchy

- **Display** (Archivo 800, 84px/1.02, tracking −0.015em): the title slide and section openers; the `lp` layout uses 72px/1.05 at −0.03em. One per sheet.
- **Headline** (Archivo 800, 52px; `.title--sm`, h2 and split-bleed titles 46px; `lp` h2 50px): the statement of the slide, read from the back row. Max width 1080px.
- **Title** (Archivo 700, 28px; h4 22px; card h3 22px; focus card 34px): block and card headings, never a second headline.
- **Body** (Atkinson Next 400, 24px/1.35; lede 26px/1.25; `.small` 19px; card copy 17px): the reading layer. Base deck size is 24px on the 1280×720 canvas.
- **Label** (Mono 600, 15px/1.2, tracking 0.08–0.10em; uppercase for rubrieken, table heads and terminal bars; footer 14px; imprint 13px lowercase; card label 14px): rubrieken, imprint, table heads and terminal bars. The kicker sits above every opening headline.

**The Back Row Rule.** Inside a deck, body copy never drops below 17px at the 1280×720 canvas (base 24px). If content does not fit at that size, the content is cut, not the type.

**The Measure Rule.** Running text stops at 1000px; a headline stops at 1080px. Longer lines are a layout bug, not a density choice.

## Layout

Fixed 1280×720 canvas, `margin: 0`, reveal.js `display: 'flex'`, `center: false`, scale 0.2–1.6 — the browser scales the sheet to the projector, so all values are canvas pixels. Every sheet has the same frame: 44px top, 69px sides, 74px foot (padding `44px 69px 74px`); the foot leaves room for the fixed imprint strip (7px 22px). Crop marks sit at 14px inset with 22px arms and hide on stacks and full-bleed slides.

The default composition is a single left-aligned column; rhythm comes from 26px between blocks, 20px between rows, 16–18px inside card grids and 34px between `.row` columns. Full-bleed photography (`.slide-hero-scrim`, `.bleed`) puts the image under a left or bottom scrim and keeps text in a 46% column or a 560px panel; split-bleed keeps the image against three edges and gives the text side the mirrored proof margins (50/50, 60/40 or 40/60). Dark slides keep the identical frame.

The portal uses a 1040px column with 16px page padding, rising to 24px at 600px; its sticky finder is the only pinned element. Breakpoints are 600px (masthead grows, subtitle appears) and 900px (filters unfold, search takes 320px). Touch targets are at least 44px. Studio is a fixed three-pane application: 230px sorter, fluid centre, 320px inspector, between a 52px topbar and a 26px status bar; the centre splits 1fr/1fr into Markdown and preview, with the preview locked to 16:9.

**The Proof-Margin Rule.** Nothing is allowed to touch the sheet edge except a deliberate full bleed. Text, crop marks and footer all respect the 44/69/74 frame; a slide that needs more room gets less content.

## Elevation & Depth

Paper is flat. Slides carry no `box-shadow`; depth is tonal (Sheet → Stock → Film Soft → Film) and structural (1px Key borders, 6px top rules, 10px left rules). That is why the terminal window, figures, cards and code blocks all end at radius 0 without any lift — the sheet is a printed object, not a stack of cards.

Only the chrome lifts, and only to sit above other chrome:
- Studio dropdowns/menus: `0 12px 32px rgba(17,17,17,.18)`
- Studio tooltip: `0 8px 24px rgba(17,17,17,.3)`
- Studio preview stage: `0 8px 32px rgba(17,17,17,.22)`
- Studio modal: `0 32px 80px rgba(0,0,0,.4)`
- Portal "more" popover: hard offset `4px 4px 0 #000` (print-plate shadow, no blur)

Focus is shown as ink, never as glow: 3px solid Mark at 3px offset inside a deck; 4px Mark plus a `0 0 0 2px` black outer ring on portal controls; 3px Key on green buttons.

**Known drift.** The Studio auth gate still draws a legacy magenta focus glow (`0 0 0 3px rgba(230,0,126,.25)`) and the auth buttons hover to a dark olive (`#35560a`); these predate the Drukproef layer and should be migrated to Mark + Key, not copied into new work.

**The Flat Paper Rule.** If an element on a slide casts a shadow, it is not part of this world. A shadow may only appear on editor chrome that floats over other chrome.

## Shapes

Square is the default and the statement: cards, figures, code, terminal windows, pills, definition blocks, swatches and scrim panels all use `border-radius: 0`. Corners read as cut sheet, which is what makes the crop marks legible as printing furniture rather than decoration.

Borders carry the structure: 1px Key on interactive/structural surfaces, 1px Rule on quiet dividers; cards get a 6px Key top rule, an alert card a 10px Mark top rule, a definition block a 10px Key left rule, a blockquote 8px, a code block 6px Mark, a scrim panel 4px Mark. The list marker and kicker marker are the GLR chevron, drawn with `clip-path: polygon(30% 0,0 14%,48% 67%,0 81%,30% 100%,100% 48%)` in Mark (11×20px in lists, 9×17px in kickers).

Editor chrome is the exception: 8px panels, 6px controls, 5px fields, 4px thumbnails, 999px for the mode switch, 14px for the modal shell. Never carry those radii onto the sheet.

**The Cut-Sheet Rule.** Every paper element is square. A rounded corner on a slide means an editor component leaked into the deck.

## Components

**Kicker.** Character: the rubriek line of a proof. Mono 600, 15px, uppercase, 0.10em tracking, Key Soft, with a 9×17px green chevron before it; on film the text turns white while the chevron stays Mark. Sits above every opening headline, never inside body copy.

**Sheet card / `.glr-card`.** Character: a pasted index card on the proof. Stock fill, 1px Key border with a 6px Key top rule, no radius, 20px padding; label mono 14px Key Mute, h3 22px Archivo, body 17px Key Soft. Hover is not used on slides (the sheet is not clickable); the accent variant is a Key-black card with white type, and on film it flips to white with Key type.

**Quiz card (`.glr-card--accent.fragment.custom`).** Character: the teacher's answer, hidden under the same paper. Before the click it is indistinguishable from a normal card (Stock, Key border, Key h3); on `visible` it becomes Mark with black type and a mono "✓ goed" in the top-right. Meaning never rests on colour alone.

**Definition block (`.defbox`).** Character: the margin note that frames a term. Stock, 10px Key left rule, 26px/30px padding, 28px Key text, mono 14px label in Key Soft.

**Callout.** Character: one marked passage beside the text. 18px/1fr grid with 20px gap, an 11×20px Mark chevron marker at the top, h3 23px, explanation 20px Key Mute; on film the copy lightens to #A1A1AA.

**Numbered row (`.listrow`).** Character: the steps of the exercise, numbered like a plate. 66px/1fr grid, 20px gap, 1px Rule top divider (first row none), the number in Archivo 30px on a Mark block (`padding: 2px 8px`, forced black type), h3 25px, copy 20px Key Mute. `.rows--tight` compresses to 12px/22px/18px.

**Highlight (`.highlight`, `.lp-mark`, `mark`).** Character: the teacher's green pen, drawn left to right. Mark fill, black type, 0.22em horizontal padding, no radius; on a present slide it wipes in over 0.5s with `cubic-bezier(.2,.7,.2,1)` after 0.2s, and is static under `prefers-reduced-motion`.

**Terminal window.** Character: the film negative of a code editor. Film ground, 1px Key border, no radius or shadow; a Film Soft bar with mono 13px uppercase #bbb, three 10px square dots (the third Mark), then code in Mono 20px/1.5 white on film with a 6px Mark left rule. Syntax colours are tuned to ≥7:1 on black; inactive lines dim only to 0.62.

**Footer + imprint.** Character: the production line of the proof. Footer: mono 14px uppercase 0.08em Key Mute above a 1px Rule, page number in Key Mute at weight 700, stacked with `margin-top: auto`. Imprint: fixed strip (7px 22px), mono 13px, `rgba(255,255,255,.92)` with a 1px Rule top, a 22px logo, deck path at left and page/version at right in Key 600; on dark slides it inverts to `rgba(0,0,0,.85)` with white page number. Hidden in print and PDF export.

**Pill.** Character: a stamped label, not a button. Mark fill, black type, Archivo 700 15px uppercase 0.06em, 6px 12px padding, radius 0; the ghost variant is transparent with a 2px Key border and Key type. On film the pill turns white with Key type; the ghost turns white-outlined.

**Portal leaf.** Character: the lesson as a catalogue slip. White sheet, 1px Rule border with a 10px Key left rule, 14px/16px padding, title 18px Archivo 700 with Mark `<mark>` search hits, actions at 44px height with a square 1px Key border that fills Mark on hover. Teacher-only actions ("Bewerken in Studio") appear only when `html.is-teacher` is set.

**Studio chrome.** Character: the grey desk under the proof. Black 52px topbar with white type and a 12px Mark dot; primary buttons Mark with Key type at 6px radius; tool buttons 5px radius in Ui Canvas that turn Mark when active. Panel heads are 10–12px uppercase: the preview label in mono 12px, toolbar group heads in Archivo 700 Key, menu and inspector labels in Ui Muted at 0.08em. Preview stays 16:9 with a 4px radius and the only large shadow in the system.

## Do's and Don'ts

### Do:

- **Do** let green mean one thing: the current highlight, active fragment, focus ring, current row or revealed answer (Mark #8FE507).
- **Do** pair green only with black type on paper (13.4:1) or green type on film; keep the darkest body grey at #666 on white (5.7:1).
- **Do** keep body copy at 24px base and never below 17px at 1280×720, with running text capped at 1000px and headlines at 1080px.
- **Do** keep every paper element at 0px radius and build structure from 1px #000 / #E0E0E0 rules, a 6px card top rule and 10px accent rules.
- **Do** give every non-bleed sheet the 44px/69px/74px frame, 22px crop marks at 14px inset, and the deck its fixed mono imprint (path · page · version).
- **Do** invert a slide by switching the stock, not the brand: Film #000 ground, Film Soft #1A1A1A cards, white type.
- **Do** animate only for cognition — spotlight, drawn paths, strike-replace, step reveals — with `cubic-bezier(.22,1,.36,1)` and a full `prefers-reduced-motion` fallback.

### Don't:

- **Don't** use GLR green as a text colour on white (1.6:1) or as decoration, status colour or second brand accent.
- **Don't** add shadows, gradients, blurs or rounded corners to the sheet; scrims exist only to keep white type legible over photography.
- **Don't** introduce a per-deck palette or new tokens in a presentation folder — colours, fonts and radii live in `shared/css/glr-tokens.css`.
- **Don't** signal correctness or state by colour alone; quiz cards also print "✓ goed", active steps also carry the Mark block.
- **Don't** use decorative slide transitions or looping motion; reveal uses `transition: 'slide'` and `backgroundTransition: 'fade'`, and the imprint is static.
- **Don't** shrink type below the back-row floor to fit content, and don't push card copy below 17px.
