---
name: Win Streak Party
description: Matchday Fixture Board design system for Win Streak Party — a physical clubhouse broadsheet, perforated matchday ticket, and weekly fixture programme in stadium pine, matte ivory, floodlight gold, and signal vermilion.
colors:
  stadium-pine: "#13241E"
  stadium-pine-mid: "#1D352B"
  stadium-pine-elevated: "#1B3128"
  stadium-pine-deep: "#0C1713"
  floodlight-gold: "#FBB03B"
  floodlight-gold-hover: "#E59B24"
  ticket-stub-gold: "#F7D89C"
  ticket-stub-gold-dark: "#E7C37C"
  brand-indigo: "#1B1464"
  signal-vermilion: "#D63F2E"
  status-error: "#B91C1C"
  status-success: "#166534"
  ivory-canvas: "#F4EFE4"
  ivory-paper: "#FAF7F0"
  ivory-muted: "#EAE3D2"
  pine-ink: "#162821"
  pine-ink-muted: "#3D5248"
  pine-ink-subtle: "#51665C"
  chalk-on-dark: "#F5F1E6"
  chalk-muted-on-dark: "#B4C2B9"
  night-canvas: "#0D1814"
  night-header: "#0B1511"
  night-surface: "#14251F"
  night-surface-muted: "#1B3129"
  night-ink: "#EEE9DD"
  night-ink-muted: "#B5C4BA"
  night-ink-subtle: "#91A69A"
typography:
  display:
    fontFamily: "'Bebas Neue', sans-serif"
    fontSize: "clamp(2.85rem, 4.8vw, 4.1rem)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "0.02em"
  headline:
    fontFamily: "'Bebas Neue', sans-serif"
    fontSize: "clamp(2.1rem, 3.6vw, 3.1rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "0.02em"
  subheadline:
    fontFamily: "'Bebas Neue', sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 1.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.03em"
  title:
    fontFamily: "'Asta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "'Asta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-sm:
    fontFamily: "'Asta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.58
    letterSpacing: "0em"
  label:
    fontFamily: "'Asta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.04em"
    fontFeature: '"tnum"'
rounded:
  tag: "4px"
  xs: "5px"
  sm: "6px"
  md: "10px"
  lg: "12px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  gutter: "clamp(1rem, 4.5vw, 4.375rem)"
  section-py: "clamp(3.5rem, 6.5vw, 5.5rem)"
  header-h: "76px"
  container-max: "1204px"
components:
  button-primary:
    backgroundColor: "{colors.stadium-pine}"
    textColor: "{colors.chalk-on-dark}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.25rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.stadium-pine-mid}"
    textColor: "{colors.chalk-on-dark}"
  button-gold:
    backgroundColor: "{colors.floodlight-gold}"
    textColor: "{colors.stadium-pine}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.25rem"
    height: "44px"
  button-gold-hover:
    backgroundColor: "{colors.floodlight-gold-hover}"
    textColor: "{colors.stadium-pine}"
  button-secondary:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.25rem"
    height: "44px"
  button-secondary-dark:
    backgroundColor: "transparent"
    textColor: "{colors.floodlight-gold}"
    rounded: "{rounded.sm}"
    padding: "0.65rem 1.25rem"
    height: "44px"
  status-pill-live:
    backgroundColor: "{colors.signal-vermilion}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "0 13px"
    height: "28px"
  status-pill-soon:
    backgroundColor: "{colors.ticket-stub-gold}"
    textColor: "{colors.stadium-pine}"
    rounded: "{rounded.pill}"
    padding: "0.28rem 0.7rem"
  lane-chip:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.xs}"
    padding: "0.22rem 0.6rem"
    height: "30px"
  lane-chip-active:
    backgroundColor: "{colors.stadium-pine}"
    textColor: "{colors.chalk-on-dark}"
    rounded: "{rounded.xs}"
    padding: "0.22rem 0.6rem"
    height: "30px"
  jersey-badge:
    backgroundColor: "{colors.stadium-pine}"
    textColor: "{colors.floodlight-gold}"
    rounded: "{rounded.xs}"
    width: "36px"
    height: "36px"
  input-field:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.sm}"
    padding: "0.68rem 0.9rem"
    height: "46px"
  card-paper:
    backgroundColor: "{colors.ivory-paper}"
    textColor: "{colors.pine-ink}"
    rounded: "{rounded.md}"
    padding: "1.45rem 1.5rem"
  card-pine:
    backgroundColor: "{colors.stadium-pine}"
    textColor: "{colors.chalk-on-dark}"
    rounded: "{rounded.md}"
    padding: "1.45rem 1.5rem"
  event-marquee:
    backgroundColor: "{colors.floodlight-gold}"
    textColor: "{colors.stadium-pine}"
    height: "38px"
    padding: "0 0.75rem"
  header-enamel:
    backgroundColor: "{colors.stadium-pine}"
    textColor: "{colors.chalk-on-dark}"
    height: "76px"
