# Portfolio hiring audit — after Scopes 1–5

**Date:** 22 October 2026  
**Hiring lens:** Senior Product Designer, with iGaming as the primary target  
**Site:** running local English site at `http://127.0.0.1:3011/en`  
**Scope:** homepage, four Work routes, About, CV, Contact and all 14 cases were loaded at 390 × 844, 768 × 1024 and 1440 × 900. I inspected the flagship and newly revised supporting openings more deeply and tested selected interactions. This is an audit of what a recruiter can see, not a verification of private product records.

**Tool boundary:** The available browser QA and front-end design checks were used. Ruflo/ToolSearch tools requested by the repository instructions were not exposed in this session; no plugin was installed.

## Verdict

**Interpretation:** The portfolio now earns a **senior-level interview**, especially for gaming platforms, complex transactions and multi-sided products. It does **not, by itself, prove senior-level business impact**. The strongest change is that the site now leads with real product material and an explicit design decision instead of generic case prose. The most consequential remaining weakness is absence of a measured baseline → change → result with definition, period and source. That is an evidence gap, not proof that the work or designer lacks the ability.

**Three strengths:** (1) clear iGaming + complex-product positioning in the first viewport; (2) recognisable visual language with product-specific treatments and 14 discoverable cases; (3) unusually honest distinctions between shipped, closed, regional-live, approved pre-production, exercises and concepts.

**Five weaknesses:** (1) no flagship proves a causal product outcome; (2) original boards remain too long and contain some historical presentation language; (3) some UI detail is still unreadably small in deck screenshots; (4) collaboration, validation and rejected alternatives are thin; (5) four supporting cases now present more cleanly but still have limited evidence beyond designed screens.

## What changed, and what was observed

- **Observed:** [Home desktop](./final-audit-home-desktop.png) states “Senior Product Designer / iGaming + complex products” and routes to a product-styled Duck Master card. The alternate complex-product path is available through [Work](./final-audit-work-desktop.png).
- **Observed:** [Ineed](./scope-2-ineed-desktop.png), [BalVoi](./scope-2-balvoi-desktop.png), [Duck Master](./scope-3-duck-desktop.png) and [XY](./scope-3-xy-desktop.png) now introduce actual screens and a case-specific decision before extended evidence sections. The sourced full-size boards remain available.
- **Observed:** AI Hive, Dispatch Center, NexWave and Razer UI now open with one of their original screens, a concrete design choice and a full-size source link. See [AI Hive desktop](./scope-4-aihive-desktop.png), [Dispatch mobile](./scope-4-dispatch-center-mobile.png) and [NexWave mobile](./scope-4-nexwave-mobile.png). The first image is no longer repeated as the next chapter.
- **Observed:** Work cards show project-stage labels. The Work index offers two starting routes. The footer now links Duck, Ineed, BalVoi and XY and no longer displays the stale `v2026.07` stamp. Mobile original-board summaries say “Show boards” or “Hide boards” explicitly. The case-chat button is compact rather than a long overlay.
- **Observed:** All 22 English routes loaded at phone, tablet and desktop widths with no document-level horizontal overflow. No broken image appeared in the first viewport during that sweep. The Work iGaming tab navigated to `/en/work/entertainment` and then displayed Duck, KENO and XY first. Ineed's open-by-default original board closed and reopened by pointer. The XYGO MP4 element and local source were present. Empty Contact submission displayed an inline alert; no real message was sent. TypeScript, lint and the Webpack production build passed (lint: 29 warnings, no errors).
- **Not established:** Full screen-reader reading order, numeric contrast, every keyboard focus position, actual contact delivery, actual video intersection timing in this final pass, every lazy image after scrolling, cross-browser behaviour, mobile-device performance, translations, or the authenticity of historical business metrics. A visual-regression claim would require baselines. The production build used Webpack; an earlier Turbopack path hit an internal Google-font resolver issue.

## First impression and perceived level

Within ten seconds I understand that Garri is seeking senior product-design work, especially iGaming and complex interfaces. “I design the systems behind the experience” is a plausible differentiator because the following cases include a shipped game, a two-sided service, an editorial AI workflow and a multi-product platform. This is more specific than a generic “end-to-end designer” claim. **Interpretation:** The first screen now says what you do, but it still cannot demonstrate how the work improved a user or business measure. The strongest proof lies several scrolls inside the cases.

