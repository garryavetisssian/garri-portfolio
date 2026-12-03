# Vice-inspired portfolio redesign

## Designer audit

The withdrawn City Menu pass copied the reference's pink and green but made the website rigid: oversized all-caps type, square outlined panels, hard shadows, and tiny metadata. The supplied menu reference feels playful because of compact pink lettering, a script accent, a soft dark setting, and one clear green selected row. The redesign uses those relationships without copying the game's artwork or interface literally.

## Foundations now in use

| Role | Token | Value |
| --- | --- | --- |
| Night | `--vice-ink` | `#17111f` |
| Menu surface | `--vice-panel` | `#302538` |
| Pink display | `--vice-pink` | `#ffa4d8` |
| Selection | `--vice-green` | `#29b875` |
| Reading text | `--vice-cream` | `#fff5ee` |
| Supporting text | `--vice-muted` | `#e6d7e3` |

Righteous gives English titles a rounded retro menu character. Nunito Sans is the warmer body face and the heavy fallback for Russian display text. Noto Sans Armenian gives Armenian titles their own robust weight. Pacifico is reserved for a small signature accent. JetBrains Mono remains only on compact metadata. This replaces the former Unbounded and Manrope loading.

Panels are opaque and softly shaped, with slight asymmetry, no visible strokes, and soft contact shadows. The fixed palm layer is confined to the page edges, so it frames content without obscuring the panels. Large scene images use dark overlays to keep text and project work in focus. Source case artwork and film assets are unchanged; card images remain contained without blur or crop.

## Component library and applied pages

- `src/app/vice-theme.css` holds palette, type, surface, focus, menu, pill, and form-field rules.
- `src/components/ui/ViceUI.tsx` exports a surface, kicker, pill, interactive menu row/demo, input, and textarea.
- `src/components/ui/ActionButton.tsx` keeps the shared actions; their visual states are now rounded pink, green, and plum.
- `src/components/ui/PortfolioCaseCard.tsx` keeps the shared case card; its frame now puts the image first and uses a soft, rounded backing.
- `/{locale}/ui-kit` shows the system and live component states, with a short introduction to its code.
- `/{locale}/ui-kit/structure` maps foundations, primitives, shared components, compositions, and the showcase to actual project files. `src/lib/design-system-showcase.ts` supplies that map and localized explanations; the styles and components remain the implementation source.
- Home, Work, About, Contact, and the shared case-study title and accordion chrome use the new language.

## Verification and limits

The reference is a visual direction, not a specification for exact game UI. Case-study product screens, game artwork, videos, and long-form case content remain intentionally unaltered.

The initial local review covered Home and Work at desktop and phone sizes; Russian and Armenian Home, About and Contact, the UI kit, and the light theme at phone size. No inspected page showed horizontal overflow or browser errors. The Russian hero computes to Nunito Sans 900 and Armenian to Noto Sans Armenian 850. UI kit rows change selection on click. A Roo's Ruckus film remained unloaded offscreen, then loaded and played when scrolled into view (ready state 4, advancing playback time, no media error). The first full production build and TypeScript passed; lint reported 0 errors and 28 existing warnings.

## Applied follow-up

- A small sunset and palm signature mark accents the hero and UI kit. The header shows only the existing GA brand art. Its hover turn is disabled when reduced motion is requested.
- The homepage ticker is now a three-route destination strip for Work, About, and Contact.
- Case-study tabs, archive links, context panels, metrics, and next-project navigation use rounded menu shapes. Source artwork and films remain untouched.
- The contact form now has rounded fields and consistent focused, invalid, sending, sent, and error treatments. Its sending behavior is unchanged.
- Light mode has warm daylight paper, soft coral secondary surfaces, and opaque cream menu panels.
- Menu rows, header links, and route cards have short motion cues with reduced-motion fallbacks. No audio is added because a silent portfolio menu is less intrusive.
- The site chrome uses one bold rounded SVG icon family. Project art and product screenshots keep their original imagery.
- Project cards use larger labels and titles, a clear green open affordance, and uncropped artwork. The phone hero rail uses wider cards and less empty vertical space.

## Follow-up verification

The second local production build generated 77 pages. TypeScript and quiet lint passed. Browser checks covered Home, Work, Contact, the UI kit, and a case study on phone and desktop; English, Russian, and Armenian Home headings rendered with the intended fonts, and no checked phone page had horizontal overflow. Empty contact submission marked three required fields and announced the validation message. Light mode switched locally.

## Homepage and showcase refinement

The hero identity now reads as a full-width name and role strip with a green availability pill. The headline uses clear words, and its opaque rounded panel fills the content container with a two-column desktop composition. The selected-work label has breathing room above the case cards. A design-system link appears beside the Work collection link and in the footer, so the UI kit can be discovered through both project exploration and site navigation. The UI kit and structure route explain the real token and component sources in English, Russian, and Armenian. The bounded technical review also deferred secondary legacy case-study images until needed.