---

# Design System: Win Streak Party

## Overview

**Creative North Star: "The Matchday Fixture Board"**

Win Streak Party treats its Indonesian Mobile Legends community portal as a tactile clubhouse matchday broadsheet and locker-room noticeboard. Active members return on weekday evenings and weekends to check live events, verify the Tuesday-through-Sunday WIB lobby schedule, filter sessions by their five official Mobile Legends lanes, find division officers, and jump directly into Discord voice or the official WhatsApp group. Information density stays crisp, tabular, and immediately scannable rather than padded with marketing fluff.

By default, the system renders in **Matte Match-Sheet Ivory**—warm printed newsprint paired with deep stadium-pine enamel chrome, floodlight-gold calls to action, and crisp 1.5px architectural rules. Switching to dark mode transitions via a zero-flicker circular View Transitions reveal into **Matchnight Stadium Pine**, adapting broadsheet surfaces into deep night-stadium pine slates while preserving floodlight gold and stub gold contrast. Across both themes, the original Win Streak Party emblem retains its unmodified Gold (`#FBB03B`) and Deep Indigo (`#1B1464`) palette, and every illustrative schedule, sample division officer, or placeholder invite is transparently labeled so the hub never fabricates member counts or match stats.

The aesthetic explicitly rejects dark-neon esports cliches, glowing gradient glass panels, SaaS recruitment hero splits, decorative uppercase eyebrows above headings, and drop-shadow-heavy card stacks.

**Key Characteristics:**
- Tactile print-inspired broadsheet framed by 1.5px architectural rules and alternating matte ivory and stadium-pine enamel bands.
- Monumental three-stub perforated matchday ticket featuring vertical dashed tear seams and semicircular canvas cutouts above a ruled four-column weekly fixture strip.
- High-contrast pairing of tall condensed sports-programme display headings (`Bebas Neue`) and crisp tabular UI sans (`Asta Sans`), both self-hosted.
- Dual-theme continuity between Matte Match-Sheet Ivory (light default) and Matchnight Stadium Pine (dark mode), switched via a 680ms circular View Transitions reveal originating from the toggle button.
- Strict signal discipline reserving Signal Vermilion (`#D63F2E`) exclusively for live `DIBUKA` event status badges, paired with honest placeholder disclosure wherever sample schedules or officers appear.

## Colors

A grounded stadium-print palette built from deep pine enamel and warm match-sheet ivory, electrified sparingly by floodlight gold and a single-purpose vermilion live signal.

### Primary
- **Stadium Pine** (`#13241E`): Anchors the sticky enamel header, dark editorial bands, lead officer cards, left ticket stub, light-mode headings, primary buttons, and dark jersey badges.
- **Stadium Pine Mid** (`#1D352B`): Hover state for light-mode primary buttons and interactive dark headings.
- **Stadium Pine Elevated** (`#1B3128`): Raised dark-band containers including recap quick cards, inactive activity tabs, notification panels, ghost-dark buttons, and lightbox icon controls.
- **Stadium Pine Deep** (`#0C1713`): Deepest anchor surface for the site footer (light mode), dark media backdrops, and lightbox image stage; deepens to `#08100D` in dark mode.
- **Floodlight Gold** (`#FBB03B`): High-visibility accent for the sticky event announcement marquee, primary gold buttons, header Discord CTA, active underlines, active dark-mode primary buttons, jersey numerals, and keyboard focus outlines.
- **Floodlight Gold Hover** (`#E59B24`): Pressed/hover state for floodlight-gold buttons and dark-mode primary buttons.

### Secondary
- **Ticket Stub Gold** (`#F7D89C`): Warm parchment-gold fill for the right-hand matchday ticket specification stub, `SEGERA DIBUKA` status pills, category badges, IGN tags on dark cards, and checked role selectors. Always paired with Stadium Pine (`#13241E`) ink.
- **Ticket Stub Gold Dark** (`#E7C37C`): Dark-mode adaptation of the warm ticket stub fill, slightly tempered for glare-free legibility under dark pine ink (`#13241E`).
- **Brand Indigo** (`#1B1464`): Binding identity color strictly inside the unmodified Win Streak Party logo mark alongside Gold (`#FBB03B`). Never used as a general UI accent and never altered on the emblem.

