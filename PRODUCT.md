# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Teachers** of the Creative Software Developer programme (MBO 4, Grafisch Lyceum Rotterdam) write lesson decks as Markdown (directly or through GLR Slide Studio in `/admin`) and present them live in class.
- **Students** (MBO 4, roughly 16–20) watch the decks projected in the classroom and look them up afterwards via the portal page to review lessons.

## Product Purpose

A Slides-as-Code monorepo: every lesson presentation lives as plain-text `slides.md` in one shared repository, rendered with Reveal.js and published as a static site. Success means teachers can produce and maintain didactically sound decks quickly, and students can find and re-read any lesson by period, module and subject.

## Positioning

Lessons as versioned plain text in one shared repo, with a visual editor (Studio) and agent tooling (MCP server, slide-builder skills) on top, instead of scattered PowerPoint files.

## Operating Context

- Decks are presented on classroom projectors; students review them later on laptops and phones.
- Source material (`.pptx`, `.pdf`, `.docx`) is staged locally in `input/` (gitignored for GDPR/copyright) and converted to `slides.md`.
- Folder hierarchy: `presentations/<cohort>/jaar-<n>/<vak>/module-<m>/<presentatie>/`. A school year has 4 modules over 2 periods (module 1–2 = period 1, 3–4 = period 2).
- Deployed via GitHub Actions; PDFs exported with DeckTape.

## Capabilities and Constraints

- Surfaces: the Reveal.js decks, the portal page (`dist/index.html`, filterable by period/module/subject, shareable via URL), and GLR Slide Studio (`/admin`).
- Shared assets in `shared/` (theme CSS, fonts, logo, plugins such as timer and colour wheel); vendored libs, offline-capable.
- Decks must be served over HTTP (markdown plugin fetches `slides.md`).
- Content language: Dutch.

## Brand Commitments

- Name: GLR CSD presentations / GLR Slide Studio; GLR logo at `shared/img/glr-logo.svg`.
- The current theme (`shared/css/glr-theme.css`, Space Grotesk + Hanken Grotesk) is the maintainer's own interpretation, not an official binding house style; it may evolve.

## Evidence on Hand

- Existing decks under `presentations/`; source documents in `input/` (local only, never publish).
- No testimonials, usage metrics or external claims exist; do not fabricate them.

## Product Principles

1. Content is plain text first; every visual feature must survive the Markdown round-trip.
2. Readable from the back of a classroom before anything else.
3. Simple language and clear structure serve students more than decoration.
4. One shared system across all decks, so teachers don't design per lesson.

## Accessibility & Inclusion

- WCAG 2.2 AA across decks, portal and Studio.
- Projector readability: large type, strong contrast, no meaning carried by subtle colour alone.
- Dyslexia-friendly: plain language (around B1), short lines, uncluttered layouts.
