# For Her — Design

A single-page surprise micro-site (web) made to make one person smile: her name in the hero, drifting rose petals, reasons cards that reveal on tap, and a sweet-note generator. Warm, soft, hand-written-letter feel — romantic but not tacky.

## Brand & Colors

CSS variables in `packages/web/src/web/styles.css`. Light-only (no dark mode) — the mood is warm daylight.

| Token | Value | Use |
|-------|-------|-----|
| background | #FFF7F3 (blush cream) | Page background |
| foreground | #3A2530 (deep plum-brown) | Primary text |
| primary | #D9486E (rose) | Buttons, accents, hearts |
| accent | #E9A23B (warm amber) | Secondary accent, underline strokes |
| card | #FFFFFFcc | Glass cards |
| muted-foreground | #8A6B76 | Secondary text |
| border | #F0D9DF | Hairlines |

Backgrounds: layered radial gradient mesh (rose → peach → cream) + subtle noise, drifting petals on top.

## Typography

- Display: **Cormorant Garamond** (600/700, italic for accents) — hero name, section titles.
- Body: **Poppins** (300/400/500) — paragraphs, buttons, UI.
- Handwriting accent: **Caveat** — note card text, signature.

Loaded from Google Fonts in `packages/web/index.html`.

## Pages & Sections

- **Web — Home** (`packages/web/src/web/pages/index.tsx`)
  1. `hero.tsx` — greeting, her name (personalizable via `?name=`), one-line note, scroll cue.
  2. `reasons.tsx` — 6 flip cards, "reasons you're my favorite".
  3. `note-generator.tsx` — button pulls a random sweet note from the API, typewriter reveal.
  4. `hearts.tsx` — click/tap anywhere spawns floating hearts (global layer).
  5. `closing.tsx` — final line + signature + name personalizer input.

## Key User Flows

1. Open link → petals drift in, name types out → scroll → flip reason cards → tap "ek aur note" for a fresh line → tap screen for hearts.
2. Sender personalizes: enter her name in the closing section → stored in `localStorage` + shareable `?name=` link copied.

## Architecture

- **API**: `notes.list` / `notes.random` oRPC procedures in `packages/web/src/api/routes/notes.ts`; hooks in `src/web/queries/notes.ts`.
- **Motion**: `motion` (Framer Motion) for staggered page-load reveals and card flips.
- No database, no auth — content is static server-side data.