### Tertiary
- **Signal Vermilion** (`#D63F2E`): Exclusive live-event indicator paired with crisp white (`#FFFFFF`) bold uppercase text inside `DIBUKA` status pills on the matchday ticket and event directory.
- **Status Error** (`#B91C1C`): Form validation error copy and invalid input borders in light mode (paired with `#FEF2F2` background and `#FCA5A5` border); adapts to `#FCA5A5` text over `rgba(220, 38, 38, 0.16)` with `rgba(252, 165, 165, 0.5)` borders in dark mode.
- **Status Success** (`#166534`): Registration submission confirmation titles in light mode (paired with `#EEFAF1` / `#86EFAC` tokens); adapts to `#86EFAC` over `rgba(22, 163, 74, 0.16)` in dark mode.

### Neutral
- **Ivory Canvas** (`#F4EFE4`): Default light-mode page ground, broadsheet column background, and center ticket stub paper.
- **Ivory Paper** (`#FAF7F0`): Elevated light-mode card, input, FAQ icon box, disclaimer bar, and lane chip surface.
- **Ivory Muted** (`#EAE3D2`): Subtle tonal contrast for lane-filter explanation bars, inactive photo containers, code pills, hover fills on secondary controls, and `SELESAI` status pills.
- **Pine Ink** (`#162821`): Primary light-mode body copy and solid 1.5px structural rules (`rgba(22, 40, 33, 0.2)` subtle borders, `rgba(22, 40, 33, 0.36)` strong control borders).
- **Pine Ink Muted** (`#3D5248`): Secondary lead copy, bios, event summaries, and FAQ answers on ivory grounds.
- **Pine Ink Subtle** (`#51665C`): Timestamps, form hints, placeholder disclaimers, and metadata labels on ivory grounds.
- **Chalk on Dark** (`#F5F1E6`): Primary text and headings on Stadium Pine headers, bands, and lead cards (`rgba(245, 241, 230, 0.18)` subtle and `0.36` strong dark-band borders).
- **Chalk Muted on Dark** (`#B4C2B9`): Secondary copy and navigation links on dark pine surfaces (`#A6B7AD` in header navigation).
- **Night Canvas** (`#0D1814`): Dark-mode page ground (with `#11201A` section bands and `#162922` center ticket stub).
- **Night Header** (`#0B1511`): Dark-mode sticky header enamel surface (`rgba(244, 239, 228, 0.16)` bottom border).
- **Night Surface** (`#14251F`): Dark-mode card, input, and surface container fill.
- **Night Surface Muted** (`#1B3129`): Dark-mode recessed surface, online schedule tag fill, and lane-note tint (`#223D33` surface tint).
- **Night Ink** (`#EEE9DD`): Dark-mode primary body copy (`#F4EFE4` headings, `rgba(244, 239, 228, 0.28)` structural rules, `0.15` subtle and `0.30` strong borders).
- **Night Ink Muted** (`#B5C4BA`): Dark-mode secondary body copy.
- **Night Ink Subtle** (`#91A69A`): Dark-mode timestamps, hints, and disclaimers. Lightbox scrims use `rgba(10, 20, 16, 0.86)` in light mode and `rgba(4, 10, 8, 0.9)` in dark mode.

### Named Rules
**The Single-Purpose Vermilion Rule.** Signal Vermilion (`#D63F2E`) is reserved strictly for live `DIBUKA` event status pills. Never apply it to buttons, links, navigation highlights, decorative tags, or form errors (which use `#B91C1C` / `#FCA5A5`).

**The Unmodified Crest Rule.** Always render the original Win Streak Party emblem with its Gold (`#FBB03B`) and Deep Indigo (`#1B1464`) colors untouched—no monochrome filters, CSS color inversions, or recoloring across light mode, dark mode, or generated member cards.

**The Dark Enamel Inversion Rule.** In Matchnight Stadium Pine dark mode, primary actions and square jersey number badges invert from Stadium Pine (`#13241E`) fills to Floodlight Gold (`#FBB03B`) fills with Stadium Pine (`#13241E`) ink so action hierarchy stays unmistakable without brightening dark backgrounds.

## Typography

**Display Font:** Bebas Neue (with `sans-serif` fallback; self-hosted WOFF2 preloaded in document head)
**Body Font:** Asta Sans (with `system-ui, -apple-system, sans-serif` fallback; self-hosted variable WOFF2 `400–800` preloaded in document head)

**Character:** Tall, condensed uppercase matchday-programme banners paired with a sturdy, modern UI sans engineered for clean Indonesian copy and aligned numeric schedules.

