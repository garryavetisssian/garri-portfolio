# Case cards — night gallery

One component presents the same case at two scales: compact in the homepage hero and full in the work archive. The shell belongs to the portfolio; the artwork belongs to each product.

## Composition

- A neutral deep-indigo frame holds a case-specific 8:5 campaign composition. Every case has a newly generated coastal-city scene. The real product view and its original name treatment are separate layers cut from the case assets and placed into that scene. Characters, screens, and lettering are never redrawn by the image model. Case-study artwork remains untouched. The finished card image uses `object-fit: contain`.
- A two-pixel line and small metadata use an accent sampled by eye from the original case cover. The accent is a wayfinding cue, not a replacement brand color or a claim about the product.
- The order below the cover is stable: index and category, project title and arrow, description, then an honest project-stage line. The full version keeps the year. The compact hero version shows category, title and stage within the first viewport.
- The card body stays deep indigo in light and dark modes. This gives highly varied game, enterprise and AI covers one gallery rhythm while preserving their distinct identities. The sixteen composites cover fifteen cases plus XYGO's alternate collection art.

## Asset method

`scripts/build-case-campaign-covers.mjs` builds the card images into `public/illustrations/case-thumbs/campaign-v2/` from the sixteen background plates in `campaign-scenes/`. The owner-supplied image derivatives in `assets/campaign-supplied/` take priority for Roo’s Ruckus, Mars, Vivaro, XYGO, Duck Master, Spearthrone, BalVoi, NexWave, Ineed, AIHive, and Razer UI. These retain the supplied logos, characters, screens, and product details. The remaining cases use original art already in the repository. Each composition places product artwork over its city scene; the case studies continue to show the original case assets.

The supplied screens and game artwork use their full image bounds inside each cover. Product layers keep their own opacity and sharp edges; there is no added blur or feather fade. Logos with dark lettering have an opaque light backing for legibility. The gallery contact sheet is `docs/campaign-supplied-gallery.jpg`.

## Case accents

Warm gold belongs to Roo’s Ruckus, KENO, XY Protocols, Spearthrone and Duck Master; ember orange belongs to Mars and Ineed; blue/cyan belongs to Dispatch Center, XYGO and Nexwave; violet belongs to Meridian HR and Soloos; pink belongs to Vivaro; green belongs to BalVoi, AIHive and Razer UI. Exact values are centralized in `PortfolioCaseCard.tsx`.

## Interaction

The whole card is a link. Hover and focus reveal its case accent through the border and arrow without moving or tinting the cover. Pressed state settles toward the page. Reduced motion removes movement. Project names, stages and category labels remain readable without hover, and the accent is never the sole carrier of meaning.

The neighboring work section uses a deep city-night gradient even in light mode; site navigation and the rest of the light theme remain usable. The hero’s peach accent and beige-to-pink primary button were changed to saturated pink/coral/orange. Text contrast on the new primary gradient is at least 5.8:1 against the darkest sampled stop.
