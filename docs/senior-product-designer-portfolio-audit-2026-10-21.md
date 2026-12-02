# Portfolio hiring audit — Senior Product Designer (iGaming focus)

**Inspected and completed:** 21–22 October 2026  
**Review lens:** Design director deciding whether to interview and hire a Senior Product Designer for iGaming or another complex consumer product  
**Site inspected:** the running local English site at `http://127.0.0.1:3011/en`; homepage, three Work collections, About, CV, Contact, and all 14 case studies at 1440 × 900, 768 × 1024, and 390 × 844. The four long-form cases and the newly opened original boards received deeper inspection. This is a new audit, not a restatement of the 20 October report.

## Verdict

**Interpretation:** I would interview you for a senior product-design role, especially one combining game systems, marketplaces, or complex interactions. I would **not yet hire at senior level on the portfolio alone**. The site now states the target role and iGaming focus clearly, distinguishes shipped work from pre-production and concepts, and tells a credible product story in four flagship cases. It still makes the hiring manager work too hard to inspect the actual screens and to separate design scope from demonstrated user or business impact. That is a limit of the *evidence shown*, not proof that your underlying ability is mid-level.

**Three strongest signals**

1. **Breadth with real system ownership.** Ineed's original company platform and later two-sided mobile model, BalVoi's reading-to-editing flow, XY's cross-product language, and Duck Master's broader game system are materially more substantial than isolated UI shots.
2. **Recognisable visual craft.** The editorial typography, paper/ink palette, vivid accent, precise rules and game-specific art direction create a coherent signature, while KENO and the slot concepts demonstrate entertainment craft.
3. **Improved claim discipline.** Duck Master is explicitly launched and now closed; XY is approved pre-production, not launched usage; Ineed registrations are not presented as completed jobs; capability counts are distinguished from performance metrics. This restraint builds trust.

**Five biggest weaknesses**