### Hierarchy
- **Display** (`400`, `clamp(2.85rem, 4.8vw, 4.1rem)`, line-height `0.96`, tracking `0.02em`): `Bebas Neue` for primary page titles on event/archive routes and monumental hero headers. The matchday ticket title uses `clamp(2.95rem, 4.35vw, 3.625rem)` at `0.9` line-height in stacked two-tone chalk and gold; the 404 code plate scales to `clamp(4.75rem, 10vw, 6rem)`.
- **Headline** (`400`, `clamp(2.1rem, 3.6vw, 3.1rem)`, line-height `0.98`, tracking `0.02em`): `Bebas Neue` for major section banners (`JAJARAN PENGURUS`, `PROGRAM & AGENDA RUTIN`, `DOKUMENTASI MOMEN`, `ATURAN MAIN`, `MASUK LOBI`). All headings use `text-wrap: balance`.
- **Subheadline** (`400`, `clamp(1.375rem, 2vw, 1.75rem)`, line-height `1`, tracking `0.03em–0.04em`): `Bebas Neue` for fixture strip headers (`1.625rem`), dark club strip headers (`1.6875rem`), form headings (`1.75rem`), footer columns (`1.35rem`), mobile drawer nav links (`1.6rem`), and square jersey numerals (`1.2rem–1.45rem`).
- **Title** (`700–800`, `0.96rem–1.85rem`, line-height `1.18–1.25`, tracking `-0.015em` to `-0.02em`): `Asta Sans` bold/extrabold for scannable Indonesian entity names—header brand name (`1.1875rem`), fixture activity titles (`0.96rem`), officer names (`1.125rem–1.25rem`), event/activity titles (`1.35rem–1.85rem`), and long-form article titles (`clamp(2rem, 3.8vw, 3rem)`).
- **Body** (`400`, `1rem`, line-height `1.6`; long-form prose `1.72`): `Asta Sans` for section introductions, activity summaries, and article copy, capped globally at `max-width: 66ch` for comfortable reading measure.
- **Small Body** (`500–600`, `0.9375rem`, line-height `1.58`): `Asta Sans` for officer bios, FAQ answers, card summaries, form labels, and metadata descriptions.
- **Label** (`700–800`, `0.72rem–0.85rem`, line-height `1.2–1.4`, tracking `0.025em–0.05em`): `Asta Sans` with tabular numerals for WIB schedule timestamps (`0.72rem`), ticket specification rows (`0.85rem`), event ticker items (`0.875rem`, `0.8125rem` on mobile), status pills (`0.75rem`), and uppercase definition-list keys (`0.72rem–0.8125rem`).

### Named Rules
**The Programme-vs-Roster Type Rule.** Reserve `Bebas Neue` strictly for short uppercase architectural section banners, ticket titles, and jersey numerals—never for multi-sentence paragraphs, officer names, article titles, or FAQ questions, which stay in `Asta Sans` weight `700–800` for Indonesian legibility.

**The Tabular Schedule Rule.** Apply `font-variant-numeric: tabular-nums` on every WIB time slot, numbered jersey badge (`01–05`), gallery counter (`1 / 6`), event date, and ticket specification so multi-column fixture rows align cleanly down the broadsheet.

## Layout

The entire site anchors to a single broadsheet column of `1204px` maximum content width (`--container-max`), buffered by fluid horizontal page margins (`--gutter: clamp(1rem, 4.5vw, 4.375rem)`—approximately `5.2%` per side on `1344px` desktops). Standard editorial sections breathe at `--section-py: clamp(3.5rem, 6.5vw, 5.5rem)` and separate cleanly along `1.5px solid` full-width architectural rules, alternating between matte ivory (`#F4EFE4`), paper (`#FAF7F0`), and full-bleed Stadium Pine (`#13241E`) bands.

Above the fold on `/`, chrome stacks deterministically: a `76px` sticky enamel header (`z-index: 90`) sits directly over a `38px` sticky floodlight-gold announcement marquee (`z-index: 80`). Anchor targets compute `scroll-margin-top: calc(76px + var(--event-bar-h, 0px) + 12px)` dynamically via JavaScript when the marquee is active or dismissed. Inside the homepage hero broadsheet, vertical `1.5px solid` outer side rules frame two stacked architectural modules:
1. **Perforated Matchday Ticket**: A three-column asymmetric grid (`370fr / 503fr / 303fr`, minimum height `288px`) pairing the dark-pine event stub, `248px`-tall center candid photo stub, and warm-gold specification stub.
2. **Weekly Fixture Strip**: A `60px` header bar with five interactive lane filters directly above a four-column ruled grid (`repeat(4, minmax(0, 1fr))`, minimum cell height `104px`) displaying Tuesday, Thursday, Saturday, and Sunday WIB sessions.

