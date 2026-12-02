# Case studies section: technical audit (November 28, 2026)

## Observed baseline

- The homepage rendered four large cards in a two-column grid. The four visible covers were served at source width: 1,672, 3,200, 3,200 and 1,400 pixels, although their display boxes were much smaller.
- The covers were already WebP and downloaded in 28–50 ms on a local production preview. This local timing does not represent a visitor's network.
- The four default image responses transferred about 749 KB combined. Every card and the section heading/toolbar had `data-motion` hooks; four entrance animations played when the section was scrolled into view. The 760 ms delay made already downloaded work appear to load late.
- The full card-image set used about 2.34 MB of source cover files. The homepage document was about 6,802 pixels tall at 1440 × 900, with the work section contributing large card rows.

## Changes

- Removed entrance hooks from the WorkList heading, collection controls and cards. There is no opacity, transform or delayed appearance on this section.
- Built 720-pixel WebP card copies from the existing artwork. Original product covers and case-study images were not edited. The full card set is now 456 KB; the four default responses total about 173 KB, a 77% transfer reduction.
- Rebuilt the layout as four compact homepage columns at desktop width, three archive columns, two tablet columns and one mobile column. Removed the hover-only CTA overlay and hover transforms; the whole card remains a link with a visible title arrow and focus outline.
- Kept homepage covers eager so they are ready before the section is reached; deeper archive covers remain lazy except the first two.

## Verification and limits

- Production build and touched-component lint passed.
- In a fresh local browser, the four homepage covers were complete at 720-pixel intrinsic width, the work section had zero entrance animations, and no page errors were reported.
- At 1440 pixels, the homepage rendered four columns and the full product archive three. At 390 pixels, it rendered one column with no horizontal overflow; all four covers loaded.
- Network duration here is localhost evidence. Real-device performance and production CDN behavior remain unmeasured; no public deployment was made.

## Subsequent motion refinement

Later on November 28, the owner requested appearance motion again. The case section now uses a 560 ms settle from 20 px and 88% opacity, triggered only on its first downward entry at about 78% of the viewport height. The 720-pixel covers still paint immediately; cards remain visible after entry and on upward travel. A clean browser check of the earlier, subtler motion saw all four covers loaded, four card settle animations, no page errors, and reduced-motion fallback. The earlier no-animation state above records the performance baseline for this treatment.
