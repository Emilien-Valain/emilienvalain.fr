---
name: Emilien Valain
description: Développeur freelance aux Herbiers. The site is a survey map of the Vendée bocage, one numbered parcel per offer and project.
colors:
  pre: "#b9d08a"
  pre-clair: "#c6d9a0"
  haie: "#2f5a2c"
  route: "#e2702a"
  route-clair: "#f39a5c"
  eau: "#2f6db8"
  bati: "#e9a6a0"
  encre: "#1a1f16"
  papier: "#f6f7f0"
  defonce: "#d9e6b8"
  saisie: "#ffffff"
  friche: "#d9d9cf"
  friche-encre: "#5d6157"
  alerte: "#a32a12"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "clamp(3.4rem, 1.2rem + 6.6vw, 6.5rem)"
    fontWeight: 850
    lineHeight: 0.9
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 92"
  headline:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "clamp(2.3rem, 1.4rem + 3.4vw, 4.2rem)"
    fontWeight: 850
    lineHeight: 0.98
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 92"
  figure:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "clamp(2.4rem, 1.8rem + 1.6vw, 3.2rem)"
    fontWeight: 850
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "'tnum' 1"
  title:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "1.5rem"
    fontWeight: 750
    lineHeight: 1.15
  intro:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "clamp(1.15rem, 1rem + 0.4vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  annotation:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.5
  place-label:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "1.05rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 112"
  parcel-code:
    fontFamily: "'Archivo Variable', 'Archivo', sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.08em"
    fontFeature: "'tnum' 1"
rounded:
  none: "0px"
  borne: "1.3rem"
spacing:
  gap-tight: "0.4rem"
  rule: "2px"
  block: "3.5rem"
  column: "clamp(2rem, 5vw, 4.5rem)"
  gutter: "clamp(1.25rem, 3.4vw, 3rem)"
  section: "clamp(4.5rem, 8vw, 7.5rem)"
  hedge: "40px"
components:
  button-primary:
    backgroundColor: "{colors.route}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  button-primary-hover:
    backgroundColor: "{colors.route-clair}"
  button-nav:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
    padding: "0.45em 0.9em"
  button-nav-hover:
    backgroundColor: "{colors.route}"
  slot:
    backgroundColor: "{colors.pre-clair}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.3rem"
  slot-selected:
    backgroundColor: "{colors.route}"
    textColor: "{colors.encre}"
  legend-panel:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.15rem"
  input:
    backgroundColor: "{colors.saisie}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
    padding: "0.75rem 0.85rem"
  parcel-tag:
    backgroundColor: "{colors.bati}"
    textColor: "{colors.encre}"
    rounded: "{rounded.none}"
    padding: "0.15rem 0.5rem"
    typography: "{typography.parcel-code}"
  link-water:
    textColor: "{colors.eau}"
---

# Design System: Emilien Valain

## Overview

**Creative North Star: "The Survey Map of the Bocage"**

The whole site is one IGN / cadastre sheet of the Vendée bocage. Meadow fills cover entire regions, thick hedgerows of rounded tree-dots draw every boundary, a single orange road carries every action, and each offer or project sits on its own numbered parcel (ZK 0412). Content is laid out like land, not like an app: fields of colour separated by hedges, with a framed map legend wherever something must be read closely or acted on.

The density is generous and legible for non-technical owners reading on a phone in the evening: a 1.125rem body, heavy display lettering in a single variable grotesque (Archivo) whose width axis does the work a second typeface would do, wide tracked capitals for place names, tight condensed weight for headlines. Depth is a sheet of paper lifted a little off the map, never a glossy layer. Motion is one gesture: the map unfolds on load, then holds still.

The world explicitly refuses the dark developer portfolio (gradient headline over a grid of project cards) and the cream-and-serif editorial look.

**Key Characteristics:**
- Full map palette: meadow, hedge, road, water, built parcel, ink, map paper.
- Hedgerow strips are the dividers between sections and peer columns; there are no card grids.
- Every zone carries a ZK parcel code that doubles as a navigation anchor.
- One variable grotesque, two widths: condensed (wdth 92) for headlines, expanded (wdth 112) for place lettering.
- Square corners and 2px ink rules, like a printed legend frame.
- Map lettering sits on a crisp knockout stroke, never a blurred glow.

## Colors