Below the fold, sections use purposeful asymmetric splits (`5.5fr / 6.5fr` for club strip, section headers, and notify bands; `6.4fr / 5.6fr` for activity media panels; `4.8fr / 7.2fr` for rules/FAQ; `5.2fr / 6.8fr` for channels/registration form; and a 12-column gallery grid alternating `7/5`, `5/7`, and `6/6` spans). Long-form recap articles narrow intentionally to `780px` headers, `920px` covers, and `740px` prose columns with a `3px` fixed gold reading-progress bar beneath the header.

Responsive collapse breakpoints observed across routes:
- **`1120px`**: Four-column weekly fixture strip wraps cleanly into a 2×2 ruled grid.
- **`960px`**: Horizontal three-stub ticket stacks vertically (turning tear lines horizontal and hiding semicircular side notches); club strip, leadership header, activity panels, and join grid collapse to one column; recap archive drops from 3 to 2 columns.
- **`900px`**: About split, rules/FAQ grid, event directory rows, and notify band become single-column.
- **`880px`**: Desktop navigation and header Discord/WhatsApp buttons collapse into the hamburger toggle and slide-down mobile drawer.
- **`860px`**: Footer stacks into one column and asymmetric gallery tiles equalize into a 2-column grid.
- **`640px`**: Broadsheet vertical outer side rules drop (`border-inline: 0`), fixture strip stacks to 1 column, ticket CTA spans full width, and marquee cycle tightens from `30s` to `24s`.
- **`540px`**: Paired form selects, definition rows, and inline button rows stack into full-width single-column stacks.
- **`420px`**: Header brand emblem scales from `48×42px` to `40×35px` with tighter wordmark sizing for narrow mobile screens.

## Elevation & Depth

This design system is **flat and rule-driven by default**. Surfaces never float on soft SaaS drop shadows at rest. Instead, visual hierarchy and depth are established through crisp `1.5px solid` architectural borders, tonal stepping between Matte Match-Sheet Ivory (`#F4EFE4`), Ivory Paper (`#FAF7F0`), and Ivory Muted (`#EAE3D2`), and high-contrast full-bleed Stadium Pine (`#13241E`) section bands. Real box shadows appear only when an element genuinely overlays scrolling content or enters the browser's top modal layer.

### Shadow Vocabulary
- **Header Scroll Separation** (`box-shadow: 0 10px 28px -18px rgba(7, 15, 12, 0.45)`; dark mode `0 10px 28px -14px rgba(0, 0, 0, 0.6)`): Applied exclusively to the sticky header once `window.scrollY > 12`, grounding the enamel bar over passing broadsheet content.
- **Lightbox Modal Depth** (`box-shadow: 0 24px 48px -18px rgba(6, 13, 10, 0.6)`): Applied solely to the `<dialog>` gallery lightbox frame resting above the `rgba(10, 20, 16, 0.86)` (`rgba(4, 10, 8, 0.9)` dark) `blur(6px)` backdrop scrim.
- **Ambient Soft Reserve** (`box-shadow: 0 12px 28px -16px rgba(19, 36, 30, 0.24)`): Declared in the token layer for future elevated popovers if ever needed, but intentionally unused on all resting broadsheet cards and tickets.

### Named Rules
**The Ruled-Flat Broadsheet Rule.** Cards, tickets, fixture cells, and form containers remain completely shadowless at rest—rely on `1.5px solid` borders and paper-vs-pine tonal contrast to define hierarchy, reserving shadows strictly for scrolled sticky chrome and modal dialogs.

## Shapes

Form language is crisp, architectural, and print-utilitarian—tightly radiused rectangles rather than soft consumer pills, with a single handcrafted geometric motif reserved for the perforated matchday ticket.

- **Micro Tags (`4px` radius)**: Schedule mode tags, event category chips, article category badges, officer IGN/division tags, and inline code badges.
- **Tactile Squares & Chips (`5px` radius)**: Square jersey badges (`36×36px` in fixtures, `40×40px` lead / `34×34px` core in leadership, `34×34px` in about pillars), interactive lane filter chips, event filter buttons, role checkboxes, FAQ rotating `+` boxes (`32×32px`), lightbox controls (`40×40px`), and marquee close buttons (`28×28px`).
- **Action Controls & Inputs (`6px` radius)**: All buttons, header channel CTAs, theme/menu toggles (`38×38px`), ticket CTA, skip-to-content link, and form inputs/selects/textareas.
- **Broadsheet Containers (`10px` radius)**: Leadership cards, channel cards, registration form container, event directory rows, recap archive cards, activity media frames, gallery tiles, lightbox frame, and the 404 code plate.
- **Perforated Ticket Shell (`12px` radius)**: Outer corners of the monumental three-stub matchday ticket (`12px 0 0 12px` on the left stub, `0 12px 12px 0` on the right stub; switching to top/bottom pairs when stacked below `960px`).
- **Status Pills Only (`999px` radius)**: Strictly reserved for event status badges (`DIBUKA`, `SEGERA DIBUKA`, `SELESAI`) and custom scrollbar thumbs.
- **Perforated Seam Geometry**: Both seams flanking the center photo stub use `1.5px dashed` rules anchored top and bottom by `24×12px` semicircular cutouts (`12px` half-circle radii filled with the outer `--color-canvas` ground and stroked `1.5px solid`).
- **Border Weight Grammar**: `1.5px solid` for all primary broadsheet frames, cards, buttons, and inputs; `2px solid` for floodlight-gold footer/page-head accent rules and the top rule of the FAQ accordion; `1px solid` for internal definition-list dividers and subtle header/dark-band hairlines.

