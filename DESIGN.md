---
version: alpha
name: SKMKJ Dashboard
description: Modern dashboard design system for SK Mohd Khir Johari school portal — data-dense, tabular, minimal colour, high readability.
colors:
  primary: "#0f766e"
  primary-hover: "#0d6b64"
  primary-soft: "rgba(15, 118, 110, 0.10)"
  primary-muted: "rgba(15, 118, 110, 0.06)"
  neutral-900: "#1e293b"
  neutral-700: "#475569"
  neutral-500: "#64748b"
  neutral-300: "#cbd5e1"
  neutral-100: "#f1f5f9"
  neutral-50: "#f8fafc"
  surface: "#ffffff"
  surface-dim: "rgba(241, 245, 249, 0.65)"
  border: "rgba(203, 213, 225, 0.55)"
  border-strong: "rgba(148, 163, 184, 0.45)"
  danger: "#dc2626"
  danger-soft: "rgba(220, 38, 38, 0.08)"
  success: "#16a34a"
  info: "#2563eb"
  info-soft: "rgba(37, 99, 235, 0.08)"
  gold: "#b78a3d"
  gold-soft: "rgba(183, 138, 61, 0.10)"
typography:
  display:
    fontFamily: Fraunces
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  h2:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  h3:
    fontFamily: Manrope
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.35
  body-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.55
  body-sm:
    fontFamily: Manrope
    fontSize: 12.5px
    fontWeight: 500
    lineHeight: 1.5
  label-caps:
    fontFamily: Manrope
    fontSize: 11px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.06em"
  data-num:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.01em"
  data-num-lg:
    fontFamily: Manrope
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  data-num-xl:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
rounded:
  sm: 6px
  md: 10px
  lg: 14px
  xl: 20px
  pill: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  gutter: 16px
components:
  card-surface:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  card-dim:
    backgroundColor: "{colors.surface-dim}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
    typography: "{typography.body-md}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.neutral-700}"
    border: "1px solid {colors.border-strong}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
    typography: "{typography.body-sm}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    typography: "{typography.body-sm}"
  chip-default:
    backgroundColor: "{colors.neutral-50}"
    textColor: "{colors.neutral-700}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
    typography: "{typography.label-caps}"
  chip-accent:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    border: "1px solid rgba(15, 118, 110, 0.20)"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
    typography: "{typography.label-caps}"
  chip-danger:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    border: "1px solid rgba(220, 38, 38, 0.18)"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
    typography: "{typography.label-caps}"
  chip-info:
    backgroundColor: "{colors.info-soft}"
    textColor: "{colors.info}"
    border: "1px solid rgba(37, 99, 235, 0.18)"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
    typography: "{typography.label-caps}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.neutral-900}"
    border: "1px solid {colors.border-strong}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
    typography: "{typography.body-md}"
  metric-card:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.md}"
    padding: "14px 16px"
  table-header:
    backgroundColor: "{colors.neutral-50}"
    textColor: "{colors.neutral-500}"
    typography: "{typography.label-caps}"
  table-cell:
    textColor: "{colors.neutral-900}"
    typography: "{typography.data-num}"
  class-row:
    backgroundColor: "{colors.surface}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.sm}"
    padding: "10px 14px"
  class-row-hover:
    backgroundColor: "{colors.primary-muted}"
    border: "1px solid rgba(15, 118, 110, 0.18)"
  roster-row:
    backgroundColor: "{colors.surface-dim}"
    textColor: "{colors.neutral-700}"
    typography: "{typography.body-sm}"
    padding: "6px 14px 6px 28px"
---

## Overview

SKMKJ Dashboard is a **data-first, high-density interface** built for school administrators and teachers who need to look up student records, check enrolment numbers, and review extracurricular assignments — quickly, on any device.

The design language prioritises **scanability over decoration**. Information is arranged in compact rows and tables with tabular-numeric alignment. Colour is used sparingly — the teal primary brand colour marks interactive elements and key metrics; everything else lives in a neutral slate palette on a clean white surface.

The tone is **professional and efficient**. No gratuitous gradients, no oversized hero imagery, no playful animations. The interface should feel like a well-organised filing cabinet — every element has a purpose, nothing competes for attention.

