---
name: Emilien Valain
description: Développeur freelance aux Herbiers. A quiet survey map of the Vendée bocage, one numbered parcel per offer and project.
colors:
  papier: "#f7f7f2"
  blanc: "#ffffff"
  sauge: "#eceee5"
  pre: "#e3e7d8"
  pre-clair: "#f2f3ec"
  encre: "#1a1f16"
  encre-2: "#4b5246"
  haie: "#2f4a2e"
  eau: "#2c5f9e"
  route: "#d9692e"
  route-fonce: "#b4552a"
  bati: "#e8d3c8"
  teinte-vitrine: "#dde3cf"
  teinte-resa: "#e8d3c8"
  teinte-boutique: "#f1cdb2"
  ligne: "#dcddd4"
  ligne-forte: "#8a9083"
  alerte: "#a32a12"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "clamp(3.2rem, 1.4rem + 5.4vw, 5.6rem)"
    fontWeight: 720
    lineHeight: 0.95
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 88"
  headline:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "clamp(2.2rem, 1.4rem + 2.6vw, 3.5rem)"
    fontWeight: 720
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 88"
  figure:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "clamp(2.3rem, 1.8rem + 1.2vw, 2.75rem)"
    fontWeight: 720
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "'tnum' 1"
  title:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  eyebrow:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 112"
rounded:
  none: "0px"
spacing:
  rule: "1px"
  block: "3.5rem"
  gutter: "clamp(1.25rem, 3.4vw, 3rem)"
  section: "clamp(4.5rem, 8vw, 6.5rem)"
---

# Design System: Emilien Valain

## Overview

**Creative North Star: "A quiet survey map of the bocage"**

The site is still an IGN / cadastre sheet of the Vendée bocage, but printed in muted ink. The map lives in the hero: a full-width 3D sheet in sage tones that unfolds on load, with the real project screens standing on their pink parcels. Everything below it is calm paper: neutral grounds, hairline rules, one heavy-but-not-black grotesque, and colour kept for meaning (legend swatches, parcel tags, markers).

The impression to give: a craftsman's studio, precise and reassuring, with one memorable gesture on arrival. Not a dark developer portfolio, not a cream-and-serif editorial page, not a children's map.

**Key Characteristics:**
- The wow moment is the hero map (unfold + 3D parcels). The rest of the page stays quiet so the map stands out.
- Neutral paper grounds; colour never fills a whole section, except the ink contact block.
- One variable grotesque (Archivo), two widths: condensed (wdth 88) for headlines, expanded (wdth 112) for eyebrows and place names.
- Square corners, 1px rules.
- Every zone carries a number: « 01 — Offres » eyebrows, ZK codes on projects.

## Colors

### Grounds
- **Papier** (`#f7f7f2`): page ground, hero wash, inner pages.
- **Blanc** (`#ffffff`): alternating sections (offers, about), panels, the demo widget, fieldsets.
- **Sauge** (`#eceee5`): alternating sections (calculator, method), the « Aussi, sur devis » block.
- **Pré** (`#e3e7d8`) and the map tones (`#dde2d0` to `#eceee4`): the map only. Hedges `#9aa88e` at 1.6px, tree-dots `#b4bfa8`.

### Inks
- **Encre** (`#1a1f16`): text, primary buttons, the contact section and footer ground.
- **Encre 2** (`#4b5246`): secondary text, eyebrows, labels. 7:1 on papier.
- **Haie** (`#2f4a2e`): section numbers, delivery times, italic annotations, square bullets, hover of primary buttons.
- **Eau** (`#2c5f9e`): focus ring; the river label on the map.

### Markers
- **Route** (`#d9692e`): markers only. The location dot, method step rules, the chosen nights in the demo, calculator parcels. Ink text on it passes (4.7:1). Never a button fill.
- **Bâti** (`#e8d3c8`): project parcel tags, 3D parcels, nights in range.
- Legend tints: vitrine `#dde3cf` / réservation `#e8d3c8` / boutique `#f1cdb2`, each with a 1px inset ring.

### Lines
- **Ligne** (`#dcddd4`): dividers, panel frames, list separators.
- **Ligne forte** (`#8a9083`): borders of inputs, time slots and small controls (3:1 against white for WCAG 1.4.11).

