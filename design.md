# Sunset City — portfolio design direction

## Intent

Create an original, cinematic coastal city portfolio that evokes the warmth, color and scale of a contemporary open-world game campaign without copying a game logo, character, screenshot or proprietary composition. The site is Garri Avetisyan’s portfolio, not a fan site. A hiring manager should understand within ten seconds that he is a senior product designer working across iGaming and complex digital systems.

The city is the **frame**. The product is the **evidence**. Original case screenshots, dates, labels, outcome limits and project art remain intact and readable. The redesign changes the surrounding interface and story rhythm, not the factual claims.

## Audience and job

- Primary: design directors, hiring managers and product leaders recruiting a Senior Product Designer, especially in iGaming.
- Secondary: engineering and product partners looking for evidence of system thinking, interaction craft and execution.
- The first screen must state role, scope and distinctive capability, show real project surfaces from games, B2B enterprise and AI, and provide direct routes to the cases and full archive.
- The archive must make case stage and category scannable. A concept cannot visually imply a shipped outcome.
- Case studies are for reading and inspection; decorative motion must never obscure an artifact or delay access to it.

## Visual idea

**A sunset city built from three planes:** luminous sky, richly detailed fictional skyline, reflective coast. The home boulevard and archive skyline have matched day and night paintings; About, Contact, and the closing chapters use their own coastal settings. These are atmospheric portfolio art, not geometric placeholders, game stills, or branded iconography. Site content sits in carefully tuned glass panels where the scene is detailed; case bodies revert to calm reading surfaces.

The visual system is editorial and tactile: large but contained typography, compact mono metadata, softly reflective glass, product imagery in mounted frames, cinematic color transitions between chapters, and restrained texture. No decorative card within card. The inspired atmosphere must never be mistaken for an official game affiliation.

## Palette and theme tokens

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| Canvas | `#fff1e9` | `#17132c` | Reading background |
| Soft canvas | `#f8dcd8` | `#28203f` | Chapter separation |
| Raised sheet | `#fffaf6` | `#37294a` | Controls and project mounts |
| Primary text | `#241c35` | `#fff4f0` | Long reading and navigation |
| Muted text | `#57435d` | `#e5d3e1` | Supporting copy |
| Action | `#a52361` | `#ff9cc4` | Links, active controls, focus |
| Sunset coral | `#f47567` | `#de5c7c` | Warm chapter and motion accent |
| Sun | `#ffbd79` | `#ff9d70` | Glow and horizon |
| Violet | `#82519e` | `#432e69` | Distant skyline and chapter depth |
| Water | `#55a6b7` | `#19566b` | Coastal layer |

The scene art travels through warm pink, coral, violet and water. Light mode feels like late afternoon; dark mode feels like the same city after sunset under a deeper veil. Dark is the first-visit default; a chosen light preference remains saved. They share imagery, geometry and hierarchy. The action color is adjusted per mode for readable controls; decorative colors do not substitute for semantic labels. The existing semantic token names are retained in CSS to protect the case system.

### Glass material

- Header: starts at the full padded content width, with a translucent surface, fine edge light, strong background blur and subtle shadow. It contracts on downward scroll and expands on upward scroll; top position, side padding, height, and the control baseline stay fixed.
- Editorial copy panels: approximately 76% raised-surface opacity in both themes, 24–28px backdrop blur, 1px highlight edge and a broad soft shadow. These hold text over detailed artwork. Do not use transparent text directly over busy city photography.
- Case mounts, process steps, archive intro and contact routes use lighter glass treatment. In long-form case text and forms, prioritize stable solid surfaces over translucency.
- The contact photograph gets a strong theme-matched veil under the copy, extended across the full width on mobile. The light glass header is opaque enough for small navigation labels over any scene. Product-specific case accents must meet text contrast against their own case wash.
- Glass is a material hierarchy, not a blur on every element. Layer it where it creates depth and preserves contrast.

## Typography and layout