1. **Consequences remain largely unproven.** Beyond approximate historical audience/registration numbers, no flagship demonstrates a well-defined baseline → intervention → measured change with period and source. Scope numbers (screens, features, months, word limits) are not outcomes.
2. **The product appears too late.** [Ineed's opening viewport](./audit-2026-10-21-ineed-opening.png) has title, role and substantial whitespace before a legible interface or concrete decision. BalVoi, XY and Duck use much of the same template. A hiring manager scanning for 30 seconds may leave before seeing the strongest work.
3. **Original boards are now discoverable but not editorially resolved.** [The open mobile board](./audit-2026-10-21-ineed-board-mobile.png) is visible immediately, as requested, and can be toggled. Yet 9–25 original files per tab still create a second, often tiny or historically worded case inside the case. Open-by-default solves hiddenness, not curation.
4. **Several secondary cases still assert decisions without showing their evidence.** Dispatch, NexWave and AI Hive have potential complexity but little traceable alternative, constraint, user feedback, or product outcome. Fourteen equally accessible cases can make the strongest four less prominent.
5. **The site occasionally prioritises brand theatre over hiring clarity.** Large first-screen type, repeated marquees, long transitions into work, and footer engineering credits use space that could reveal role, product artifact, decision, and result. Fine metadata and image text are difficult to read on mobile.

## What changed since the previous audit

**Observed:** The homepage now says “Senior Product Designer / iGaming + complex products” in the first screen, gives a specific systems-oriented value proposition, and routes to iGaming work. [Desktop](./audit-2026-10-21-home-desktop.png) and [mobile](./audit-2026-10-21-home-mobile.png) show Duck Master as a “shipped game / now closed” starting point. Counts are consistent at 14 cases in the visible navigation/footer. Work collection tabs and XY's gallery tabs activate in this browser. The XYGO tab contains the original MP4 film. The four flagship cases now put original boards in an open native disclosure labelled “Original project boards,” with a file count and Show/Hide cue (text cue on wider screens, ± on mobile). I tested closing and reopening Ineed's board by pointer and keyboard.

**Interpretation:** These are meaningful gains in positioning, credibility and discoverability. The earlier finding that Work/XY tabs could not be activated is **not reproduced** in this audit. The open board makes the legacy material visible, but does not replace the need for short, readable evidence selections in the main narrative.

## Method, confidence and limits

- **Observed:** Visited the English homepage, Work and its B2B, iGaming and AI collections, About, CV, Contact, and all 14 case routes in the local browser at 1440, 768 and 390 px. No route in those sweeps showed document-level horizontal overflow. First-viewport media rendered where expected; a raw DOM count of incomplete `<img>` elements on long pages was **not** treated as breakage, because off-screen images are lazy-loaded.
- **Observed interactions:** Mobile menu opened and exposed Work/About/CV/Contact; Work collection switched to iGaming; Ineed's original-board disclosure closed and reopened; XYGO tab became selected and the MP4 element was present; empty Contact submission produced a visible validation alert. The board's accessible state was expanded when initially rendered. Browser error log was empty in the sampled XY state.
- **Not established:** Full contact delivery (no real message sent), all keyboard focus positions, screen-reader announcement quality, numeric contrast compliance, cross-browser behaviour, video autoplay/intersection timing, all images after full-page scroll, Core Web Vitals, production analytics, actual product usage, external source authenticity, or the facts behind claims made on old boards. A visual-regression pass is **inconclusive** without baseline images. The review is of the English locale, not a translation-quality audit.
- **Evidence taxonomy:** “Observed” means seen on this site or in the supplied assets. “Interpretation” is a hiring judgment. “Recommendation” is future work. No research, testimonials, outcomes, or numbers were invented. Where records no longer exist, label the limitation rather than fabricating a plausible replacement.
- **Tool gap:** The installed design-review helper binary did not run in this workspace, and Ruflo tools were not exposed. I applied the available design-review and browser-QA criteria manually in the running site; no plugin was installed.

## First impression and positioning

**Observed, first 10 seconds:** “Senior Product Designer / iGaming + complex products”; a named designer who turns game mechanics, two-sided journeys and complex rules into usable interfaces; available for work; Duck Master as the first evidence path. This is substantially clearer than the previous version. The [desktop hero](./audit-2026-10-21-home-desktop.png) pairs the thesis and shipped-game card, while [mobile](./audit-2026-10-21-home-mobile.png) puts the case card just below the first fold.

**Interpretation:** The target is no longer ambiguous. The distinctive proposition is **making complicated participation and transaction systems legible**, not simply “designing beautiful products.” That could appeal to iGaming studios, but the page does not immediately show *how* your design changed comprehension, completion, retention, or operating performance. “I design the systems behind the experience” is distinctive enough to retain; “I own the work from product structure through visual system and delivery” needs a linked proof point nearby. Do not mistake self-description or aesthetic polish for independent proof of seniority.

**Recommendation:** Keep the direct role/sector label and Duck's honest status. Bring a legible live-product frame and a one-sentence, evidence-qualified result or learning into the hero card. Offer an alternate “complex products” route to Ineed/BalVoi so non-gaming hiring managers are not forced through a closed game first.

## Perceived level by capability

| Dimension | Current published signal | Confidence | Still unproven |
|---|---|---|---|
| Visual craft | High: distinctive editorial system and credible game-world range | Medium–high | Production accessibility and craft at every state/breakpoint |
| Interaction design | Strongest in Ineed's paired journeys, BalVoi's editor, Duck's round, KENO's temporal states | Medium | How real users handled errors, latency, uncertainty and repeat use |
| Product thinking | Genuine reframing in Ineed; risk/control thinking in BalVoi and XY; mechanic simplification in Duck | Medium | Rejected options, decision authority, product strategy contribution |
| Systems/ownership | Whole-product and design-system responsibility stated across several products | Medium | Actual governance, handoff quality, engineering trade-offs at scale |
| Collaboration/leadership | Team and role are named in flagship metadata | Low–medium | Specific conflicts, alignment, mentoring or roadmap changes attributable to you |
| Measured impact | Approximate context numbers are carefully caveated | Low for effect, high for honesty | Retention, conversion, comprehension, completed jobs, editorial quality, revenue or risk outcomes |

**Level judgment:** The website supports a **senior interview with moderate confidence**, and a **senior hire only after evidence is verified in conversation**. It no longer reads like an unqualified concept gallery, but it does not yet prove sustained senior-level outcome ownership. Missing evidence is unknown ability, not a negative judgment about your actual work.

## Comparative ranking — current hiring impact for Senior Product Designer, iGaming-aware

This ranks the **published case as evidence**, not the absolute value of the work. Underlying-work signal and presentation quality are kept separate. Concept status does not make a case worthless, but it changes what it proves.

| Rank | Case | Underlying work signal | Published presentation | Best use / unproven point |
|---:|---|---|---|---|
| 1 | [Ineed](/en/work/ineed) | High: investor-driven model pivot, original platform plus two-sided release | Medium: strong narrative, visual proof too late | Lead complex-product case; completed service outcomes unknown |
| 2 | [BalVoi](/en/work/balvoi) | High: live regional product, inspectable human-in-loop AI workflow | Medium–high: coherent stages, screenshots too small | Lead AI/editorial case; bias-quality validation unknown |
| 3 | [Duck Master](/en/work/duck-master) | High relevance: shipped Telegram game, full system plus mechanic redesign | Medium: 10-second round dominates story | Lead iGaming route; retention and causal impact unknown; now closed |
| 4 | [XY Ecosystem](/en/work/xy-ecosystem) | High systems scope, approved pre-production | Medium: many boards, dense protocol text | Cross-product systems proof; no live adoption |
| 5 | [KENO](/en/work/keno) | Strong game-state/UI craft | Medium–high: film and states work, little product context | Specialist iGaming proof; release/testing unclear |
| 6 | [Soloos](/en/work/soloos) | Strong self-directed design/build ownership | High clarity on code and human review | Supporting technical range; user uptake unknown |
| 7 | [Vivaro.me](/en/work/vivaro) | Broad five-surface entertainment concept | High visual consistency, candid status | Short concept supplement; no product validation |
| 8 | [Meridian HR](/en/work/meridian-hr) | Good prompt/workflow-to-build trace | High process clarity | Supporting AI engineering case; take-home scope only |
| 9 | [Dispatch Center](/en/work/dispatch-center) | Potentially high-stakes operational UX | Low–medium: claims outrun evidence | Rebuild around one dispatch exception; launch/use unknown |
| 10 | [NexWave](/en/work/nexwave) | Potentially useful IoT hierarchy | Low–medium: conceptual flow more than tested work | Short support case until actual research/constraints supplied |
| 11 | [AI Hive](/en/work/aihive) | Unclear product depth | Low: generic AI-assistant assertions | Archive-level; no adoption or distinct decision shown |
| 12 | [Roo's Ruckus](/en/work/roos-ruckus) | Strong feature-world craft | Medium–high entertainment presentation | Specialist visual work; product effect absent |
| 13 | [Spearthrone](/en/work/spearthrone) | Strong art direction | Medium–high, overlaps Roo/KENO signal | Specialist visual work; product effect absent |
| 14 | [Razer UI](/en/work/razer-ui) | Narrow independent two-week exploration | Low–medium, older than current work | Archive; weak senior evidence |

## Detailed case reviews

### Ineed — feature prominently; highest-value revision

**Observed:** The case establishes authorship of the first company-led platform and later customer/professional apps; investor rejection triggered a narrower home-appliance and licensed-individual model. It gives approximate registration context (~800 customers/~100 professionals), explicitly not completed-job evidence. The new journey material shows service request, matching, acceptance, tracking and completion on both sides. The original boards are open by default, including an old “First Version” tab and a 15-file release tab. **Interpretation:** This is the clearest senior-level product reframing and multi-actor design in the portfolio. Its top section still delays the before/after product comparison, and open boards can bury the release story in historic promotional slides. **Keep:** both authored versions, business-model reason for pivot, paired actor states and caveated registration source. **Cut/shorten:** repeated board pages and first-version promotional language from the main proof path (retain as archival source). **Clarify/reorder:** put a one-screen “company dashboard → customer/professional apps” architecture and your precise decision role before the extended narrative. **Expand:** why home appliances won, licensing/trust, pricing and cancellation/error states, and what happened after registration. **Most valuable real material:** dated funnel definitions and source, request-to-match/job-completion figures if they survive, investor/client decision notes, readable original/release screens. Do not manufacture a conversion story from registrations.

### BalVoi — feature; strengthen validation and editorial safeguards

**Observed:** The live, region-limited product and DeBiasIt flow show source submission, profile/reading/language controls, progressive processing, source/alternative comparison, summary and detailed analysis, and sentence-level alternatives plus manual rewrite. Capability numbers describe the UI, not measured benefit. **Interpretation:** This is strong human-control design in an AI product, especially for a sensitive “bias” claim. It needs clearer explanation of what the scores mean, what they cannot establish, and where a journalist remains accountable. **Keep:** visible system progress, side-by-side comparison and sentence-level human choice. **Cut:** multiple full-page captures with unreadable text/footer chrome. **Reorder:** open with a readable source→analysis→edit triptych, then the system map. **Expand:** why summary versus detailed modes were chosen, alternative considered, failure/uncertain output states, validation with editors, collaboration with engineering/model team. **Most valuable real material:** score methodology and limits, real editor feedback or acceptance/rejection examples, release scope by region. Do not claim a measured reduction in bias without a validated evaluation.

### Duck Master — first iGaming link; broaden beyond one mechanic

**Observed:** The Telegram game launched and later closed after roughly a year. The case states responsibility for the broader game UI and system, and explains simplifying a proposed buy/sell trading session into a timed up/down bet. Historical Google Analytics audience context is approximate and not attributed to this change. **Interpretation:** Strong sector match and useful product judgment, but the top story overweights the market mechanic and risks making the rest of the game invisible. Closing the product honestly is a strength if paired with a retrospective. **Keep:** launch/closure status, real screenshot, old/new mechanical trade-off, full-system scope. **Cut:** invented chat testimonials or implied causal claims. **Reorder:** show the game map (career/cards/trading/market/social), then zoom into the round decision as one of several contributions. **Expand:** stake/odds/outcome comprehension, Telegram constraints, responsible-play and pacing, title/authority alignment between “Creative Director” and “Product Designer,” what contributed to closure if known. **Most valuable real material:** real feedback, old-flow artifact, GA metric definition/period, play-session or return-rate data if retained. If unavailable, say so.

### XY Ecosystem — feature as approved pre-production, never as launched impact

**Observed:** Four connected protocol surfaces plus XYGO, a shared UI language, transaction/terms patterns, 12+ months of work. The page explicitly says approved pre-production and no platform launch; the XYGO tab contains the original MP4 film. **Interpretation:** Shows systems breadth and risk-aware interaction design; the case is harder to read because large dark boards and tiny embedded text obscure the specific decision. **Keep:** stage clarity, trust/terms decision, film. **Cut:** repetitive protocol slides from the primary sequence. **Reorder:** one cross-product map, then a detailed transaction sequence where shared pattern and protocol-specific disclosure are both legible. **Expand:** where consistency intentionally breaks, specific fees/lock/risk comprehension, stakeholder approval criteria, engineering handoff. **Most valuable real material:** annotated approved flow and design-system source, review notes, testing if done. Never convert approved design-scope numbers into financial or usage results.

### KENO — specialist iGaming UI proof, not a product-impact flagship

**Observed:** Number selection, draw, result and motion film communicate temporal game states. The 80-number/20-draw figures are rules. **Interpretation:** Strong visual/state craft, but the page does not establish release, user testing or product outcomes. **Keep:** motion and state sequence. **Cut:** repetitive decorative frames. **Expand:** betslip, errors, selection-limit and payout-comprehension states; show how dense information remains legible on mobile and under reduced motion. **Real material needed:** prototype/test recording or shipped status. **Placement:** near Duck in a specialist iGaming route, clearly labelled for the evidence it offers.

### Soloos — technical ownership support

**Observed:** Self-directed implemented AI-assisted career workspace with profile/job signals/draft/human review, scoped technical choices and automated tests; illustrative content is labelled. **Interpretation:** Credible full-cycle ownership, not yet proof of market value. **Keep:** actual built workflow and boundary between AI suggestion and user choice. **Cut:** repeated generic AI ambition. **Expand:** real task run, failure recovery, what users found difficult if tested. **Real material needed:** deployment state, pilot feedback and task-completion evidence. **Placement:** supporting systems/engineering case.

### Vivaro.me — concise entertainment concept

**Observed:** Explicit recruitment concept spanning discovery feed, casino, live, sports and challenges, with desktop/mobile system. **Interpretation:** Demonstrates breadth and composition, not an employed product launch. **Keep:** honest status and cross-surface navigation. **Cut:** redundant screens that only prove stylistic consistency. **Expand:** one hierarchy decision, reward-pressure/accessibility trade-off, alternate navigation models. **Real material needed:** original brief, actual critique, prototype testing. **Placement:** short concept complement to shipped Duck, not equivalent evidence.

### Meridian HR — concise AI-process supplement

**Observed:** Clearly marked recruitment task with role-specific prompts and coded deliverables. **Interpretation:** Excellent traceability of a bounded exercise; not evidence of long-term product leadership. **Keep:** brief→system→prototype chain. **Cut:** repeated process screenshots. **Expand:** one failed output, correction and quality trade-off. **Real material needed:** permitted reviewer feedback or a controlled usability exercise. **Placement:** AI Engineering collection.

### Dispatch Center — potential hidden senior case

**Observed:** Broker/carrier/driver operational dashboard and triage claims, but little rendered evidence of a specific incident from alert to resolution. **Interpretation:** This domain could demonstrate senior judgment better than several polished concepts if the work existed in production; the current case does not prove it. **Keep:** action-first hierarchy. **Cut or source:** quantified “tools replaced” claim. **Expand:** stale data, alert severity, cross-role handoff, routing exceptions, operator validation and launch status. **Real material needed:** anonymised dispatch task/brief, one genuine exception trace, actual feedback. **Placement:** improve before featuring.

### NexWave — shorten unless domain evidence can be supplied

**Observed:** Smart-home hierarchy built around rooms/devices/automations; the case asserts a research-derived mental model. **Interpretation:** Coherent premise, but onboarding, offline/error behaviour and actual integrations are not evidenced. **Keep:** room/routine organisation. **Cut or source:** “5+ apps” and research language if records cannot substantiate them. **Expand:** permissions, device-pairing and recovery states, tested alternatives. **Real material needed:** research notes, constraints, test observations, release status. **Placement:** support case, not lead.

### AI Hive — most replaceable B2B entry

**Observed:** AI suggestions, dashboard and collaboration ideas, with a concept/prototype stage. **Interpretation:** Visually competent but generic beside BalVoi and Soloos. **Keep:** only a concrete human-override workflow if supported. **Cut:** broad unsourced “AI should be helpful” statements. **Expand:** specific task, failed suggestion, corrective interaction and test. **Real material needed:** brief, prototype and critique evidence. **Placement:** archive/shorten unless distinctive evidence exists.

### Roo's Ruckus — specialist game-craft entry

**Observed:** Independent slot concept with a 5×5 board and character-linked wild/multiplier/respin logic. **Interpretation:** Strong character-to-mechanic craft, not released-product evidence. **Keep:** a readable feature-state sequence and strongest art. **Cut:** repeated world-building art without interaction explanation. **Expand:** payout/volatility comprehension, motion and accessibility trade-offs. **Real material needed:** playable/prototype test or critique. **Placement:** specialist gallery, secondary to Duck/KENO.

### Spearthrone — specialist visual-world entry

**Observed:** Independent Spartan slot concept, 6×5 reels, tumbles, multipliers and cinematic material system. **Interpretation:** Art direction is strong but overlaps Roo's hiring signal. **Keep:** one motion and one legible reel-state plate. **Cut:** repetitive spectacle. **Expand:** symbol hierarchy at play speed, win-state legibility, reduced-motion treatment. **Real material needed:** prototype/critique. **Placement:** specialist gallery.

### Razer UI — archive-level exploration

**Observed:** Unofficial brand-inspired solo concept from 2022, two-week scope. **Interpretation:** Demonstrates earlier execution, not current senior-level product thinking; it is a weaker visual standard than the recent work. **Keep:** optional archive link. **Cut:** prominence in the senior hiring path. **Expand:** not worth prioritising without a distinct decision or real validation. **Real material needed:** no new invented story; retain scope honesty.

## Page-by-page UI and usability review

| Page | Observation | Interpretation / recommended treatment |
|---|---|---|
| [Home `/en`](./audit-2026-10-21-home-desktop.png) | Senior/iGaming label, named value proposition and closed-but-shipped Duck card in first desktop screen; on mobile the card begins below the first screen. The selected-work tabs are accessible in the page body. | Much better positioning. Shorten the vertical runway to the first actual product frame on mobile; connect the hero's “systems” claim to one outcome-qualified proof. |
| [Work `/en/work`](./audit-2026-10-21-work-desktop.png) | Clear collection tabs and 14 cases; product collection opens with BalVoi/Ineed and iGaming tab opens with Duck. Tab activation worked. | Good audience routing. Add a visible evidence tier or project stage to every card, and a curated “start with these 3” strip so 14 cases do not appear equal. |
| Products `/en/work/products` | B2B collection contains stronger shipped/system cases and thinner concepts. | Keep collection, order by evidence rather than chronology or asset volume. |
| Entertainment `/en/work/entertainment` | Duck is first; game craft and concepts follow. | Correct for iGaming. Differentiate shipped game, designed-but-unlaunched concept and recruitment exercise in the cards themselves. |
| AI Engineering `/en/work/ai-engineering` | Soloos and Meridian have explicit independent/test-task boundaries. | Useful secondary lens; do not imply they replace client outcome evidence. |
| About `/en/about` | “DESIGN IS A BUSINESS.” is visually striking; role, work history and proof appear later. | Keep visual identity, but surface a concrete product-decision example earlier. The dramatic headline alone does not establish commercial effect. |
| CV `/en/cv` | Readable professional history and selected cases. | Match the order to the senior narrative: Ineed, BalVoi, Duck, XY. Reconcile role naming and distinguish product/company/contract scope. |
| Contact `/en/contact` | Form, email and LinkedIn paths; empty send shows inline validation. It promises reply within 24 hours. | Useful redundancy. Verify actual delivery/error handling separately; retain the 24-hour claim only if reliable. No live message was sent in this audit. |
| Four flagship cases | Consistent title/role/duration/team/status blocks, scope map, one detailed decision, curated gallery and now-open archival boards. [Ineed opening](./audit-2026-10-21-ineed-opening.png), [open board](./audit-2026-10-21-ineed-open-board.png). | The template is polished but too similar across different products. Lead each case with its strongest artifact and one unique decision; keep archival boards as clearly secondary evidence. |
| Legacy/craft cases | Screens and motion often have more visual immediacy, but decision and result context varies. | Keep visual energy, add concise captions stating *what choice the image proves*. Do not turn asset counts or rules into outcome tiles. |
| Global footer | “Next.js 16 · Tailwind 4 · Vercel” and `v2026.07` are visible in October 2026. | Useful maker detail, but overprominent to a hiring reader; the version stamp appears stale and can create avoidable doubt. |

### UI and visual craft

**Excellent:** Distinctive typographic hierarchy, disciplined black/paper contrast, deliberate accent use, bold editorial rhythm, rich game-specific visuals. The grid and rule system make the site recognisably yours rather than a generic card portfolio. **Uneven:** The huge display type often consumes the full first screen while the product artifact waits below. BalVoi text-heavy screenshots and XY dark boards are not legible at page width; the original slide artwork mixes styles from different stages. Decorative marquees and repeated template sections slow scanning. **Not fully tested:** precise contrast ratios and every animation's reduced-motion variant.

**Proposed direction:** Preserve the black/paper/purple identity but make the evidence plate the dominant visual component. At the top of each flagship case place a high-resolution crop (or code-rendered workflow if no usable crop exists) with four adjacent labels: problem, constraint, decision, observed consequence/unknown. For Ineed, pair old company model and new two-app model; for BalVoi, make source→analysis→human edit readable; for Duck, show one round state and the rest of the game system; for XY, compare a shared transaction pattern across two surfaces. On mobile, put the actual frame **before** long prose, with a short caption directly below. Use case-specific colour only within the artifact, not the shared site chrome.

### Usability and accessibility

**Observed positives:** Mobile navigation opens; collection and gallery tabs change selected state; native `<details>` works by pointer and keyboard and reports expanded state; Contact empty-form validation is visible; routes at 390/768/1440 showed no horizontal overflow; sampled browser error log was empty. **Observed friction:** Mobile header language buttons measure approximately 42×44 px and the “Back to work” text link has a roughly 17 px-high visual box, below a comfortable 44 px tap target; these are *measured element boxes*, not a full adjacent-target audit. The board toggle's explanatory Show/Hide words disappear on mobile, leaving only ±; its now-open contents are obvious, but the ability to close them is less explicit. Screenshot links still use generic “visual N” names, so accessible labels say little about content. A floating project-chat control overlaps lower-right artwork in some case views. **Recommendations:** Enlarge small hit areas without changing the typography; expose “Hide boards” on mobile if space permits; give image links descriptive names and captions; check focus visibility in both themes; allow chat affordance to avoid media/text overlays; run screen-reader and contrast tests before asserting WCAG compliance.

**Loading/motion:** The long cases lazy-load many full boards. That is sensible, but the newly open archive may greatly increase page length and decoding work. Film presence was verified; autoplay/pause by intersection and reduced-motion behaviour were **not** re-proven in this pass. A performance budget and real-device check are still needed. The many off-screen image elements cannot be classified as broken merely because they are not loaded at first viewport.

## Portfolio composition

For a Senior Product Designer seeking iGaming, keep **Duck Master → KENO → Ineed → BalVoi → XY** as a curated interview path: shipped game plus specialist state design, then two-sided service and AI/product-system depth, then approved cross-product design. The main homepage can keep Duck first, but should offer Ineed/BalVoi as the equally obvious path for non-gaming roles. Within the general Work grid, keep **Ineed → BalVoi → Duck → XY** as the evidence-weighted top four. This is not a recommendation to remove any case: label and group the remaining ten so concepts, test tasks, and shipped work are not conflated.

There is enough **range**: game systems, editorial AI, marketplaces, Web3, IoT, operations and independent implementation. There is not yet enough **published depth of consequence**. The next case you need is not another invented screen; it is a real released workflow with a traceable decision and a credible measure or documented qualitative result. If past analytics are unavailable, show the actual product artifact, dated stakeholder/user evidence if you have it, and the limit of what can be concluded.

## Prioritised improvement backlog

| Priority | Change | Hiring impact | Effort | Dependency |
|---|---|---|---|---|
| P0 | Move a legible product artifact and case-specific decision into the first screen of Ineed, BalVoi, Duck and XY | Very high | Medium | Existing screen assets; no new metric required |
| P0 | Build an evidence ledger for all four flagships: metric definition, baseline/comparison, time period, source, your contribution, caveat | Very high | Medium–high | Real GA/project records or explicit “not retained” |
| P0 | Clarify Duck Master's full-system role versus market mechanic, title and closure retrospective | High for iGaming | Medium | Your specific responsibilities and known closure context |
| P1 | Curate open original boards with an introduction, anchor links and selected “must-see” frames; keep full archive visibly secondary | High | Medium | Identify 3–5 decisive existing frames per case |
| P1 | Redesign BalVoi and XY dense media as readable annotated sequences | High | Medium | High-resolution originals or faithful code recreation |
| P1 | Enlarge mobile small targets; improve board-toggle text and image-link descriptions; verify focus/contrast/screen-reader behaviour | High usability | Medium | Manual/automated accessibility test environment |
| P1 | Distinguish shipped / approved pre-production / concept / test-task on every card and CV entry | High trust | Low–medium | Confirm exact stages |
| P1 | Update footer version and reduce colophon prominence; remove redundant first-screen theatre | Medium | Low | Editorial decision |
| P2 | Reconstruct Dispatch and NexWave around one real decision and validation; otherwise shorten them | Medium | High | Genuine briefs/feedback/source screens |
| P2 | Shorten AI Hive, Razer and overlapping slot concepts while retaining them in a specialist/archive layer | Medium focus | Low–medium | Case-order decision |
| P2 | Test form delivery, video intersection behaviour, full keyboard order, contrast, mobile devices and production performance | High quality | Medium | Safe staging/prod test plan and measurement tools |

### Roadmap

**Quick improvements (days):** first-screen artifact/caption on the four flagships; mobile tap targets and explicit board cue; fix version stamp; stage labels and curated case path. **Deeper revisions (weeks):** construct actual before/after decision plates, source-qualified evidence ledgers, readable BalVoi/XY state walkthroughs and a Duck whole-game map; audit responsive media/performance and accessibility on real devices. **Longer-term:** obtain or generate *real* validation through permitted product/user access, document cross-functional decisions, and replace weaker concept emphasis with a demonstrably measured released workflow. Do not invent past outcomes to close the gap.

## Five actions with the highest likely hiring return

1. Put a readable **artifact + decision + evidence status** above the fold in the four flagship cases.
2. Make **Ineed's model pivot** an inspectable before/after journey with real role and result definitions.
3. Make **Duck Master** a complete shipped-game story, including its closure, with the timed market round as one focused decision.
4. Qualify every flagship number by **definition, period, source and causal limit**; seek real missing data, never fabricated metrics.
5. Curate a **five-case iGaming-to-systems path**, while keeping all 14 discoverable under truthful project-stage labels.

**Boundary:** Apart from the requested default-open original-board fix, this audit proposes changes only. No further portfolio UI or case content was changed for these recommendations.
