---
name: "CareerNest Design System"
description: "Crisp, high-trust recruitment and early-career portal design system anchored in deep navy blue, clean white, and soft sky blue."
---

## Overview

CareerNest is a smart job and internship portal built for students, fresh graduates, recruiters, and platform administrators. The visual language balances editorial clarity with structured SaaS precision: generous cool-white surfaces, deep midnight navy typography and primary actions, and soft light-blue containers for active states, skill matches, and geometric accents. Every screen is designed to feel like an authoritative, modern recruitment platform—calm, scannable, and free of visual clutter.

## Colors

The palette pairs authoritative midnight navy with crisp white surfaces and light-blue tonal accents. Semantic status colors are reserved strictly for application states (pending, accepted, rejected) and system feedback.

- **Primary (Midnight Navy):** Used for primary headlines, navigation ink, primary buttons, and active sidebar anchors.
- **Secondary & Light Blue Containers:** Used for interactive highlights, category badges, match-score indicators, and geometric backing shapes.
- **Surfaces & Outlines:** Cool pale ice-grey page ground (`#F7F9FB`) layered with pure white cards (`#FFFFFF`) and subtle `1px` slate-blue borders (`#CBD5E1`).

```yaml
colors:
  primary: "#0F2547"
  on-primary: "#FFFFFF"
  primary-container: "#D7E2FF"
  on-primary-container: "#0F2547"
  secondary: "#1D4ED8"
  on-secondary: "#FFFFFF"
  secondary-container: "#DBEAFE"
  on-secondary-container: "#0F2547"
  tertiary: "#0369A1"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#E0F2FE"
  on-tertiary-container: "#0F2547"
  background: "#F7F9FB"
  on-background: "#0F2547"
  surface: "#F7F9FB"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F5F9"
  surface-container: "#E8EEF5"
  surface-container-high: "#DCE5F0"
  surface-container-highest: "#CFDCEB"
  on-surface: "#0F2547"
  on-surface-variant: "#475569"
  outline: "#64748B"
  outline-variant: "#CBD5E1"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#B91C1C"
  on-error: "#FFFFFF"
  error-container: "#FEE2E2"
  on-error-container: "#7F1D1D"
```

## Typography

**Inter Tight** drives display and section headings with tight tracking and confident weight. **Inter** handles all body copy, form controls, navigation links, and metadata for high legibility across desktop and mobile. **Red Hat Mono** is reserved for tabular metrics, salary ranges, application IDs, and match percentages.

```yaml
typography:
  display-lg:
    fontFamily: "Inter Tight"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 54px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Inter Tight"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Inter Tight"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Inter Tight"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter Tight"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Inter Tight"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Inter Tight"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Red Hat Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts anchor inside a centered `1280px` max-width container with `24px` horizontal padding (`16px` on mobile). Public discovery views use a top navigation bar with a `3:1` ruled content-to-filter-rail split on search views. Authenticated workspaces (Student Dashboard, Admin Dashboard, Post a Job) use a `240px` persistent left sidebar on desktop that collapses into a mobile drawer/header toggle below `lg`. A strict `8px` spacing scale (with `4px` micro-steps) governs all gaps and padding.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` `#F7F9FB` → `surface-container-lowest` `#FFFFFF` → `surface-container-low` `#F1F5F9`) and crisp `1px` hairline borders (`outline-variant`). Drop shadows and gradients are avoided everywhere so tables, job cards, and dashboards stay sharp and legible.

## Shapes

Cards, inputs, and primary containers use crisp `8px` (`DEFAULT`) or `12px` (`md`) corners, while status badges and filter chips use `full` (`9999px`) pills. Inner nested elements step down by `4px` (`sm`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Button hovers and border focus states respond within `120ms`, while drawers and panel transitions settle in `220ms` with a clean deceleration curve. No decorative loops or layout-shifting animations are used.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, encouraging, and transparent. Avoid buzzwords ("Reimagine", "Synergy", "Elevate"); lead with concrete role details, compensation, location, and hiring timelines.
- **Capitalisation:** Sentence case for all headings, navigation items, and form labels; concise verb phrases for buttons ("Apply Now", "Publish Job", "Save Role", "Track Application").
- **Numbers & Dates:** Use `tabular-nums` for salaries (`$28–$34/hr`, `$82,000/yr`), applicant counts, and dates (`Dec 8, 2026`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