- Unbounded carries the large editorial headlines and section titles, bringing a compact poster-like silhouette to the sunset-city framing. Manrope remains the readable paragraph and control face; JetBrains Mono stays on metadata and navigation labels. The three roles stay distinct, including in the case studies.
- Headline: clamp by viewport, tight tracking, around 0.95 line height. The text remains the main event, even with the city behind it.
- Narrative text: 17–19px with 1.55–1.65 line height and approximately 60ch measure.
- Stage maximum: 1480px; responsive side gutters from 20px to 48px.
- Section rhythm: 64–128px. Information-dense case chapters may be tighter.
- Work cards: one dark-gallery component serves the three compact hero cases and the full archive. The archive uses three columns on desktop, two on tablets and one on mobile. Each cover combines a distinct generated city scene with original product art. Owner-supplied assets take priority for the eleven cases with attached images; the other cases use source art already in the repository. Characters, product screens, and lettering are never regenerated. The case-study source imagery stays untouched. A thin line and metadata draw an accent from each product's own art. Card stage and category remain explicit. See `docs/portfolio-case-card-concept.md`.
- Every primary action is reachable by touch and keyboard, with an external focus ring.
- Portfolio actions use the four-role Sunset City button system: primary saturated pink-to-orange gradient, secondary deep indigo, accent magenta, and an underlined text link. Default, hover, pressed, focus, disabled, loading, and reduced-motion states are specified in `docs/action-button-system.md`. Product-interface screenshots retain their own design language.

## Page architecture

### Home

1. The opening is one editorial composition within the first viewport: Garri's name and senior role appear in a compact eyebrow, followed by the direct positioning headline “I design play, complexity & intelligence.” The supporting copy has a display-type line naming slot games, enterprise tools and AI workflows, with a small mono line describing the span from interaction logic to visual craft. A clearly sized primary sunset button opens the full archive.
2. The boulevard source painting is atmospheric background art, with matched sunset/night and desktop/mobile views. A directional veil protects type contrast while leaving the sky and city legible. There are no billboards, sign holders, transparent hotspots, or oversized glass text panel.
3. Three compact, keyboard-accessible cover links sit along the lower edge. Roo’s Ruckus, Dispatch Center, and Meridian HR use newly composed campaign covers with exact original product artwork and title treatments, fully fitted in consistent frames. Category, project name, and stage sit outside the images. Each cover keeps its own product identity and remains visible on phone and desktop without requiring a swipe or first scroll.
4. Duck Master remains in the archive and is not a hero feature.
5. Work collection selector and mounted case covers preserve original product identities.
6. Process presents four distinct steps using one consistent wanted-star marker. It presents method, never invented outcomes.
7. Experience rows have permanent rounded boundaries, even spacing, a single accent and a smooth horizontal hover response.

### Work

The opening is a short city chapter with a glass reading panel. It gives way to one collection selector (B2B/Enterprise, iGaming/Entertainment, AI Engineering), followed by the real case covers. The three collections remain accessible and keyboard-operable. The introduction and exact stage labels remain. The painted bay scene sits behind the title; it must not become a competing thumbnail.

### Case studies

The shared shell uses sunset-tinted opening and closing sections, clearer chapter separators, stronger tab/section affordances, and stable media mounts. Project-specific UI, screenshots, copy, metric provenance, open original boards, image lightbox and videos remain unchanged. Do not recolor a product screenshot to match the portfolio; the contrast between site world and product world makes the evidence credible.

### About

A warm terrace scene and glass reading panel make the biography feel human. The copy, work history, skills and dates remain factual and unchanged. Capability groups are scannable, while experience is treated as a timeline, not invented awards or numerical impact.

### Contact

The new original portrait replaces the pixel sprite. Its transparent cutout integrates with the warm sunset chapter without a geometric halo or backing shape. The contact chapter and closing surface use the illustrated dusk bay; glass is limited to the heading and contact routes so the form retains clear, stable controls. The form retains real validation, success and error messages; direct routes to email and LinkedIn remain clear.

### CV

Keep its content and print/download logic. The browser version can share site tokens, but the downloaded artifact remains a readable professional document. Never introduce a “View portfolio” button in the embedded website CV; the downloadable version keeps that link as already specified.

## Character art

The original character is based on the existing local portrait and is saved at `public/illustrations/profile/garri-sunset-city-v2.png`; the website serves a smaller transparent WebP copy. It is a custom painterly cutout of Garri with a tablet, teal shirt, coral tee and sunset rim light. In the homepage contact chapter, the cutout fills the section height and stands behind the email and LinkedIn cards. It is a portfolio illustration, not a replica of an existing game character. The source pixel artwork remains in the repository as historical asset but is no longer used in the website profile component.

## Motion system — scroll only

The portfolio is static at rest. Remove entrance reveals, delayed opacity, ambient loops, automatic count-ups, magnetic hover movement and decorative transitions. Text, case covers, cards and controls are fully visible at first paint. Hover, focus, selection and theme changes may change state immediately, without tweening. Product videos and playable mini-game feedback remain functional content rather than site decoration.

The supplied **Origin — nature behind intelligence** reference described several ambient and control animations, but its exact scroll choreography was explicitly unknown. Those ambient animations are not used in this direction.

### Keep only effects controlled by scroll position