## Components

Every interactive surface feels tactile, crisp, and immediate—fast `150ms` press feedback (`scale(0.97)` on buttons and chips, `scale(0.95)` on compact icon buttons), hover effects strictly gated behind `@media (hover: hover) and (pointer: fine)`, universal `2.5px solid #FBB03B` focus-visible rings with `2px` offset, and complete `prefers-reduced-motion` degradation.

### Buttons
Decisive, rectangular matchday controls with crisp borders and zero decorative fluff.
- **Shape:** Tight rectangular (`6px` radius), `1.5px solid` border, minimum height `44px` (`38px` in sticky header, `42px` on ticket CTA), `0.65rem 1.25rem` padding, `Asta Sans` `0.9375rem` weight `700`.
- **Primary:** Stadium Pine (`#13241E`) fill with Chalk (`#F5F1E6`) ink in light mode; inverts to Floodlight Gold (`#FBB03B`) fill with Stadium Pine (`#13241E`) ink in dark mode.
- **Gold:** Floodlight Gold (`#FBB03B`) fill with Stadium Pine (`#13241E`) ink across both themes (used for header Discord CTA, ticket CTA, dark-band primary actions, and member card PNG download).
- **Secondary:** Ivory Paper (`#FAF7F0`) fill with `1.5px solid` pine rule border and Pine Ink (`#162821`) text on light grounds; muted ivory fill on hover.
- **Secondary Dark & Ghost Dark:** Transparent fill with `1.5px solid #FBB03B` border and `#FBB03B` ink (hover fills `rgba(251, 176, 59, 0.14)`) for dark-band secondary actions (`WhatsApp` in header uses `rgba(251, 176, 59, 0.72)` border); Ghost Dark uses Stadium Pine Elevated (`#1B3128`) with subtle chalk border shifting to gold on hover.
- **Hover / Active / Focus:** `150ms` ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`) color shifts on fine pointers; `:active` compresses to `scale(0.97)`; disabled state sits at `opacity: 0.56` with `transform: none`.

### Chips & Lane Filters
Compact utilitarian selectors anchored to real Mobile Legends game roles and event states.
- **MLBB Lane Filter Chips:** `5px` radius, `min-height: 30px`, `0.22rem 0.6rem` padding, `1px solid` strong border on Ivory Paper (`#FAF7F0`), pairing each of the 5 official Mobile Legends lane icons (rendered via `14px` CSS PNG masks inheriting `currentColor`) with `0.76rem` weight `600` labels (`EXP Laner`, `Jungler`, `Mid Laner`, `Gold Laner`, `Roamer`). Pressing a chip toggles `aria-pressed="true"`, inverting the chip to Stadium Pine with gold icon (Floodlight Gold with pine icon in dark mode), revealing an `aria-live="polite"` lane focus banner on Ivory Muted (`#EAE3D2`), highlighting matching schedule cells, and dimming non-matching cells to `opacity: 0.45`.
- **Event Status Filter Buttons:** `5px` radius, `min-height: 40px`, `0.45rem 0.95rem` padding, `1.5px solid` strong border, inverting to primary button tokens when active.
- **Role Checkboxes (Join Form):** `5px` radius, `min-height: 40px`, `1.5px solid` strong border with `15px` lane icon mask; checked items highlight in Ticket Stub Gold (`#F7D89C`) with Stadium Pine border and ink.

