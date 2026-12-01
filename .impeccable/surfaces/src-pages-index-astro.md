---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: []
---

# Surface: page d'accueil (`/`)

Mode: Persuade. Audience: owners of local Vendée TPE, non-technical, mostly on a phone in the evening. Action: book a 30-min call (custom booking module) or leave a number for a callback within 24 h. Proof: DirectLoc, Taran Industrie, Stigey, playable demo, OTA commission calculator. Constraints: French only, Lighthouse-grade speed, reduced-motion fallback for the 3D.

## Direction contract

THESIS: A custom tool is a parcel you own, not a plot you rent. The page is a survey map of the Vendée bocage where each project and offer sits on its own numbered parcel. It refuses the dark dev portfolio (gradient headline over a grid of project cards) and the cream-and-serif editorial look.

OWN-WORLD: A Full palette taken from the IGN map and the cadastre. Meadow green #b9d08a covers whole regions. Deep hedge green #2f5a2c draws thick rounded hedgerow strokes, which are the only dividers. Road orange #e2702a is the single action colour. River blue #3d7cc9 is used for links and water. Cadastre pink #e9a6a0 with black outline marks built parcels. Ink is #1a1f16. Panels sit on map paper #f6f7f0 with a 2px ink rule, like the map legend frame. Parcel codes (ZK 0412) label every zone. Display text is a heavy grotesque in tight capitals for place lettering; water labels are set in italic.

STORY: The visitor sees their own countryside, reads "Vos outils. Sur votre terrain.", and understands at once that this is local, custom and owned. The legend gives the prices. The parcels lead to real projects, the calculator shows what Booking costs them, and they book a call or ask to be called back.

FIRST VIEWPORT: The bocage map runs full bleed. Navigation sits top left and right. On the left, the 104px headline sits over two lines of subcopy. On the right, a WebGL plane of the map tilts in 3D, with screenshots of DirectLoc, Taran and Stigey standing on parcels ZK 0412, ZK 0413 and ZK 0414. In the bottom-right corner, the map legend panel shows the three prices and the orange primary button "Réserver un appel de 30 min", plus a "Être rappelé sous 24 h" link. On mobile the legend becomes a sticky bottom bar.

FORM: Cadastre / IGN bocage map, position 3 of 7 on the grounded list, assigned by the roll. seed:17e20a638a5c6149. Raises: the map unfolds in one gesture on load (folded, opening, unfolded) [Miura]; there are no box cards, and hedges bound the sections [cracktro]; every zone carries a parcel code that doubles as a nav anchor [terminal]; the calculator and booking slots recolour the map surface itself [chromatophore]. Signature interaction: on scroll, the camera flies over the 3D map from parcel to parcel.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
- Portrait photo: placeholder slot.
- Testimonials: section built, hidden until real ones exist.