| Capability | Published signal | Confidence / limit |
|---|---|---|
| Visual craft | Strong editorial site system plus distinct gaming, service and AI treatments | Medium–high; original decks contain uneven low-resolution detail |
| Interaction design | Timed game states, two-sided service flow, human-in-loop article editing | Medium; no observed usability sessions or error-recovery evidence |
| Product judgment | Ineed business-model pivot; Duck's simplified market mechanic; BalVoi human control | Medium; alternatives and authority behind decisions need more proof |
| Systems ownership | Whole-product and design-system scope is stated and illustrated | Medium; governance, handoff and maintenance examples are scarce |
| Collaboration and influence | Team/role metadata appears in major cases | Low–medium; alignment moments and difficult trade-offs are not documented |
| Measured impact | Approximate audience/registration context is appropriately qualified | Low for causal effect; no reliable before/after series is shown |

**Level assessment:** strong senior interview signal; medium confidence in senior execution, lower confidence in senior strategic and outcome ownership from the site alone. Missing evidence is unknown, not inability.

## Comparative case ranking for hiring impact

Ranking reflects **evidence visible in this portfolio for an iGaming-aware Senior Product Designer search**, not the intrinsic value of the original work. “Presentation” is separate from underlying scope.

| Rank | Case | Underlying work signal | Current presentation | Remaining gap / placement |
|---:|---|---|---|---|
| 1 | Duck Master | Shipped Telegram game; whole-system ownership and mechanic choice | Strong gaming-specific opening, honest closure | Outcome and closure reasons unknown; lead iGaming path |
| 2 | Ineed | Investor-driven model pivot; original platform and two-sided service | Strong paired artifact and architecture story | Completed-job and trust outcomes unknown; lead complex-products path |
| 3 | BalVoi | Live in supported regions; consequential AI editing flow | Clear source → analysis → human-edit opening | Score validity and editor validation unknown; feature prominently |
| 4 | XY Ecosystem | Approved multi-product direction and shared interaction language | Original approved screens and film retained | No released adoption; show as systems proof, not impact |
| 5 | KENO | Dense number-game state and motion craft | Visually immediate | Launch, testing and responsible-play decisions unclear; iGaming support |
| 6 | Soloos | Independent design/build and AI review boundary | Traceable workflow | Real use and reliability unproven; technical support case |
| 7 | Vivaro.me | Five-surface entertainment system | Coherent concept presentation | No release/validation; short specialist complement |
| 8 | Meridian HR | Clear exercise-to-build trace | Well-explained bounded work | No long-term product outcome; AI-engineering support |
| 9 | Dispatch Center | Multi-role logistics flow could be substantial | Better visual entry; original board still dated | One real exception and validation needed before promotion |
| 10 | NexWave | Smart-home room/device model | Better framed original UI | Pairing, offline and tested alternatives absent; support |
| 11 | Roo's Ruckus | Distinct slot character/mechanic craft | Rich visuals, parameters correctly labelled | Playability, comprehension and testing unproven |
| 12 | Spearthrone | Strong slot-world art direction | Rich visuals, parameters correctly labelled | Overlaps Roo; state readability/test proof absent |
| 13 | AI Hive | Multi-tool creator-product design | Stronger UI-first opening | Distinct user problem and use evidence thin; archive support |
| 14 | Razer UI | Unofficial two-week commerce concept | Improved screen-first presentation | Narrow and older; keep clearly as an archive concept |

## Case-by-case editorial review

### Duck Master — feature first for iGaming
**Observed:** The case names launch and later closure, shows an original progression/card board beside a released market capture, and frames the 10-second up/down bet as one decision inside a larger game. **Interpretation:** This demonstrates product and interaction judgment more than the old one-mechanic narrative. **Keep:** full-game scope, real assets and closure honesty. **Shorten:** any repeated timer explanation after the decision is clear. **Expand with real material:** ownership split with founders/engineering, analytics definition/period for the approximate audience figure, observed play or retention pattern, why the game closed if known, and risk/responsible-play constraints. No invented chat feedback or win-rate claim.

### Ineed — feature as the strongest complex-product case
**Observed:** The released customer and professional sides are shown early; the first company-led platform is acknowledged as your work, and the investor-driven pivot to home appliances and licensed individuals is explained. Registrations are not called completed jobs. **Interpretation:** Clear senior reframing and two-sided system work. **Keep:** before/after model, paired actors and honest measurement boundary. **Cut from the main reading path:** old first-version promotional slides; retain them as archival originals. **Expand with real material:** what investors objected to specifically, service/request funnel definitions, pricing and cancellation states, professional verification and job completion, any real validation or implementation trade-off. If records are lost, state that rather than synthesizing a result.

### BalVoi — feature as human-in-loop AI work
**Observed:** The opening uses real DeBiasIt comparison and sentence-level editing screens. The case identifies a live but region-limited product. **Interpretation:** The human-control principle is convincing; the score methodology remains the critical trust question. **Keep:** progress visibility, side-by-side result and sentence choices. **Shorten:** full-page captures whose body text is too small at normal width. **Expand with real material:** score definition/validation, uncertain output states, the editor's final authority, rejected UX approaches, and stakeholder or journalist review if it occurred. Do not claim reduced bias from UI score changes alone.