## Project cards and design-system paths

The shared project card gives the original cover the full image area without cropping. A stronger type hierarchy separates collection, project name, description, stage, and the explicit localized case action. The phone card puts the stage and action on separate lines. The homepage Work preview uses two columns at desktop sizes so four projects have room to read; the archive retains three columns where space allows.

The UI kit opens with four paths: designer, developer, recruiter, and viewer. These lead to the practical Figma recipe, actual source map, project-card specimens, and visual foundations. The Figma recipe names the current color variables, typefaces, reusable pieces, and states; it does not claim a Figma file exists. The AI coding path offers a copyable brief tied to the real project files, with an accessible success or failure message.

## Readability and responsive release pass

The city scenes now sit behind stronger dark overlays, and the palm canopy is fixed to the outside edges of the viewport. The work-availability label uses a quiet status treatment distinct from the primary green action. Header labels, project links, about-card tags, UI kit code samples, and the game-case support rail received contrast, naming, target-size, or keyboard-access improvements.

The final local automated scan covered seven representative routes at 320, 390, 768, and 1440 pixels in dark and light themes (56 combinations). It found no WCAG 2.2 A/AA violations, document-level horizontal overflow, or page errors. A separate English, Russian, and Armenian sweep covered six routes at 320, 390, and 768 pixels (54 combinations) without overflow or page errors. The production build generated 80 static pages; TypeScript and quiet lint passed. These scans are bounded evidence for the checked routes and states, rather than a claim that every long-form case and form state was exhaustively tested.

## Daylight theme redesign

The previous light mode changed the outer page color while leaving the navigation, hero, cards, forms, and UI kit in their night palette. The site still felt dark, and some light text or accents lost contrast on the few light surfaces. Daylight now has its own warm cream panels, deep magenta display text, dark reading text, and peach city overlays. The hero, project cards, Work archive, About, Contact, case-study chrome, and both design-system pages use these tokens. The fixed palm framing and uncropped project artwork remain part of both modes.

The UI kit now shows Night and Day side by side, and its Figma recipe and copyable coding brief describe both modes. The source map continues to point to the implementation files. The local theme toggle changes the header, card, and page surfaces and preserves the chosen mode after reload.

The research and visual review agreed on the same daylight direction. Magenta `#922459` on cream `#FFFAF6` measures 7.74:1; the earlier bright pink on cream measured 1.75:1. Deep green `#17694C` is used for light-mode green text; vivid green stays on filled actions. The selected UI-kit row computes to dark ink on green. Disabled actions now use a pale day surface, and the green action shadow is softer in daylight. The local 56-combination WCAG 2.2 A/AA and 54-combination multilingual layout scans reported no findings, page errors, or horizontal overflow.

The scheduled bounded technical pass also fixed the case-study chat drawer: its controls are inert while the drawer is closed, and closing it returns keyboard focus to the opener. Browser interaction confirmed both states. The Day theme and chat changes were published on December 3, 2026 in production deployment `dpl_EzNe83k5QPXNxivnRi2mE27btqpL`.

## Process heading contrast correction

A visual report exposed a missed light-mode contrast problem in the homepage process section. Its background had changed to a pale city scene, but the section still inherited white text and orange accent variables from the old dark gradient. The Day mode now sets deep plum heading text, muted dark paragraph and label text, and a magenta accent at the section root. Rendered checks at 390 and 1440 pixels confirmed the computed colors and no horizontal overflow in both themes; screenshots confirmed the heading and paragraph are readable over the scene. The prior automated accessibility scan did not catch this image-backed contrast issue, so visual review remains part of theme verification. The 80-page build and quiet lint passed after the correction.

## Small-screen identity and work rail

The home identity strip now uses a two-column mobile layout with a clear name and role on the left and a shorter, localized availability label on the right. It remains a compact single component; the full availability message is retained for assistive technology. The selected-work heading uses shorter mobile copy in English, Russian, and Armenian, plus a horizontal-scroll cue. Its card rail extends to the viewport edges and reveals part of the next card while keeping scroll snapping and keyboard access. Mobile cover image sizing now matches the displayed card width.

Rendered home checks covered all three languages at 280, 320, 390, 700, and 768 pixels with no document overflow or page errors. The bounded technical review checked Work, About, Contact, the UI kit, source map, and a case page across 24 additional responsive combinations, plus the opened mobile menu in three languages, without finding clipped text or overflow. A final 56-combination browser audit across seven routes, four widths, and both themes found no accessibility findings, page errors, or overflow. Browser interaction confirmed that the phone rail spans the viewport and scrolls between cards. The 80-page build and quiet lint passed before publication.
