---
name: "Jaymusic Empire — Obsidian Monograph"
description: "High-contrast dark obsidian and crisp white architectural design system for Jaymusic Empire, pairing sculptural Syne display type with Montserrat and Fira Code."
---

## Overview

Jaymusic Empire is an independent music label built around nocturnal prestige, architectural restraint, and cultural authority. Defaulting to deep obsidian surfaces with crisp gallery-white typography, the visual language draws from contemporary luxury record houses and minimalist monographs: stark black-and-white contrast, generous negative space, razor-sharp hairlines, and sculptural display type.

The target audience spans A&R executives, press, curators, and music fans discovering the roster. Every interaction feels deliberate, unhurried, and expensive—clean and simple on the surface, with catchy typographic rhythm and tactile hover states underneath.

## Colors

The palette is strictly monochromatic—obsidian black, gallery white, and architectural neutral grays—to create unmistakable luxury and timeless authority.

- **Primary (`#000000` / `#C9C6C5`):** Anchors primary actions, brand wordmarks, and high-contrast editorial blocks.
- **Surfaces:** Gallery off-white and pure white in light mode; deep charcoal (never pure `#000000` for body surfaces) in dark mode to prevent halation.
- **Outline:** Crisp hairline dividers (`outline-variant`) structure the roster index and catalog rows without heavy boxes.

```yaml
colors:
  light:
    primary: "#000000"
    on-primary: "#FFFFFF"
    primary-container: "#1C1B1B"
    on-primary-container: "#858383"
    secondary: "#5F5E5E"
    on-secondary: "#FFFFFF"
    secondary-container: "#E5E2E1"
    on-secondary-container: "#666464"
    tertiary: "#000000"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#1D1B1A"
    on-tertiary-container: "#868381"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FDF8F8"
    on-background: "#1C1B1B"
    surface: "#FDF8F8"
    surface-dim: "#DDD9D8"
    surface-bright: "#FDF8F8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F3F2"
    surface-container: "#F1EDEC"
    surface-container-high: "#EBE7E6"
    surface-container-highest: "#E5E2E1"
    on-surface: "#1C1B1B"
    surface-variant: "#E0E3E3"
    on-surface-variant: "#444748"
    outline: "#747878"
    outline-variant: "#C4C7C7"
    inverse-surface: "#313030"
    inverse-on-surface: "#F4F0EF"
    inverse-primary: "#C9C6C5"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#C9C6C5"
    on-primary: "#313030"
    primary-container: "#0A0A0A"
    on-primary-container: "#7B7979"
    secondary: "#C9C6C5"
    on-secondary: "#313030"
    secondary-container: "#484646"
    on-secondary-container: "#B7B4B4"
    tertiary: "#CAC6C3"
    on-tertiary: "#32302F"
    tertiary-container: "#0B0A09"
    on-tertiary-container: "#7C7977"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#141313"
    on-background: "#E5E2E1"
    surface: "#141313"
    surface-dim: "#141313"
    surface-bright: "#3A3939"
    surface-container-lowest: "#0E0E0E"
    surface-container-low: "#1C1B1B"
    surface-container: "#201F1F"
    surface-container-high: "#2B2A2A"
    surface-container-highest: "#353434"
    on-surface: "#E5E2E1"
    surface-variant: "#444748"
    on-surface-variant: "#C4C7C7"
    outline: "#8E9192"
    outline-variant: "#444748"
    inverse-surface: "#E5E2E1"
    inverse-on-surface: "#313030"
    inverse-primary: "#5F5E5E"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A three-role architectural pairing: **Syne** delivers sculptural, wide-stance authority for hero statements and artist names; **Montserrat** provides clean geometric clarity for body copy and navigation; **Fira Code** anchors bracketed index labels (`[ THE ROSTER ]`), catalog numbers, and release dates.

```yaml
typography:
  display-lg:
    fontFamily: "Syne"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Syne"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Syne"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 48px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Syne"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Syne"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Syne"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Syne"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Montserrat"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.25px
  body-lg:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Montserrat"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "Montserrat"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.5px
  mono-md:
    fontFamily: "Fira Code"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.75px
  mono-sm:
    fontFamily: "Fira Code"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1px
```

## Layout & Spacing

Desktop uses a 12-column grid capped at `1280px` with generous `32px` page margins and `24px` gutters. Mobile collapses cleanly to a single-column fluid grid with `16px` page margins and `16px` gutters. All spacing values follow an `8px` base scale (with a `4px` micro-step).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Flat architectural hierarchy: depth is communicated through stark surface contrast (white gallery cards against off-white ground, or obsidian feature blocks), hairline `1px` borders (`outline-variant`), and generous negative space rather than drop shadows or glassmorphism.

## Shapes

Sharp, tailored architectural corners (`0px` to `4px`) on editorial cards, roster rows, and primary buttons, paired with `9999px` pill badges only for live audio/status indicators or filter chips.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Crisp, mechanical, and immediate. Hovering a roster row or release card shifts opacity and translates text `4px` horizontally in `150ms` (`ease-out`), while marquee tickers glide continuously and pause on hover. Honour `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Editorial, assured, and understated. Short declarative lines over hype ("Founded in London & Lagos" rather than "Reimagining the future of sound").
- **Capitalisation:** Uppercase monospace for section indices (`[ THE ROSTER ]`, `[ LATEST RELEASES ]`), sentence case for descriptions, title case for artist names and release titles.
- **Button and action labels:** Concise verb-led actions (`Explore Roster`, `View Artist`, `Listen Now`, `Submit Demo`).
- **Numbers and catalog IDs:** Tabular numerals with catalog codes (`JME-014`, `2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