A full, flat cartographic palette: two meadow greens as ground, a deep hedge green for structure, one road orange for action, cadastre pink for built parcels, and ink on map paper for anything framed.

### Primary
- **Road Orange** (route): the single action colour. Primary buttons, the mobile sticky bar, selected time slots, the hover fill of slots and the nav "Prendre rendez-vous" button, the "Boutique" legend swatch, and the road drawn across the map. Text on it is always ink.
- **Light Road** (route-clair): hover fill of primary buttons only; ink text stays (7.7:1).

### Secondary
- **Hedge Green** (haie): hedgerow strokes and tree-dots, section corner parcel codes, delivery-time lines, italic annotations, list bullets (filled dots), the calculator's field ground, and the darkest section (contact) with paper text.
- **Cadastre Pink** (bati): built parcels. The calculator section ground, the 3D parcel slabs under project screens, project parcel-code tags, booked nights in the demo, and the "Réservation" legend swatch.

### Tertiary
- **River Blue** (eau): links and water. The river across the map, the secondary "be called back" link, external links, and the global focus ring (3px outline, 3px offset).

### Neutral
- **Meadow** (pre): the body ground and the hero map's base field; alternating section ground (projects, about).
- **Pale Meadow** (pre-clair): the most common section ground (offers, demo, method, FAQ, inner pages), and the resting fill of slots, calendar days and small controls.
- **Field Ink** (encre): all body text, every 2px rule and frame, and the footer ground.
- **Map Paper** (papier): legend panels, framed notes, the demo widget, fieldsets, and text on hedge or ink grounds.
- **Lettering Knockout** (defonce): the stroke painted behind map lettering so it reads over hedges.
- **Input White** (saisie): text-entry fields only.
- **Fallow** (friche) and **Fallow Ink** (friche-encre): unavailable and disabled states (taken calendar days use a 135deg hatch of fallow tones, disabled buttons, placeholders).
- **Warning Red** (alerte): form errors and the invalid-field border.

### Named Rules
**The One Road Rule.** Orange means "go". It fills only actions, chosen slots and the road itself; it never decorates a heading, a border or a background region.

**The Water Link Rule.** River Blue is a link colour on Map Paper only. On meadow or pink grounds, links are ink, underlined, at weight 600 or more.

**The Whole Region Rule.** Colour is applied as whole fields (a section, a parcel, a swatch), flat and edge to edge. No gradients on surfaces, except the pale wash that lifts the hero lettering off the map.

## Typography

**Display Font:** Archivo Variable (with Archivo, sans-serif), width axis loaded
**Body Font:** Archivo Variable
**Label/Mono Font:** none; parcel codes and prices use tabular figures of the same family

**Character:** One heavy grotesque does everything, and the width axis gives it two voices: condensed and very heavy for headlines, expanded and widely tracked capitals for place names, exactly as a survey map letters a town versus a field.

### Hierarchy
- **Display** (850, wdth 92, clamp 3.4rem to 6.5rem, line-height 0.9, -0.025em): the hero headline only. One emphasised word may switch to italic 500 in Hedge Green.
- **Headline** (850, wdth 92, clamp 2.3rem to 4.2rem, line-height 0.98, -0.02em, max 18ch, balanced): one per section and the h1 of inner pages (scaled up to about 4.4 to 6rem there).
- **Figure** (850, clamp 2.4rem to 3.2rem, tabular): prices and the calculator's loss figure; the "dès" prefix drops to 500 at about a third of the size.
- **Title** (750, 1.5rem, line-height 1.15): offer names, method steps, FAQ questions (1.2rem), project names (850 at up to 2.8rem).
- **Intro** (400, clamp 1.15rem to 1.35rem, line-height 1.45, max 50ch): the paragraph under each section headline.
- **Body** (400, 1.125rem, line-height 1.5, 58 to 62ch): running text. Secondary notes drop to 0.95rem, never smaller for prose.
- **Annotation** (italic 500, Hedge Green): offer arguments, demo disclaimers, project names under parcel codes in the 3D map.
- **Place Label** (800, wdth 112, uppercase, 0.14em; toponyms up to 0.32em): the site name and map toponyms (Les Herbiers, Mortagne-sur-Sèvre).
- **Parcel Code** (800, 0.72 to 1rem, 0.06 to 0.08em, tabular): ZK codes in nav, section corners and project tags.