### Cards & Containers
Ruled flat broadsheet modules that rely on border clarity and dark-vs-light contrast instead of shadows.
- **Corner Style & Border:** `10px` radius with `1.5px solid` structural rule borders (`--color-rule`).
- **Lead vs Core Officer Cards:** Top two lead officers (`01–02`) sit in full Stadium Pine (`#13241E`) cards with `40×40px` Floodlight Gold jersey squares, `#F7D89C` IGN tags, italic gold mottos, and gold metadata labels; core division leads (`03–05`) sit in Ivory Paper (`#FAF7F0`) cards with `34×34px` Stadium Pine jersey squares (inverting to gold in dark mode).
- **Event Directory & Recap Archive Cards:** Ivory Paper (`#FAF7F0`) flat cards with `1.5px solid` borders, ruled media frames (`4:3` for events, `3:2` for recaps with `400ms` `scale(1.03)` image hover zoom), tabular dates, and structured `<dl>` spec grids.
- **Club Strip Recap Quick Cards:** Stadium Pine Elevated (`#1B3128`) dark cards (`min-height: 56px`, `10px` radius) with subtle arrow nudge (`translateX(3px)` on hover) and `scale(0.98)` press feedback.

### Inputs & Fields
Clean paper-toned form fields engineered for fast member registration and instant PNG card generation.
- **Style:** `6px` radius, `min-height: 46px` (`92px` vertical-resizable textarea), `0.68rem 0.9rem` padding, `1.5px solid` strong border over Ivory Paper (`#FAF7F0`) with Pine Ink (`#162821`) copy and Floodlight Gold (`#FBB03B`) text caret.
- **Focus & Validation:** Border sharpens to full structural rule (`--color-rule`) on `:focus` plus universal `2.5px solid #FBB03B` focus-visible outline; invalid fields switch to Status Error (`#B91C1C`) border and `#FEF2F2` background with inline `role="alert"` messages.
- **Member Card Canvas Preview:** Successful submission renders a live `1080×1080` HTML Canvas PNG framed in `10px` radius and `1.5px solid` border, using Stadium Pine (`#13241E`), Stadium Pine Deep (`#0C1713`), Floodlight Gold (`#FBB03B`), Ticket Stub Gold (`#F7D89C`), and the unmodified WSP emblem.

### Navigation
High-contrast dark-pine enamel bar fixed across every route.
- **Desktop Structure:** Sticky `76px` Stadium Pine (`#13241E`; `#0B1511` dark) three-column grid (`1fr auto 1fr`): left brand mark (`48×42px` unmodified emblem + `Win Streak Party` + `"Permabaran yang mantap"` slogan), centered `Home · Event · Rekap` links (`44px` hit height, centered `2px` Floodlight Gold underline animating via `scaleX(0 → 1)` over `220ms`), and right controls (theme toggle + gold `Discord` and gold-outline `WhatsApp` `38px` buttons).
- **Circular View Transitions Theme Toggle:** `38×38px` button swapping rotating sun/moon SVGs (`320ms` opacity / `440ms` transform) and driving a zero-flicker `680ms` (`cubic-bezier(0.37, 0, 0.18, 1)`) circular `clip-path` View Transitions reveal expanding from the button's exact viewport coordinates (`--vt-x`, `--vt-y`, `--vt-r`), with a Web Animations API veil fallback (`480ms` expand + `260ms` fade) and immediate swap under `prefers-reduced-motion: reduce`.
- **Mobile Treatment (`<=880px`):** Centered links and channel buttons hide into an animated 3-line hamburger toggle opening a slide-down (`@starting-style`) enamel drawer with `1.6rem` `Bebas Neue` links and a 2-column gold/outline Discord + WhatsApp button row.

### Perforated Matchday Ticket
The signature broadsheet centerpiece announcing the featured active event directly inside the first viewport.
- **Three-Stub Layout:** Asymmetric `370fr / 503fr / 303fr` horizontal ticket (`min-height: 288px`, `12px` outer corners) framed inside the broadsheet's `1.5px` side rules.
- **Left Enamel Stub:** Stadium Pine (`#13241E`) fill holding the live `DIBUKA` Signal Vermilion (`#D63F2E`) pill (`28px` height), two-tone `Bebas Neue` title (`WSP FUN CUP` in chalk, `5V5` in gold), format subtitle, and Floodlight Gold `BUKA INFO EVENT →` button.
- **Center Photo Stub:** Ivory Canvas (`#F4EFE4`; `#162922` dark) bordered left and right by `1.5px dashed` vertical tear seams with `24×12px` semicircular canvas notches top and bottom, framing a `248px`-tall `10px`-radius candid kopdar photo.
- **Right Spec Stub:** Ticket Stub Gold (`#F7D89C`; `#E7C37C` dark) with Stadium Pine ink (`#13241E`), presenting four ruled uppercase tabular rows (schedule, squad/solo format, Discord + kopdar location, and free member entry) separated by `1px solid rgba(19, 36, 30, 0.14)` hairlines.