### Named Rules
**The Paper Rule.** Grounds are neutral. Saturated colour is reserved for things that mean something: a price tint, a parcel tag, a marker.

**The Ink Action Rule.** The primary action is an ink button with paper text; hover goes to Haie. Orange is never an action fill.

## Typography

One family, Archivo Variable, width axis loaded.

- **Display** (720, wdth 88, -0.035em, line-height .95): hero headline only. One word may switch to italic 420 in Haie.
- **Headline** (720, wdth 88, -0.03em): one per section, max 20ch, balanced.
- **Eyebrow** (`.surtitre`, 700, .75rem, uppercase, .16em, wdth 112, Haie): « 01 — Offres » above section headlines.
- **Figure** (720, tabular): prices and the calculator loss; « dès » drops to 450 at about a third of the size, Encre 2.
- **Title** (700, 1.375rem): offer names, step titles, FAQ questions (650).
- **Body** (400, 1.125rem, 1.55): running text, 58 to 62ch. Secondary notes at .95rem, never smaller for prose.
- **Annotation** (italic 500, Haie): offer arguments, demo disclaimer.

**The Two Widths Rule.** wdth 88 for headlines, 112 for lettering and eyebrows, 100 for everything else. Never a second family.

## Layout

Stacked full-bleed bands with a 76rem centred frame (52rem for the FAQ). Each band is separated by a 1px Ligne rule; grounds alternate papier / blanc / sauge, ending on the ink contact block.

- **Hero:** min 100svh. Text column at left on a paper wash, the 3D map across the whole hero, the legend as a single ruled line of price swatches at the bottom, a bottom fade into the page. Nav floats in a translucent paper frame with the ink « Prendre rendez-vous » button.
- **Offers:** three columns with 1px rules, a 1px ink rule on top. Then the maintenance strip, then the « Aussi, sur devis » block (sauge): headline, outline button, four items with stroke icons, the custom-tool item highlighted in white with an ink frame.
- **Projects:** alternating rows, screenshot with a pink ZK tag hanging off its bottom-left corner, a definition list with uppercase labels.
- **Method:** five steps, each topped by a 2px orange rule; the optional maintenance step is dashed grey.

Responsive: at 1000px grids go to one column and method rules turn vertical on the left. At 900px the hero stacks (text, 20rem map band, legend list) and the sticky ink bar takes over the booking action.

## Elevation & Depth

Flat paper everywhere. Only framed images and the demo widget lift, with one shadow: `0 30px 60px -36px rgb(26 31 22 / .5)` (`--ombre`). The 3D hero carries the real depth.

## Shapes

Square corners. 1px rules. Square 6px bullets in Haie. The only round shape is the orange location dot.

## Components

- **Primary button** (`.bouton`): ink fill, paper text, 650, min-height 3.25rem; hover Haie. Optional trailing arrow icon.
- **Outline button** (`.bouton-contour`): 1px ink border, transparent; hover fills ink.
- **Time slots:** white, 1px Ligne forte, 650 tabular; selected fills ink. On the ink contact block: outlined in `#7d8677`, hover fills paper.
- **Inputs:** white, 1px Ligne forte, square; focus is the 3px Eau outline; errors in Alerte.
- **Parcel tag:** Bâti fill, 1px `#8c6f62` border, 700 .75rem, .08em tracking.

## Signature: the hero map

1. The flat map (`carte-fond.svg`) unfolds as four accordion panels over 1.3s.
2. The WebGL map (`ParcellesScene.tsx`, texture `carte-bocage.svg`) fades in; the camera descends from above to an oblique view; project screens stand on Bâti parcels and lift on hover. Town and river names are painted on the ground.
3. Under `prefers-reduced-motion`, everything is static.

The map colours come from `scripts/carte.mjs`; keep the palette there in sync with this file.

## Do's and Don'ts

### Do:
- **Do** keep the hero map as the one striking moment, and keep the rest quiet.
- **Do** use ink buttons for actions and orange only for markers.
- **Do** separate bands and columns with 1px rules.
- **Do** set prices and codes in tabular figures.
- **Do** respect prefers-reduced-motion.

### Don't:
- **Don't** fill whole sections with saturated meadow, pink or orange.
- **Don't** use 2px ink frames, hard offset shadows, text strokes or glows.
- **Don't** build grids of rounded, shadowed cards.
- **Don't** add a second typeface or a serif.