### XY Ecosystem — systems proof with explicit pre-production boundary
**Observed:** Approved XYGO/Market screens lead the case, the original XYGO film remains present, and the page says no platform launch. **Interpretation:** Credible cross-surface system ownership, not a usage outcome. **Keep:** approved status, shared rule/terms sequence, film. **Shorten:** repetitive dark source boards. **Expand with real material:** one readable transaction across two surfaces, where the system deliberately differs by protocol, approval criteria, handoff artifacts, and any user/compliance feedback. No projected 2026 launch treated as a fact.

### KENO — specialist iGaming interaction case
**Observed:** Number selection, draw and result states are visually strong; game counts are rules rather than impact. **Keep:** film and state sequence. **Shorten:** repeated decorative compositions. **Expand with real material:** mobile betslip, invalid selection, payout comprehension, reduced-motion treatment, actual build/release and test status. Feature after Duck rather than above the shipped game.

### Soloos — product-engineering range
**Observed:** A self-directed, implemented AI-assisted career workflow distinguishes generated suggestions from human action. **Keep:** actual build and review boundary. **Shorten:** generic AI ambition. **Expand with real material:** a real end-to-end run, failure recovery, user task data and deployment/usage state. Do not imply commercial adoption from implementation.

### Vivaro.me — concise entertainment concept
**Observed:** Five entertainment surfaces share a visual and navigation model; status is explicitly independent concept. **Keep:** coherent cross-surface system. **Shorten:** repeated screens proving the same style. **Expand with real material:** competing navigation models, reward-pressure trade-off, critique/prototype feedback and safeguards. Keep it prominent within concepts, not as shipped impact.

### Meridian HR — bounded AI exercise
**Observed:** Recruitment brief, prompts and coded artifact create a traceable chain. **Keep:** bounded scope and implementation proof. **Shorten:** repeated process screenshots. **Expand with real material:** failed output, iteration and review feedback, if permission allows. Do not present it as sustained organisational influence.

### Dispatch Center — improve when source evidence exists
**Observed:** The rebuilt opening uses an original broker/carrier loadboard and a driver view; the case names handoffs, trip and paperwork. **Interpretation:** The operational problem could be powerful but is still an overview. **Keep:** multi-role framing. **Shorten:** old marketing text in later boards. **Expand with real material:** one load/exception journey with stale data, escalation, acceptance, inspection and settlement; real task feedback and release state. If none exists, leave it as a designed-platform case.

### NexWave — support, not lead
**Observed:** The room/device board is now legible enough to recognise the smart-home UI and links to the original. **Keep:** spatial model and device-specific controls. **Shorten:** generic smart-home value claims. **Expand with real material:** pairing, offline/recovery, permissions, integration constraints and any actual user research. The small source screens still require full-size viewing.

### Roo's Ruckus and Spearthrone — distinct visual-craft supplements
**Observed:** Both original game worlds show strong art direction, and their reel/game parameters are now labelled as concept specifications rather than performance results. **Keep:** one character-to-mechanic state sequence per case. **Shorten:** repeated decorative boards. **Expand with real material:** symbol and win-state legibility at play speed, accessibility/reduced motion, payout understanding, playable prototype or actual critique. Together they show range in game art, but neither substitutes for Duck's shipped-product evidence.

### AI Hive — concise supporting case
**Observed:** A character-generation workspace now leads, making the actual tool controls visible before the broad platform description. **Keep:** task-specific controls in one system. **Shorten:** generic multi-tool inventory and unsupported productivity language. **Expand with real material:** a distinctive task/problem, failed suggestion or user correction, original brief and tested alternatives. Keep as archive-level support beside the deeper BalVoi and Soloos cases.

### Razer UI — honest archive concept
**Observed:** Original commerce UI now leads, and the case states it is an unofficial independent exercise. **Keep:** clear concept label and product-to-checkout sequence. **Shorten:** broad brand/career claims. **Expand only with real material:** an actual brief/critique or accessibility rationale. No senior product outcome can be inferred from a two-week visual exercise.

## Page-by-page UI and usability