### Sticky Event Announcement Marquee
A full-bleed `38px` Floodlight Gold (`#FBB03B`) notification ticker locked beneath the header (`top: 76px`, `1.5px solid #13241E` bottom rule).
- **Motion & Controls:** Dual cloned tracks animate smoothly from `0` to `-50%` over `30s linear infinite` (`24s` below `640px`) inside a `24px` horizontal edge-fade mask, pausing immediately on `:hover` or `:focus-within`. A `28×28px` translucent pine close button dismisses the bar per event ID via `sessionStorage` and resets `--event-bar-h` to `0px`.
- **Reduced-Motion Fallback:** Under `prefers-reduced-motion: reduce`, the cloned track and extra items hide, edge masks clear, and the single featured event wraps cleanly onto centered multi-line text (`auto` height, left-aligned below `640px`) with zero horizontal scrolling.

### Weekly Fixture Strip
Ruled horizontal timetable immediately beneath the matchday ticket for instant Tuesday–Sunday WIB scanning.
- **Structure:** Four equal columns (`01` Selasa, `02` Kamis, `03` Sabtu, `04` Minggu) separated by `1.5px solid` vertical rules (`min-height: 104px`, `18px 16px 16px` padding). Each cell pairs a `36×36px` `5px`-radius square jersey badge (`Bebas Neue` `1.35rem` tabular numerals) with an uppercase WIB timestamp, bold `Asta Sans` session title, and a `4px`-radius bordered mode tag.

### Rules Accordion & Gallery Lightbox
Native HTML primitives styled seamlessly into the Matchday Fixture Board without heavy client runtimes.
- **Rules & FAQ Accordion:** Native `<details>` rows capped by a `2px solid` top rule, smoothly animating `::details-content` height and opacity (`220ms` ease-out via `interpolate-size: allow-keywords`), with a `32×32px` square `+` toggle that rotates `45deg` into Floodlight Gold when open.
- **Photo Gallery Lightbox:** Native `<dialog>` opening over a `blur(6px)` dark-pine scrim with `220ms` `scale(0.96 → 1)` entrance, `Bebas Neue` tile counters, keyboard `ArrowLeft`/`ArrowRight` navigation, touch swipe support (`>=48px` drag or `>0.25px/ms` velocity), and adjacent WebP preloading.

## Do's and Don'ts

### Do:
- **Do** preserve the original Win Streak Party logo mark with its exact unmodified Gold (`#FBB03B`) and Deep Indigo (`#1B1464`) colors across header, footer, Open Graph, and generated member cards.
- **Do** reserve Signal Vermilion (`#D63F2E`) exclusively for live `DIBUKA` event status badges so open registrations read immediately at a glance.
- **Do** pair `Bebas Neue` strictly with short uppercase section banners, ticket titles, and jersey numbers, keeping all Indonesian body copy, card titles, names, and FAQ text in `Asta Sans` with `tabular-nums` on schedules and counters.
- **Do** maintain full parity between Matte Match-Sheet Ivory (light default) and Matchnight Stadium Pine (dark mode), inverting dark-pine primary actions and jersey squares to Floodlight Gold (`#FBB03B`) with `#13241E` ink in dark mode.
- **Do** keep honest, plain-language Indonesian disclaimer notes visible beside illustrative schedules, sample division leads (outside Founder Alfiano / Nadhin), placeholder Discord links, and placeholder community photos.
- **Do** gate every hover effect behind `@media (hover: hover) and (pointer: fine)` and provide static reduced-motion fallbacks for the event marquee, circular View Transitions theme reveal, accordion, and press animations.
- **Do** frame broadsheet modules with crisp `1.5px solid` rules and tonal ivory/pine band alternation rather than drop shadows.

### Don't:
- **Don't** introduce dark-neon esports gradients, glowing borders, glassmorphic cards behind copy, or SaaS recruitment hero splits—stay faithful to the printed clubhouse broadsheet.
- **Don't** recolor, invert, desaturate, or apply CSS tint filters to the Win Streak Party emblem's Gold (`#FBB03B`) and Deep Indigo (`#1B1464`) geometry.
- **Don't** add drop shadows to resting broadsheet cards, fixture cells, or perforated matchday tickets—keep elevation strictly for the scrolled sticky header and gallery lightbox modal.
- **Don't** apply `999px` full pill radii to buttons, lane filter chips, or form controls—reserve pill geometry strictly for event status badges and custom scrollbar thumbs.
- **Don't** use decorative uppercase eyebrows or kickers above section headings; open sections directly with bold `Bebas Neue` display headings.
- **Don't** fabricate member counts, win-rate statistics, tournament champion brackets, verified venue addresses, or unverified Discord/admin contact links.
- **Don't** use `Bebas Neue` for multi-line body paragraphs, long article titles, or lowercase UI labels where condensed uppercase typography hurts scanning speed.