### Named Rules
**The Two Widths Rule.** Width carries hierarchy: wdth 92 for headlines, wdth 112 for place lettering, wdth 100 for everything else. Never add a second family.

**The Knockout Lettering Rule.** Text set directly over the map gets a crisp paint-order stroke in Lettering Knockout (6px on the display, 4px on sub-copy and toponyms, thinner on mobile). Never a blurred text-shadow glow.

**The Italic Annotation Rule.** Italic is the map's annotation voice: weight 500, Hedge Green, short. It is never used for whole paragraphs.

## Layout

Full-bleed fields stacked vertically, each with a centred content frame of 76rem (52rem for narrow reading like the FAQ, 46 to 68rem on inner pages). Section padding is clamp(4.5rem, 8vw, 7.5rem) vertically and a clamp(1.25rem, 3.4vw, 3rem) gutter, the same gutter used by headers and the footer. Two-column splits use a clamp(2rem, 5vw, 4.5rem) gap; major blocks inside a section are separated by 3.5rem.

The hero is a 100svh map: a four-panel accordion of the bocage unfolds on load, headline and sub-copy at left on a pale wash, a tilted WebGL map at right with project screens standing on parcels, and the legend panel pinned bottom right. Offers run as three columns divided by vertical hedges; projects alternate image side row by row; the method is a road with numbered milestones.

Responsive: at 1000px every multi-column grid collapses to one column, vertical hedges become horizontal ones, and the method road turns vertical along the left edge. At 900px the hero stacks (text, a 20rem map band, then the legend), nav parcel codes hide, and a sticky orange bar ("Réserver un appel gratuit") is fixed 0.75rem from the bottom edge. At 560px the demo widget and slot lists go single column.

### Named Rules
**The Hedge Divider Rule.** Sections and peer columns are separated only by the hedgerow strip: a 40px band of a 3px Hedge Green line threaded with irregular tree-dots, tiled every 200px and centred on the seam (offset -20px). Never a plain hr, never a gap-and-shadow card grid.

**The Parcel Code Rule.** Every major zone carries its ZK code: top right of the section in Hedge Green, in the nav as an anchor prefix, and on projects as a pink tag hanging off the screenshot's bottom-left edge.

## Elevation & Depth

A hybrid of flat map and lifted paper. The map ground and all fields are flat. Framed pieces (the legend, the demo widget, project screenshots, the portrait slot, the mobile action bar) lift off the map with a soft, ink-tinted shadow that falls downward with a negative spread, like a sheet resting on the map. The 3D hero adds real depth through a tilted plane and a shadow material, faded into the flat map with edge masks.

### Shadow Vocabulary
- **Sheet low** (`box-shadow: 0 14px 30px -14px rgb(26 31 22 / .45)`): the hero legend panel.
- **Sheet** (`box-shadow: 0 18px 36px -20px rgb(26 31 22 / .5)`): the interactive demo widget.
- **Sheet high** (`box-shadow: 0 22px 40px -22px rgb(26 31 22 / .6)`): project screenshots and the portrait slot.
- **Floating bar** (`box-shadow: 0 10px 24px -8px rgb(26 31 22 / .5)`): the mobile sticky action bar.

### Named Rules
**The Resting Sheet Rule.** Shadows are always soft, downward and ink-tinted with a negative spread. No hard offset shadows, no coloured glows, no shadow on flat fields or text.

## Shapes

Square corners everywhere (0px), with 2px Field Ink rules for frames, panel title underlines and the FAQ list, and 1px dashed ink at 50% opacity for row separators inside a legend or price list. Two rounded forms are native map symbols and stay the only exceptions: the filled dots of the hedgerows and list bullets ("arbres", 0.7rem circles in Hedge Green), and the milestone ("borne") of the method road, a stone with a 1.3rem arched top and an orange cap. Legend swatches are small framed rectangles (1.6 by 1rem, 2.4 by 1.4rem in sections) with a 1.5 to 2px ink outline; the meadow swatch carries an inner hedge ring.

## Components

### Buttons
Tactile and plain, like a stamped legend box.
- **Shape:** square (0px), 2px Field Ink border.
- **Primary:** Road Orange fill, ink text, weight 800 at 1.1rem, padding 0.75rem 1rem (up to 0.95rem 1.6rem on forms), full width inside legend panels.
- **Hover / Focus:** fill shifts to Burnt Road over 0.15s; focus is the global 3px River Blue outline at 3px offset.
- **Nav button:** Map Paper fill with ink border, padding 0.45em 0.9em; fills Road Orange on hover.
- **Secondary action:** a River Blue text link at weight 600 directly under the primary ("Ou laissez votre numéro : je vous rappelle sous 24 h").
- **Disabled:** Fallow fill, Fallow Ink text.

