# Somi Design Decisions

Compact reference for colours, type, layout, and component tokens.
Source of truth for Claude sessions — read this instead of re-reading the full Design Reference artifact.

Artifact: https://claude.ai/code/artifact/f4318f6d-29eb-4b88-a47d-ff7913735fdf

---

## Colours

### Brand tokens (CSS custom properties)
```css
--color-red:    #B1302D
--color-ink:    #110E0C
--color-chalk:  #F7F4F0
--color-ground: #EFE3DE
--color-yellow: #F0CE31
--color-teal:   #63A4AF
--color-orange: #CA5D08
```

**Main colours** (Dec 2026, owner's request): teal, red, and chalk/ground. Yellow is kept for the hero's accent words and the "ternura radical" moment only. Olive was removed from the palette and the Studio's colour list; anything saved as olive now shows teal.

### Section rhythm
| Section    | Background | Foreground | Contrast |
|------------|-----------|------------|----------|
| Hero       | #B1302D   | #EFE3DE    | 5.75 : 1 |
| Ethos      | #EFE3DE   | #110E0C    | 15.31 : 1 |
| Activities | #EFE3DE   | #110E0C    | 15.31 : 1 |
| Join       | #F0CE31   | #110E0C    | 12.43 : 1 |
| Residency  | #63A4AF (heading band) → #EFE3DE (body) | #110E0C | 6.83 : 1 heading |
| About      | #EFE3DE   | #110E0C    | 15.31 : 1 |
| Footer     | #B1302D   | #F7F4F0    | 5.75 : 1 (AAA large, AA small), same as the hero |

### Decorative pairings (no text contrast rules)
- Orange on ground — botanical ornament, section dividers
- Yellow on red — hero ornament (4.08 : 1, decorative only)
- Red on yellow — Join section ornament (4.08 : 1, decorative only)
- Yellow sun on ground — needs orange stroke border to separate; on red reads freely

---

## Typography

**Font:** Lexend (Google Fonts) — weights 300, 400, 500, 600, 700

### Type scale
| Role         | Size (clamp)                              | Weight | lh   | ls        | Other           |
|-------------|-------------------------------------------|--------|------|-----------|-----------------|
| H1 / Hero   | `min(clamp(1.75rem, 1.25rem + 2.5vw, 3.25rem), 6svh)` (28–52 px, capped by screen height) | 700 | 1.08 | −0.02em | `text-wrap: pretty`, so lines fill the full width |
| H2 / Section | `clamp(1.75rem, 1.5rem + 1.3vw, 2.125rem)` (28–34 px) | 500 | 1.2 | −0.015em | |
| H3 / Subsection | `clamp(1.25rem, 1.15rem + 0.52vw, 1.44rem)` (20–23 px) | 500 | 1.35 | — | |
| Body        | `clamp(1rem, 0.95rem + 0.26vw, 1.125rem)` (16–18 px) | 400 | 1.65 | — | max-width 58ch |
| Label       | 0.6875rem (11 px)                         | 700    | —    | 0.12em    | uppercase |

### Spacing scale
`1 / 1.25 / 1.75 / 3 / 6 rem`

| Context               | Value                 |
|----------------------|-----------------------|
| After H1             | `margin-bottom: 3rem` |
| After H2             | `margin-bottom: 1.75rem` |
| After H3             | `margin-bottom: 1rem` |
| Between paragraphs   | `margin-bottom: 1.25rem` |
| Section bottom pad (open) | `clamp(1.5rem, 1rem + 2vw, 2.5rem)` (24–40 px; was 6rem, then 4rem) |
| Section heading bar | `padding-block: clamp(1rem, 0.75rem + 1vw, 1.5rem)` (16–24 px) |
| Layout item gap      | `gap: 1.75–3rem`      |

---

## Hero section and news banner (first screen)

Hero and news banner fill exactly one screen below the sticky nav (`.first-screen`, `min-height: calc(100svh - var(--nav-height))`), with the banner on the bottom edge, visible without scrolling on every device. `svh` keeps it above mobile browser bars.

- **No empty bands:** padding (`clamp(1rem, 6svh, 5rem)`), the gap between text and pictures (`clamp(1rem, 4svh, 3rem)`), the H1 (`clamp(1.5rem, min(1.25rem + 2.5vw, 6.5svh), 4rem)`, 24–64 px) and the lede (`clamp(1rem, 0.5rem + 1.2svh, 1.25rem)`) all grow with the screen height. Short screens shrink everything instead of pushing the banner down.
- **Verified** in Chromium: the banner's bottom edge lands exactly on the bottom of the screen at 375×667, 360×640, 360×740, 390×844, 412×915, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080 and 844×390 landscape, with the banner on and off.
- **Lede limit:** this only holds for a lede up to ~250 characters. The Studio warns above that per language. A longer lede grows the hero (nothing is cut off) and pushes the banner below the fold on phones.
- **Layout:** one column on every screen. Subtitle label, H1 across the full width, lede (max 70ch), then (from 768px) the picture strip.
- **Phones (under 768px):** the hero holds only text, centred in the height, with a bigger H1 (`clamp(1.75rem, min(1rem + 5vw, 7svh), 3rem)`, 28–48 px) and lede (`clamp(1.0625rem, 0.5rem + 1.8svh, 1.3125rem)`). Hero and news banner make the first screen. The hero's pictures follow the banner as a **second screen** (`.hero-screen`): one screen tall below the nav, in the hero's colours (red by default), the same drifting strip with tiles 85% of the screen wide and as tall as the screen allows. Hidden from 768px.
- **Heading accent:** words the owner wraps in `*asterisks*` in the Studio use the NEWS sticker lettering: Lexend 800, uppercase, 0.06em tracking, 0.85em, banner yellow `#f0ce31` on the red hero (4.08 : 1: AA large, short of AAA; the H1 is always large and bold). Chosen to tie the hero to the NEWS banner.
- **Background mark:** the Somi wordmark, outlined only (2px line, `vector-effect: non-scaling-stroke`), under the content, in the text colour. Phones: upright along the right side (reading bottom to top, `<Logo vertical />`), 80% of the hero's height, partly off the right edge, 30% opacity. From 768px: lying across the whole hero, centred, 112% of its width, 22% opacity.
- **Desktop layout (from 768px):** strip `clamp(11rem, 34svh, 22rem)` tall (176–352 px), low in the hero: leftover height is shared equally above the text and between text and strip (`margin-top: auto` on both), padding at least `clamp(1.5rem, 6svh, 5rem)`. The strip runs edge to edge across the whole hero (container units, so never under the scrollbar). It still shrinks if the text needs room.
- **Picture treatment:** all pictures share a light warm filter (`saturate(0.8) sepia(0.14) contrast(1.06)`), dropped on hover. No sparkles, no edge fade (both tried and dropped). Tiles 0.75rem apart.
- **Subtitle:** a small uppercase label (0.75rem, 600, 0.12em) above the H1, inside the same `<hgroup>`. It replaced the old tagline.
- **Picture strip** (`HeroCarousel.astro`): 4:3 tiles as tall as the space left (see above), 0.75rem apart (margin, not gap), 0.5rem radius, `object-fit: cover`. Pictures load lazily, so only the strip shown at the current width (hero strip or phone screen) fetches them. A continuous carousel: the row drifts right to left in an endless loop at ~40 px/s. The script repeats the pictures until one set covers the strip, then doubles it, so the loop is seamless with any number of pictures (even one). Copies are `aria-hidden` with empty alt. A round pause button, ink on chalk, sits bottom right; the row also pauses on hover and keyboard focus. Reduced motion: no drift and no copies, and the row can be scrolled by hand. Without pictures, the static illustration shows.
- **News banner:** `min-height: clamp(3.5rem, 8svh, 4.5rem)`, text `clamp(1rem, 0.95rem + 0.4vw, 1.25rem)`. Ink on yellow (12.43 : 1), with faint diagonal white stripes (14% alpha) for texture.
  - **Label:** a tilted (−3°) pill sticker, ink on chalk (AAA), with a 3px offset red shadow and a "live" dot that pulses (1.6s). Always chalk, whatever colours the Studio sets, so it stays the most visible element. Size `clamp(0.8125rem, 0.75rem + 0.35vw, 1rem)`.
  - **Separator:** a red four-point sparkle between repeats of the scrolling text, spinning once every 6s. Red on yellow is 4.08 : 1, decorative only.
  - **Reduced motion:** no scrolling, pulse or spin, and the sparkle is hidden.
- **No pause button on the news banner** (owner's call). It still stops on hover and keyboard focus, and doesn't move at all under reduced motion.
- **News link:** same colour and font as the banner text, weight 600, underlined (1px → 2px on hover). No arrow. Fixed at the right, so it never moves. The scrolling text fades in and out at the edges (mask).

## Sections below the first screen

- **Fold** (`SectionFold.astro`, native `<details>`): every section opens and closes. Closed by default, except Upcoming events, which starts open; only the H2 shows, in a bar with a +/− icon on the right. No rules between sections (dropped as too strict): background colours and spacing separate them. The space between heading and content is `clamp(1.5rem, 1rem + 2vw, 2.5rem)` in list sections (tables) and `clamp(0.5rem, 0.25rem + 0.75vw, 1rem)` in text sections, so paragraphs sit close under their subtitle (owner's call). Any link to the section's anchor (menu, news button, a shared URL) opens it. Opening animates the height where `::details-content` is supported; reduced motion opens instantly. The content stays in the HTML for search engines and find-in-page.
- **Subtitle:** a small uppercase label right under the H2, in the same `<hgroup>` (0.8125rem, 600, 0.08em). Shown only while the section is open.
- **Upcoming events table:** a real `<table>`, one row per event, soonest first: columns date (short format, e.g. "8 dic 2026") · event · description · price, with small uppercase column headers. Body-size text; date and event name in 600. Columns and rows are split by wobbly hand-drawn rules in the text colour (SVG mask over `currentColor`). Extra space above the table. Below 600px each event stacks, with a hand-drawn rule between events. 
- **Read more** (`ReadMore.astro`): a body over 100 words shows its first 6 lines and an underlined "Read more" button (Llegeix més / Leer más) that reveals the rest. The full text stays in the HTML.
- **Exit preview:** a small teal pill (ink text) fixed bottom left, only in preview mode and only outside the Studio.
- **Weekly agenda** (`AgendaSection.astro`): Agenda entries are weekly activities (title, description, day of the week), not dated events. Seven columns Monday–Sunday from 960px, split by the same hand-drawn rules, day names in small uppercase above a hand-drawn line. Each activity is a small card, a 7% tint of the text colour, title in 600, description at 14px. Empty days keep an empty column. Below 960px the days stack and empty days hide.
- **Defined terms** (`Term.astro`): body text written `**word**(definition)` in the Studio shows the word with a dotted underline; hover, keyboard focus or tap shows the definition in a tooltip, chalk on ink (AAA), above the word (below when there is no room). It is a button with `aria-describedby`; the tooltip is a popover in the top layer, so folds and the read-more clamp never cut it off. Escape or a tap elsewhere hides it. Works in every text section's body.
- **The space carousel** (`SlideCarousel.astro`): The space shows its pictures one at a time, each whole (never cropped), centred in a frame up to 70svh tall, swiped or scrolled sideways (scroll snap) or moved with two 44px ink-on-teal arrow buttons under it, with a "2 / 5" count between them. Nothing moves on its own. Text and carousel share the width half and half. With one picture, no controls.
- **Pictures in text sections:** at most 400px tall, never wider than half the section; 0.5rem radius. The text takes the rest of the width.
- **Text beside pictures** is centred vertically against them, not stuck to the top.
- **Layout without pictures:** picture slots with no uploaded file are ignored, so a "reversed" section without pictures keeps its text on the left.
- **Join** (owner's request, Dec 2026): no pictures; its section heading keeps the usual H2 fold style. Where other sections have pictures, Join has a second text block: an eye-catching title (H3 size, weight 800; words in `*asterisks*` go uppercase with a hand-drawn underline, `--rule-h` mask in `currentColor`) and markdown text (`src/lib/markdown.ts`: `**bold**`, `*italic*`, `__underline__`, `[label](address)`, `- ` lists, blank line for a paragraph; raw HTML is escaped, links follow the footer's rules). The block is framed like a hand-made poster: four wobbly strokes, one per side, overshooting at the corners (one SVG mask over `currentColor` with `non-scaling-stroke`, so the frame takes the block's colour and stays ~2px at any size). Body and block share the width half and half from 768px; "reversed" puts the block on the left. The block's title and text take a colour from the brand list (default, black, white, red, yellow, teal); black or white keep body text AAA.
- **Footer** (`Footer.astro`): chalk on red by default, matching the hero (owner's request, Dec 2026; 5.75 : 1: AAA large, AA small); background and text colour can be set in the Studio. Columns: Somi logo and short description, then Visit us (address, falling back to the Site Settings address when the footer has none; opening hours), Contact, Follow us, On this page (section links); each column shows only when it has content. One column on phones, two from 600px, one row from 960px (logo column wider). Small uppercase column titles, underlined links. Bottom line: "© {current year} Somi. All rights reserved." (translated) above a thin 25% rule. Studio fields: description and hours (translated), address, contact and links (markdown links).
- **No horizontal scroll, ever:** `overflow-x: clip` on `html` and `body` as a safety net.

## Layout

### Containers
| Container     | CSS                                                         | Notes |
|--------------|-------------------------------------------------------------|-------|
| Hero         | `width: 100%; overflow: hidden`                             | Full-bleed, outside page wrapper |
| Page wrapper | `max-width: 1280px; margin-inline: auto; padding-inline: clamp(1rem, 5vw, 2.5rem)` | All non-hero sections |
| Prose column | `width: min(70ch, 100%)`                                    | Text-only content — WCAG 1.4.10 reflow safe |

### Breakpoints
- `@media (max-width: 600px)` — single-column reflow for teal grid, specimen rows, a11y rows
- `@media (max-width: 620px)` — deco grid collapses to 2 col
- `@media (max-width: 400px)` — deco grid single col, body padding 40px 18px

---

## Site Header (Nav)

```css
/* Actual implementation in src/styles/global.css */
.site-nav__wordmark {
  color: var(--color-red);
  white-space: nowrap;
  flex-shrink: 0;
  text-decoration: none;
}
.site-nav__wordmark svg {
  display: block;
  width: 3.75rem;
  height: auto;
  transform: translateY(-3px);
}
```

| Token              | Value                                        | Notes |
|--------------------|----------------------------------------------|-------|
| Height             | 56px                                         | Starting value; adjust once real content in place |
| Position           | `sticky; top: 0; z-index: 50`               | |
| Background         | `var(--color-ground)` / #EFE3DE             | Subtle bottom border separates from content |
| Alignment          | Wordmark at the page edge (`--page-padding-x`) | First link lines up with the page text where the screen is wide enough (from ~1432px; the gap to the wordmark shrinks to 1rem at most); narrower, links follow the wordmark |
| Wordmark (SVG)     | `width: 2.75rem; height: auto`              | No width/height on SVG element itself |
| Wordmark colour    | `fill="currentColor"` → parent `color: var(--color-red)` | |
| Wordmark lift      | `transform: translateY(-3px)`               | Optical alignment with anchor link caps |
| Anchor links       | 11.5px · weight 500 · ls 0.04em · opacity 0.75 | |
| Hamburger bp       | below 1024px                                 | Six links overflowed the screen at tablet widths |
| Locale switcher    | `ca` `/` · `cast` `/es` · `en` `/en`        | Right-aligned, always visible |

### SVG wordmark markup
```html
<a class="site-nav__wordmark" href="/">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2165 982"
       fill="currentColor" aria-label="Somi">
    <use href="#sp"/>
  </svg>
</a>
```
Favicon: `public/favicon.svg` (512×512, stroke-width 16, `fill="currentColor"`)

---

## Tech Stack

- **Framework:** Astro 7
- **CMS:** Sanity 6
- **CSS:** Tailwind 4 + custom properties in `src/styles/global.css`
- **Hosting:** Netlify
- **Locales:** Catalan `/` (default) · Spanish `/es` · English `/en`

---

## Content model (Sanity)

_Expand as schema evolves._

---

## Pending / TBD