| Page | Observation | Recommendation |
|---|---|
| [Home](./final-audit-home-desktop.png) | Role/sector and Duck's shipped-but-closed stage are clear. Product styling is now distinct from generic site chrome. On mobile, the case card still starts low in the page. | Keep positioning; tighten mobile vertical runway only if the opening image remains legible. |
| [Work](./final-audit-work-desktop.png) and [mobile](./scope-5-work-mobile.png) | Two explicit routes, stage-labelled cards and functional collection tab. First desktop cards begin near the bottom of a 900 px viewport. | Reduce explanatory duplicate copy by a line if faster case exposure is the priority; keep stage labels. |
| Products collection | BalVoi, Ineed and XY are first under evidence-weighted ordering. | The “Complex products” shortcut currently links to Ineed, while the tab starts at BalVoi; either is defensible, but maintain a stable recommended sequence. |
| Entertainment collection | Duck and KENO lead; concepts follow with stage labels. | The right order for iGaming. Distinguish game UI concept from shipped game in captions as well as badges. |
| AI Engineering collection | Soloos and Meridian clearly separate independent build from exercise. | Keep secondary to the product/iGaming route for this hiring target. |
| About | Strong visual headline, but concrete decision evidence remains later. | Add one linked decision example near the opening in a future content revision. |
| CV | Readable history and links. | Reconcile role titles and dates with source records; show which projects were employed, contracted or self-directed. |
| Contact | Email/LinkedIn plus form; empty send produces a visible alert. | Confirm real delivery and failure handling on a safe staging path before claiming reliability. |
| Four flagships | Actual screens now appear early and are linked full-size; archival boards remain open by default. | Curate the archive with 3–5 “start here” frames, then the full set; opening every original file increases reading and decoding load. |
| Supporting cases | Four weaker cases now have product-specific visual openings rather than homogeneous summary text. | Old decks still mix dated graphics and tiny screenshot text; use full-size links and selected crops, not invented replacement screens. |
| Footer | Hiring context and strongest four links replace stale version/stack statistics. | This is clearer. The large name treatment is recognisable, though it still consumes a full-screen-like block on some devices. |

**Visual craft:** The typography, tight line work and restrained purple identity are strong. Case-specific accents help the work feel like different products. The remaining visual problem is legibility inside old, image-based decks—especially BalVoi text, XY dark UI and some supporting mobile UIs. A faithful code-rendered explanation plate may help readers, but it must be labelled as an editorial reconstruction, not a source screen. Do not generate fake product evidence.

**Usability/accessibility:** No horizontal overflow at the three tested widths. Native board disclosures worked and are clearer on mobile. Work tabs worked after navigation settled. The case-chat affordance is a 44 px compact button; no longer a long pill over the media. Focus-visible rules exist for new links, but a full keyboard traversal, screen-reader pass and numeric contrast audit were **not** completed. The original-board sections are long; open-by-default honours the requested behaviour but can hurt scan speed and page weight. Some deck links still have generic accessible names elsewhere in the legacy gallery. Motion, autoplay/pause and reduced-motion behaviour need targeted regression testing on real devices.

## Priority backlog

| Priority | Action | Hiring impact | Effort | Dependency |
|---|---|---|---|---|
| P0 | Build a real evidence ledger for Duck, Ineed and BalVoi: definition, baseline/comparison, period, source, role and caveat | Very high | Medium–high | Historical records or permission to run fresh measurement |
| P0 | Add one genuine decision/alternative/constraint sequence to each of the top four cases | Very high | Medium | Notes, critique, prototypes or recollection clearly labelled |
| P1 | Curate default-open original boards with a small “start here” sequence and descriptive captions | High | Medium | Choose decisive original frames |
| P1 | Recreate dense BalVoi/XY flow diagrams in code as **labelled explanations**, retaining originals | High | Medium | Validate every detail against source screens |
| P1 | Verify live contact delivery, keyboard path, screen-reader reading, contrast and video viewport behavior | High quality | Medium | Safe staging and device/browser test plan |
| P2 | Deepen Dispatch and NexWave only if real exception/research material exists | Medium | High | Source project evidence |
| P2 | Reduce duplicate introductions and archive weight, and measure page performance | Medium | Medium | Baseline performance profile |

**Roadmap:** In days, choose and annotate source frames and make the top-four decision sequence scannable. In weeks, validate the evidence ledger, test interaction/accessibility and publish only verified outcome claims. Longer term, obtain a real released-product study or prospective test showing what changed and for whom. A polished invented metric would weaken—not strengthen—the senior signal.

## Five highest-return actions

1. Add a **verified outcome or explicit non-outcome** panel to Duck, Ineed and BalVoi, with definitions, period and source.
2. Show one **rejected alternative and trade-off** in each top-four case using real artifacts or clearly labelled retrospective notes.
3. Curate the **default-open source archives** so a recruiter can reach decisive frames without scanning dozens of slides.
4. Validate **mobile reading, keyboard/focus, screen-reader and video behaviour** on real devices; do not claim compliance before testing.
5. Keep **Duck → KENO → Ineed → BalVoi → XY** as the iGaming interview path and preserve the alternative complex-product route, with truthful stage labels on all 14 cases.

**Release boundary:** Scopes 1–5 and this audit are local workspace changes. No GitHub push or Vercel deployment was performed in this turn.
