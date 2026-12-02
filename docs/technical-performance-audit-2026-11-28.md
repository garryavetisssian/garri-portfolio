# Portfolio technical performance audit — 28 November 2026

Scope: repository and local implementation review. This pass preserves structure, visuals, and copy. No field Core Web Vitals or production traffic data were available, so the findings below are implementation evidence rather than measured user impact.

## Priority list

1. **Build reliability — high.** The default build can wait during font retrieval. The app imports three families through `next/font/google`; an offline or restricted environment cannot fetch them. A prior local Webpack build failed with `ENOTFOUND fonts.googleapis.com`, while the same build with network access succeeded. A future pass should self-host the existing font files to remove this build-time dependency without changing typography.
2. **Repeated page scans — medium, fixed in this pass.** `MotionDirector` observed all child-list mutations and queried the entire page for unobserved motion nodes for each mutation. Batched scans to one animation frame. This particularly limits redundant work during client-rendered updates.
3. **Large media repository — medium.** `public/cases` is about 301 MB and `public/case-assets` about 150 MB. Many files are multi-megabyte videos, PNGs, and GIFs used by deeper cases. The already-created 720-pixel WebP cover copies substantially reduce the homepage card transfer. Audit each heavy case route's requested bytes before transcoding; preserve original product screens and accessible detail.
4. **Full-page motion styling — medium.** `src/app/globals.css` contains accumulated global layers and many image-backed effects. Consolidation could lower CSS parse and style-recalculation cost, but selectors are visually coupled, so this needs a screenshot comparison across routes/themes before changing it.
5. **Continuous scroll work — lower.** Smooth scrolling, the header, and MotionDirector each listen to scroll or drive animation. They should be profiled together in a browser performance trace on a typical desktop and a lower-power phone before changing behavior.

## Changes and checks

- Batched MutationObserver work in `src/components/ui/MotionDirector.tsx` with `requestAnimationFrame`; cancel the pending scan on cleanup.
- Added a repository instruction and small counter at `.agents/performance-audit-cadence.json` so a future agent working on every third portfolio request runs a bounded technical review. This is prompt-driven, not an autonomous background job.
- No page structure, case content, or product artwork changed.
- Targeted ESLint and TypeScript checks passed. A final Webpack production build generated all 74 pages successfully. The local production preview loaded without page errors during desktop theme and logo-state checks. These checks do not replace a measured performance trace.

## Next measured pass

Capture network transfer, LCP, long tasks, and scroll frames for the homepage, Work archive, and one media-heavy case on desktop and mobile. Then optimize the largest verified bottleneck first. Compare before/after screenshots and maintain reduced-motion behavior.