### Chips (time slots)
- **Style:** Pale Meadow fill, 2px ink border, weight 700 at about 0.9rem, tabular figures, centred, no wrap; three across in a legend, one column on narrow screens.
- **State:** hover fills Meadow (forms) or Road Orange with a 2px lift (legend); checked fills Road Orange. Calendar days follow the same scheme: Pale Meadow rest, Cadastre Pink in range, Road Orange on the arrival and departure ends, hatched Fallow with strike-through when taken.

### Cards / Containers
- **Corner Style:** square (0px).
- **Background:** Map Paper on any field.
- **Shadow Strategy:** Sheet tiers from Elevation & Depth for the legend, demo and screenshots; framed notes and fieldsets stay flat.
- **Border:** 2px Field Ink.
- **Internal Padding:** about 0.8 to 1.4rem.
- Containers are single legend panels or cartouches, never a repeated grid of tiles.

### Inputs / Fields
- **Style:** Input White fill, 2px ink border, square, padding 0.75rem 0.85rem, max 34rem wide; grouped in Map Paper fieldsets with an 850-weight legend.
- **Focus:** global 3px River Blue outline.
- **Error / Disabled:** Warning Red border plus a 1px inset ring of the same red, a red message at weight 600; placeholders in Fallow Ink. Radios use Road Orange as the accent colour.

### Navigation
- Home: absolute over the hero map, site name in Place Label at left; links at weight 600 with a Hedge Green parcel code prefix (ZK 01, 02, 03), underline on hover; the framed nav button at right. All nav text carries the knockout stroke.
- Inner pages: a strip of the bocage map with a hedge along its bottom edge, the same name and button.
- Mobile: parcel codes and the nav button hide, and the sticky orange bar takes over the booking action.

### Map Legend (signature)
The legend panel is the system's reading frame: Map Paper with a 2px ink border, an uppercase 800 title (0.16em tracking) underlined by a 2px ink rule, rows of swatch, name and tabular price separated by dashed ink, then time slots and the primary button. Any surface that lists prices or asks for a decision uses this frame.

### Hedgerow Divider (signature)
A 200 by 40 SVG tile of a Hedge Green line and irregular tree-dots, repeated horizontally at section seams and vertically between offer columns, overlapping both fields by 20px. On the hedge-green contact section it is darkened to 60% brightness.

### Method Road (signature)
A 10px Road Orange band edged in 3px Map Paper runs behind the steps; each step sits on a numbered milestone stone. It runs horizontally on desktop and vertically at the left edge below 1000px.

### Unfolding Map (signature motion)
On load the hero map opens as four accordion panels from a 62deg fold over 1.3s on cubic-bezier(.16, 1, .3, 1), with panel shading fading out; the legend and toponyms then settle up 12px. Under reduced motion every one of these is static.

## Do's and Don'ts

### Do:
- **Do** separate sections and peer columns with the hedgerow strip (40px, centred on the seam).
- **Do** frame anything to be read closely or acted on as a Map Paper legend panel with a 2px Field Ink border and square corners.
- **Do** give every major zone a ZK parcel code, in Hedge Green or on a Cadastre Pink tag.
- **Do** keep Road Orange for actions, selected slots and the road, with ink text on it.
- **Do** set prices and codes in tabular figures, with "dès" at weight 500 and reduced size.
- **Do** put a crisp knockout stroke behind any lettering set on the map.
- **Do** respect prefers-reduced-motion: the unfold, settle and recolour transitions all switch off and the 3D falls back to a static image.

### Don't:
- **Don't** build a grid of boxed, rounded or shadowed project or offer cards; projects alternate as rows, offers sit in hedge-divided columns.
- **Don't** round corners, except the hedgerow and bullet tree-dots and the milestone stone.
- **Don't** use River Blue text on meadow or pink grounds.
- **Don't** use blurred text glows, gradient text or hard offset shadows.
- **Don't** introduce a second typeface or a serif; vary the Archivo width axis instead.
- **Don't** drift toward a dark developer portfolio or a cream-and-serif editorial page.
