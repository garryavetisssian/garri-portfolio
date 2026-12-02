# Portfolio media size audit — 2026-12-02

## Why the project was large

The deployed `public/` tree was **486 MB** before this pass. Its largest groups were `public/cases/` (301 MB) and `public/case-assets/` (150 MB). High-resolution PNG decks and Roo’s Ruckus sprite sheets, three `.mov` case films, gameplay MP4s, and large GIF animations accounted for most of it. These files were copied into the static deployment even when a visitor opened only one case.

The local working directory was also large for separate reasons: `.git` history, `node_modules`, and the generated `.next-dev` preview cache. Those are not static site media. `.vercelignore` explicitly excludes those folders, plus local source art, audit documents, and asset-generation scripts. This audit measures local files, not Vercel's account storage or transfer reports.

| Static media group | Before | After |
| --- | ---: | ---: |
| All `public/` | 486 MB | 202 MB |
| `public/cases/` | 301 MB | 133 MB |
| `public/case-assets/` | 150 MB | 33 MB |

## Changes

- The Roo’s Ruckus and Spearthrone presentation PNGs, their game assets, KENO visuals, the Vivaro cover, and BalVoi evidence screens now serve same-dimension WebP derivatives. Across 72 files, the image conversion reduced **241 MB of source PNGs to 48 MB** of served WebP. Source PNGs are retained locally in `assets/case-originals/`, excluded from deployment and ignored by Git so they cannot enlarge future commits. The previously tracked copies remain recoverable from Git history.
- `.mov` case films and the larger MP4 captures now serve H.264 MP4 at up to 1920 pixels wide and 30 fps. GIFs now serve looping animated WebP at up to 1200 pixels wide and 15 fps. This motion pass reduced **166 MB to 70 MB**. Source movies and GIFs are archived with the PNGs. The three `.mov` case routes and the AIHive narrative now point to the optimized media.
- The 16 gallery covers use the full supplied product artwork without cropping its top. Supplied layers no longer receive the added feathered fade or blurred shadow. The original project artwork is stored in `assets/campaign-supplied/`.
- The conversion scripts are `scripts/optimize-case-images.mjs` and `scripts/optimize-case-motion.mjs`. The motion script requires FFmpeg on `PATH` or `FFMPEG_BIN`.

## Verification and remaining weight

TypeScript, lint (existing warnings only), Vivaro's case check, and the 74-page production build passed. Browser checks at 1440 pixels wide loaded the Work gallery, Roo’s Ruckus, Spearthrone, AIHive, and Ineed with no missing images, HTTP errors, or horizontal overflow. This is local work; no deployment size has been measured after publication.

The remaining `public/` tree is about **202 MB**. The largest single assets are the Roo’s Ruckus film (20 MB), Spearthrone film (13 MB), MARS gameplay showcase (10 MB), and Spearthrone animated presentation (9 MB). The Spearthrone animation was tested for recompression; the result was larger, so its original remained. Further reduction would require more visible motion or detail loss, or external media hosting. The WebP and H.264 derivatives are visually lossy; original source files remain available locally and in earlier Git history.