| Effect | Behavior | Limit |
| --- | --- | --- |
| Desktop wheel scroll | Lenis eases wheel input on fine-pointer desktop devices | Native touch and reduced-motion scrolling; dialogs scroll independently |
| Page progress | A narrow top line tracks document progress through a CSS scroll timeline | Hidden for reduced motion; static fallback when scroll timelines are unsupported |
| Scene depth | The site atmosphere shifts slightly with document scroll where scroll timelines are supported | No autonomous movement or full-screen continuous loop |
| Navigation width | The glass header narrows while traveling down and expands while traveling up | Side padding and vertical position remain fixed |
| Authored case presentation | The existing 3D laptop follows scroll position inside its case | Preserve its screenshots and controls; do not apply it to ordinary case cards |

No section waits for an observer to become visible. Scrolling upward does not hide content. The website has no timed entrance sequence on load or on route changes. Reduced motion removes the remaining scroll-linked visual effects while preserving navigation and reading order.

## Interaction and content states

- Navigation: persistent clear destination, language and theme controls, visible focus and 44px targets.
- Work tabs: selected state uses color, underline and `aria-selected`; left/right/Home/End keys work as implemented.
- Cards: a whole-card link, visible explore cue on touch, and a newly composed cover that integrates exact original product art and lettering with a generated city scene. Original product covers and screenshots remain inspectable in their case studies. The sixteen compact WebP compositions serve the gallery without replacing case-study evidence.
- Media: current modal, keyboard close and zoom behavior retained. Videos keep native/user-understandable controls.
- Form loading: real form keeps a stable submit area and feedback.
- Empty/error/partial/permission: follow existing application states; do not fabricate a state or claim as part of visual styling.
- No metric, testimonial, research note or shipped status may be invented to improve appearance.

## Responsive and accessibility contract

Target 390×844, 768×1024 and 1440×900 in light and dark. Check long English, Russian and Armenian labels. No clipped headings, offscreen buttons, squashed project art, or horizontal scrolling. Site UI text and control boundaries should meet WCAG AA. Focus is visible against both themes. The city scenery is `aria-hidden` and noninteractive. `prefers-reduced-motion` removes nonessential motion and leaves all information available.

## Implementation map

- `src/app/globals.css`: semantic palette, chapter surfaces, shared state and motion styling.
- `public/illustrations/sunset-city/`: original painterly city scenes for different site chapters, a separate coastal skyline, and a transparent palm canopy for the site shell. The opening now uses a street-level boulevard; the contact and process chapters use a night rooftop view.
- `public/illustrations/hero-boulevard/source/`: matched sunset/night desktop/mobile boulevard paintings without signs. Former billboard composites remain as unused historical assets.
- `src/components/brut/Hero.tsx` and `.module.css`: editorial first screen, one archive action, and three cover links over the responsive boulevard image.
- `src/components/brut/WorkArchive.tsx`, `WorkList.module.css`: archive chapter and editorial mounts.
- `src/components/brut/ProfileIllustration.tsx` and `.module.css`: new illustrated character.
- `src/components/ui/SmoothScroll.tsx`: desktop wheel easing; touch and reduced-motion users retain native scrolling. The viewport entrance conductor is not mounted.
- `next.config.ts`: the local preview uses a separate development output folder so production builds cannot invalidate its modules.
- The global film-grain filter was removed; atmospheric seams and canopy overlays are static. Work-history rows use translucent paint without live backdrop blur.
- The November 27 recording exposed blank chapters during fast scrolling and delayed gallery covers. Core content now paints immediately with no entrance animation. The November 28 case-section audit replaced direct full-resolution cover delivery with prebuilt 720-pixel WebP copies. Original case artwork remains untouched.
- Existing about, contact, process, experience, footer and case components keep their content and use shared CSS classes.

## Image provenance and limits

The city scenes, matched night views, skyline, palm canopy and character are generated original portfolio artwork. The user-supplied GTA 6 reference screenshots guided warmth, saturation and atmosphere only; no game logo, protected character, setting or reference composition is embedded in the site. The character is a transparent cutout based on Garri's previous local pixel portrait; a WebP derivative is used on the site for faster loading. Gallery covers combine generated atmosphere with exact original project imagery and lettering. The generated atmosphere must not be presented as evidence from a case study. Original project visuals remain available in the case studies.

## Verification and deployment boundary

The design must pass a production build, TypeScript, lint and the existing theme-token contrast checker. Rendered inspection is required before a public release. If browser policy prevents local inspection, record it explicitly rather than presenting source review as visual QA. This direction is local work only; no Git push or deployment is part of this request.
