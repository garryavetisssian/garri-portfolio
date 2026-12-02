# Scope 1 — homepage positioning and project-specific hero

**Purpose:** Help a hiring manager understand Garri's Senior Product Designer / iGaming positioning, inspect a real product artifact, and reach the strongest case studies in one screen.

**Audience and job:** Design directors and product leaders scanning a portfolio in 10–30 seconds. They need a clear role, a reason to inspect the work, a credible shipped example, and a route into non-gaming product depth.

**Primary action:** Open Duck Master, Ineed, or BalVoi. Secondary: browse all work.

**Hierarchy:** role and specialty → specific design value → actual Duck Master product capture → project status/what the screen shows → other evidence paths. No made-up results, user quotes or product UI.

**Tone:** Editorial portfolio chrome paired with a distinct black/gold Duck Master surface. The memorable detail is the real trading-round capture staged like a compact game screen, not a generic portfolio card.

**Constraints:** Keep Next.js/Image and the existing type system, all three locales, light/dark compatibility, keyboard focus, reduced motion, and 390/768/1440 px layouts. The visual is an existing product capture, identified as such. No new dependencies.

**Content states:** This hero has static local content. Loading is handled by stable fixed-aspect image space; broken image is an error to catch during QA. Empty, partial, permission and transactional success states do not apply because there is no data request or form. Link navigation success is verified by destination route.

**Scope sequence:** (1) homepage positioning and visual; (2) Ineed/BalVoi decision plates; (3) Duck Master and iGaming cases; (4) XY and remaining cases; (5) responsive/accessibility/performance and hiring review. Only Scope 1 is authorised for implementation in this pass.