## Colors

The palette centres on a **single accent colour** (teal) against **warm-neutral slates** and clean white surfaces.

- **Primary (#0f766e):** The SKMKJ teal. Used exclusively for the primary brand actions, active states, accent highlights, and key metric values. This is the only colour that "pops".
- **Neutral-900 (#1e293b):** Primary text colour. Deep slate for maximum readability without the harshness of pure black.
- **Neutral-700 (#475569):** Secondary text — labels, captions, metadata, table headers.
- **Neutral-500 (#64748b):** Placeholder text, disabled states, tertiary labels.
- **Neutral-300 (#cbd5e1):** Borders and dividers. Soft, non-distracting separation.
- **Neutral-100 (#f1f5f9):** Tonal backgrounds for filter bars, table headers, and secondary surfaces.
- **Neutral-50 (#f8fafc):** The page background. Clean, light, almost-white — lets content panels stand out via white cards on a subtly cooler base.
- **Surface (#ffffff):** Card and panel backgrounds. Pure white provides maximum contrast against the neutral-50 page.
- **Border (rgba 203,213,225,0.55):** Default borders on cards and inputs. Warm-tinted, low-opacity.
- **Danger (#dc2626):** Errors, "Keluar/Pindah" status, destructive actions.
- **Success (#16a34a):** Positive states, active status indicators.
- **Info (#2563eb):** IC number chips, informational badges.
- **Gold (#b78a3d):** Decorative accent only — section dividers, ornamental touches. Never used for interactive elements.

### Design Tokens

See frontmatter `colors` section for all tokens.

## Typography

Two-font system: **Fraunces** for the single display element (page title) and **Manrope** for everything else.

- **Display (Fraunces 700):** Used only for the page `<h1>`. Provides a distinctive, serifed anchor point that differentiates this dashboard from generic sans-only interfaces. Keep it at 28px — large enough to feel important, small enough not to waste vertical space on a data-dense page.
- **Headlines (Manrope 700–800):** Section titles (`h2`, `h3`) in Manrope SemiBold/Bold. Tight letter-spacing (−0.01em) for a modern, intentional feel.
- **Body (Manrope 500):** All readable text — names, descriptions, form labels. Regular (500) weight provides enough presence without heaviness.
- **Labels (Manrope 700, caps):** Filter labels, column headers, metric captions. Uppercase with slight letter-spacing (0.06em) creates a clear typographic hierarchy that separates structural labels from content.
- **Data numbers (Manrope 700–800):** Enrolment counts, metric values, totals. Bold weight with tight letter-spacing and `font-variant-numeric: tabular-nums` for column-aligned numerals.

### Design Tokens

See frontmatter `typography` section for all tokens.

## Layout

A **single-column, max-width container** layout at 1120px. Content is stacked vertically with no sidebars.

The page follows a strict vertical rhythm based on a **4px spacing scale**: xs (4), sm (8), md (16), lg (24), xl (32), 2xl (48). Component internal padding is consistently 14–24px; gaps between sibling components are consistently 12–16px.

On mobile (<820px): the layout collapses to single-column, filters stack vertically, and the enrolment 2-column grid becomes 1-column. Touch targets remain at minimum 44px height.

Enrolment blocks use a **2-column grid** on desktop with consistent card sizing. Each card contains its own year-grouped table. The footer summary spans full width below the grid.

### Design Tokens

See frontmatter `spacing` section for all tokens.

## Elevation & Depth

Visual hierarchy is achieved through **tonal layering and subtle borders**, not heavy drop shadows.

- **Level 0 (base):** Neutral-50 page background. Everything sits on this.
- **Level 1 (surface):** White cards with 1px border. Primary content containers.
- **Level 2 (dim):** Surface-dim (neutral-100 at 65% opacity). Used for hover states, expanded roster rows, secondary panels.
- **Level 3 (overlay):** Accent-muted teal tint for active/selected states.

Shadows are **single-layer, slate-tinted**, kept extremely subtle:
- Rest: `0 1px 3px rgba(30, 41, 59, 0.04)`
- Hover: `0 4px 12px rgba(30, 41, 59, 0.08)`

No inset shadows, no multi-layer shadows, no coloured glow effects.

## Shapes

The shape language is **controlled softness** — rounded enough to feel modern, tight enough to feel data-precise.

- **sm (6px):** Buttons, inputs, chips, inline elements.
- **md (10px):** Cards, panels, table containers.
- **lg (14px):** Page-level containers, large sections.
- **xl (20px):** Hero elements, prominent call-to-action areas.
- **pill (9999px):** Chips, badges, status indicators.

### Design Tokens

See frontmatter `rounded` section for all tokens.

## Components

### Buttons

Three tiers:
- **Primary:** Teal fill, white text, used for the single most important action on screen (e.g. "Log Masuk"). 6px radius, 10px vertical padding.
- **Ghost:** Transparent background, neutral border, neutral text. Used for secondary actions (e.g. "Log Keluar"). 6px radius, 8px vertical padding.
- **Quiet:** Transparent, teal text, no border. Used for inline actions within cards/tables. 6px radius, 8px vertical padding.

All buttons have hover states (background shift) and active states (subtle scale-down 0.98). Transition: 150ms.

### Chips

Used for tags, badges, and filter indicators. Always pill-shaped.

- **Default:** Neutral-50 background, neutral-700 text, neutral border. General metadata (tahun, kelas, jantina).
- **Accent:** Teal-soft background, teal text, teal border. IC numbers, active status.
- **Danger:** Red-soft background, red text, red border. "Keluar/Pindah" status.
- **Info:** Blue-soft background, blue text, blue border. Informational badges.
- **House colours** (BIRU/MERAH/KUNING/HIJAU): Each gets a tinted variant matching school house colours.

All chips use label-caps typography (11px, 700, uppercase, 0.06em tracking).

### Cards

- **Card-surface:** White background, neutral border, 10px radius, 24px padding. Primary content container.
- **Card-dim:** Semi-transparent neutral-100 background. Used for secondary/overlay surfaces.

Student result cards are **row-style** — horizontal layout with name on the left, chips flowing right. No vertical card stacking for results (too much whitespace for a dashboard).

### Input fields

Neutral border (border-strong), white background, Manrope 14px. Focus state: teal border + 3px teal-soft ring. Placeholder in neutral-500.

### Metric cards

Compact horizontal layout (label below value). Value in data-num-lg (22px, 800 weight), label in label-caps (11px, uppercase). Neutral border, white background.

### Filter bar

Horizontal row of `<select>` dropdowns styled as chips — neutral background, consistent sizing. Labels sit above each select in label-caps.

### Data tables

Clean, border-separated tables. Header row in neutral-100 background with label-caps text. Cells use data-num typography with tabular-nums. Row hover: neutral-100 background shift. Total row: primary-soft background with teal text.

### Class rows (enrolment)

Clickable rows representing a class group. White background, neutral border, compact padding. Contains class name, L/P/Jumlah counts. Click expands an inline roster of student names below the row — no modal, no page navigation.

### Roster rows (expanded)

Semi-transparent neutral-100 background. Student names listed vertically with subtle indentation. Each name is a quiet-text row, not a full card.

## Do's and Don'ts

- Do use the primary teal colour only for the single most important interactive element per section
- Don't use more than two font weights on a single surface — 500 (body) and 700–800 (data/headers) is the maximum
- Do maintain WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
- Don't mix rounded and sharp corners in the same view — all interactive elements use sm (6px), all containers use md-lg (10–14px)
- Do use `font-variant-numeric: tabular-nums` on all numbers in tables and metrics
- Don't use decorative gradients, noise overlays, or background imagery on dashboard pages
- Do keep the page background clean (neutral-50) — let white card surfaces create hierarchy
- Don't use more than one accent colour per screen — teal is the accent, gold is decorative only
- Do use compact spacing (12–16px gaps) — this is a dashboard, not a landing page
- Don't add animation or motion to data displays — information should appear instantly
- Do use `max-width: 1120px` for the content container on desktop
- Don't stretch content edge-to-edge on wide screens
- Do group related filters in a single horizontal bar
- Don't scatter filter controls across different vertical sections
