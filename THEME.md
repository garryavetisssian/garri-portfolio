# Portfolio appearance

The portfolio now uses the local **Sunset City** direction documented in [`design.md`](design.md): Unbounded editorial display, Manrope body and controls, JetBrains Mono annotation, original high-detail coastal city illustrations plus a separate skyline and palm canopy, a glass header that contracts horizontally on downward scroll and expands on upward scroll at a fixed vertical position, translucent reading panels, an original illustrated portrait without a geometric backing shape, early one-time chapter entrances, continuous subtle atmosphere, and unchanged product-specific artwork. Light mode is late afternoon; dark mode is the same city after sunset. This visual pass has not been deployed.

The November 27 refinement gives the home boulevard and archive skyline matched night views and lets them crossfade with theme changes. Case-study visuals remain in their own product styles. Scroll entrances play once when content enters the viewport, with the content already painted so images stay visible after loading. The work-history timeline uses one accent and permanent rounded rows, and the method cards share a single star marker.

A later November 27 performance pass followed a local screen recording. Scroll entry no longer hides sections while observers catch up, gallery covers load from their existing files, and lightweight WebP copies deliver the atmospheric day and night scenes. Large full-screen ambient loops and repeated backdrop blur were reduced to keep scrolling responsive; small decorative lights and interaction feedback remain in motion.

The scroll rule plays a short entrance only when an element is first reached while moving downward. Supporting hero copy also settles on first view; the headline and featured image paint immediately. Upward scrolling shows existing content without replaying or hiding it.

The November 28 motion follow-up now triggers at about 78% of the viewport height instead of 92%, so the movement begins farther into view. Chapters use a 32 px rise, 30 px side movement or small scale change over roughly 680 ms; compact work cards and controls settle from 20 px at 88% opacity over 560 ms. Covers remain painted throughout and short card delays stop at 135 ms. Four small ambient lights loop on every route while large background images stay still. Earlier duplicate reveal CSS was removed; content stays painted before and after the one-time entrance.

Desktop wheel scrolling now eases through Lenis, with native touch and reduced-motion scrolling retained. A browser check confirmed gradual wheel movement and persistent visibility on upward travel. A case-section audit on November 28 produced 720-pixel WebP covers, reducing the total card-image set from 2.34 MB to 456 KB. The later motion pass reintroduced only a brief, visible card settle. Browser checks confirmed all four homepage covers loaded, all four cards animated on downward entry, the cards stayed visible on upward travel, dark loaded under a light OS setting, saved light persisted, mobile had no horizontal overflow, reduced motion disabled entrance animation, and no page errors occurred. The supplied 05:56 screen recording could not be decoded because its QuickTime movie index is missing, so validation used the live local preview.

In a production-style local preview, the homepage's Largest Contentful Paint fell from 1.63 s to 0.38 s after removing a delayed hero entrance; both unthrottled traces had 0.00 layout shift. Fast-scroll checks found no hidden or incomplete visible content at desktop and 390 px mobile widths. A long Ineed case was also checked at 390 px, with its opening scene preloaded after the browser exposed a late stylesheet discovery; a follow-up trace showed 1.05 s LCP and 0.00 layout shift. These are local lab observations, not field measurements.

## Theme behavior

`src/app/globals.css` owns semantic color tokens. `data-theme` on the root selects the palette. The server renders dark and a small synchronous head script applies a saved `portfolio-theme` choice before content renders. Without a saved preference, the website stays dark regardless of OS appearance. Storage failures are non-fatal; a user can still switch themes in the current page. Cross-tab storage changes synchronize appearance.

The localized, keyboard-operable sun/moon control is beside language selection on desktop and immediately before Menu on mobile. Its accessible name describes the action; its target is 44×44px. The closed mobile menu is inert so hidden links cannot receive keyboard focus.

Case-study artwork, branded game scenes and the printable CV sheet retain their authored colors; portfolio chrome and surrounding text use theme tokens. Evidence images are not recolored or inverted. This avoids changing the design evidence or downloadable CV appearance.

## Contrast checks

Normal text targets at least 4.5:1, and large text at least 3:1, following [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). Secondary labels, placeholders, hover text and accent-colored labels must be checked against their actual surface, not just the page background.

Run `node scripts/check-theme-tokens.mjs` for semantic color pairs. Browser-based contrast, overflow, keyboard and visual checks remain required before deploying this new design. The older `check-themes.mjs` test can be used against a running production preview if available; it cannot certify text inside raster design evidence or every game/chat state.

Verification on 2026-11-26 for Field Notes / Chromatic Edition: production build, TypeScript and touched-component lint passed; 72 semantic text/control-boundary combinations passed. Home, work, about, contact and one case-study URL returned HTTP 200 locally. The later color/motion follow-up passed another production build and retained a responding local preview. Rendered viewport review of the new design remains pending because the available browser policy denied local-page observation. The 2026-10-09 browser results applied to the former visual system and must not be treated as proof for this one.

## Vivaro cover

The collection cover uses the same shared HTML/CSS cover system as NexWave, Dispatch Center and AI Hive: an oversized title, low-contrast decorative letter field, accent lighting, metadata rails and a product detail. Vivaro keeps a magenta accent and its original mobile feed screen. `CoverEditorial.webp` is generated separately; the supplied `Cover.png` remains unchanged in the case-study hero.
