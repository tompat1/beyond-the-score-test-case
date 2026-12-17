# BEYOND THE SCORE — Next Level

## Agent execution brief

**Repository:** https://github.com/tompat1/beyond-the-score-test-case  
**Public case:** https://beyond.rynell.org  
**Owner:** Thomas Rynell  
**Target:** Visual Content Creator, Tillsammans, Stockholm.  
**Objective:** Polish the existing campaign and production engine into a convincing, social-first agency portfolio case. Do not redesign or rebuild what already works.

## 1. Mission and guardrails

The case must sell creative ability first, production intelligence second, and implementation third (roughly 60/30/10 editorial emphasis, not a rigid layout quota). Demonstrate cinematic storytelling, AI direction, reactive sports motion, Swedish localization, reusable templates and efficient multichannel production. This is an independent speculative campaign, not commissioned work or an actual betting brand campaign.

Preserve the existing identity: Carbon Black `#0B0B0D`, Chalk White `#F4F4F0`, Acid Lime `#CCFF00`, Electric Violet `#7B2CBF`; custom orange `#FF4D00` is a studio example. Preserve condensed display typography, JetBrains Mono data typography, editorial grid, cinematic 35mm aesthetic, bilingual EN/SV content and existing studio functionality. Verify actual font implementation against README before changing it. Avoid generic SaaS styling, excessive animation, unnecessary dependencies, and scope creep. Never invent metrics, clients, testimonials, live data integrations or Adobe/Bannerflow experience.

## 2. Evidence and starting point

The December 16 review used four owner-supplied desktop screenshots, README, repository tree, package.json, and selected source files. It did not execute the build, watch the full film or linked clip, test mobile, or verify exports. Recheck current HEAD; earlier observations may be stale.

Observed: strong hero with 40-second vertical campaign player; AI pipeline section with seven scenes and two portraits; prompt explorer; Live System Studio with match inputs, accent presets and format preview; architecture section with Codespaces/StackBlitz links. Source confirms React/Remotion Player, editable MatchData, Zod schema, six registered compositions, playback controls and timeline, EN/SV state, responsive CSS, focus styling and reduced-motion media query. Actual runtime behavior remains to be tested.

Documented pipeline: Nano Banana Pro keyframes/portraits → Google Flow/Veo motion → Flow Music soundtrack (as stated on site) → media assets + typed match data → Remotion compositions → web preview / CLI MP4 rendering. Verify actual asset provenance and soundtrack before publishing claims. Do not imply the AI generation stage is automatically triggered by match data unless implemented and tested.

| Composition | Resolution | Duration at 30 fps |
|---|---|---|
| HeroFilm-9x16 | 1080×1920 | 40 s / 1200 frames |
| GoalTicker-9x16 | 1080×1920 | 5 s / 150 frames |
| PlayerOfTheMatch-9x16 | 1080×1920 | 3 s / 90 frames |
| MatchdayPoster-4x5 | 1080×1350 | 5 s / 150 frames |
| ScoreGraphic-1x1 | 1080×1080 | 5 s / 150 frames |
| CasePresentation-16x9 | 1920×1080 | 6 s / 180 frames |

## 3. Execution order

### Phase 0 — Baseline and safety (before edits)
- [ ] Inspect HEAD, git status, README, portfolio.md, blueprint, existing agent instructions, package lock, source and asset inventory. Do not overwrite unrelated work. Use a feature branch; do not deploy or push without authorization.
- [ ] Use the Node version required by package.json. Run `npm ci`, `npm run lint`, `npm run build`; record exact failures and distinguish pre-existing issues. Inspect `npm run dev` and `npm run studio`.
- [ ] Capture actual desktop (1440 and 1920 widths) and mobile (360, 390, 430 widths) screenshots, including hero, material, studio, system and footer. Test both languages. Capture baseline console/network errors and loading metrics.
- [ ] Inventory actual videos, audio, keyframes and portraits; check duration, codecs, dimensions and missing assets. Inspect full hero film with sound and muted; inspect individual clip https://beyond.rynell.org/assets/video/clip-1a.mp4#t=0,2.5. Verify that fallback imagery is not silently substituted in final showcase renders.
- [ ] Map every proposed improvement to existing functionality; skip work already complete and report evidence.

### Phase 1 — P0: recruiter-facing polish
- [ ] Add visible author attribution and role near hero: Thomas Rynell — Creative Direction, Visual Design, Motion, AI & Development (confirm actual contributions). Keep independent case label.
- [ ] Keep film prominent. Add clear actions: “Se kampanjfilmen / Watch campaign film” and “Testa Live Studio / Try Live Studio”; retain existing case navigation without redundant controls.
- [ ] Tighten hero copy for quick scanning. Lead with the creative concept, then explain the production system in plain language. Avoid unmeasured speed claims.
- [ ] Provide a gallery of finished social outputs: goal, matchday, player story and full-time result at minimum, plus hero and widescreen case presentation where useful. Show actual renders, not placeholder mockups. Label aspect ratio, duration and intended channel. Use accessible playback controls and posters.
- [ ] Explicitly label fictional teams, players, match data and AI-generated imagery where applicable. Distinguish simulated event data from real live feeds. Avoid misleading “LIVE” labels without context.
- [ ] Improve small functional text (existing CSS includes 8–12px labels), contrast, focus visibility and mobile navigation. Keep editorial typography but prevent clipped headlines and horizontal overflow. Prioritize readable controls over decorative microtype.
- [ ] On mobile, make film and quick demo easy to reach; stack studio controls and preview logically. Verify touch targets, video controls and orientation changes. Do not rely on desktop CSS alone as proof.
- [ ] Add clear author/contact/portfolio link (https://rynell.org) near the end. Verify all navigation, source links and bilingual copy.

Suggested hero copy (adapt to verified implementation):

> Varje ögonblick. Varje känsla. Varje match. En filmisk sportkampanj möter ett återanvändbart produktionssystem. Från AI-regisserat bildspråk till reaktiv motion och kanal­anpassat innehåll — i en och samma kreativa process.

### Phase 2 — P1: one-click reactive demo
- [ ] Add a lightweight demo before advanced Live Studio, reusing existing MatchData and actual Remotion compositions, not a disconnected fake animation.
- [ ] Default scenario: fictional STHLM ATHLETIC vs NORDIC UNITED, 1–1 at 88 minutes. “Simulera mål / Simulate a goal” triggers 89th-minute Lindqvist #10 goal, transition 1–1 → 2–1. Show synchronized outputs for 9:16, 4:5 and 1:1, using format-appropriate compositions; if a format is not a goal template, label it honestly or create a suitable variant.
- [ ] Allow accent switching (lime/violet/orange), reset/replay, and optional handoff to advanced editor. Use one canonical state, deterministic playback, clear simulated-data label, and accessible status feedback. Preserve advanced editor controls and timeline.
- [ ] Lazy-mount or pause offscreen players; avoid three heavy simultaneous video decoders on mobile. Respect reduced motion, and do not autoplay audio.
- [ ] Acceptance: one click demonstrates the goal transition without manual field editing; all applicable outputs agree on score, scorer and minute; replay/reset work; color changes propagate; no console errors.

### Phase 3 — P1: creative evidence and social craft
- [ ] Add a concise “creative decisions” layer to the existing prompt explorer: intent, style lock, camera direction, emotional beat, editing and sound choices. Keep seven scene anchors and two portraits; verify labels and translations.
- [ ] Show authentic keyframe → motion → final composition examples. If genuine rejected generations exist, show one rejected/approved pair and explain why (continuity, anatomy, lighting, motion artifacts, typography). Never fabricate a rejected example as historical evidence.
- [ ] Review film arc: tension → acceleration → impact → euphoria/frustration → release/brand reveal. Check visual continuity, pacing, transitions, music synchronization, legibility, silent viewing, audio clipping and flash intensity. Change the cut only if review reveals an issue.
- [ ] Demonstrate TikTok/Reels safe zones using clearly labeled, current platform-specific guides; verify against current platform guidance rather than hardcoding guessed margins. Show how 9:16, 4:5 and 1:1 layouts adapt rather than simply crop.
- [ ] Include actual Swedish and English content examples, not just translated navigation. Add concise sample post copy and a hypothetical community response if useful; do not imply real publication or engagement.
- [ ] Provide actual downloadable MP4 samples (and still PNG if useful) with size/duration labels. Browser download of pre-rendered assets is sufficient; do not build a cloud rendering service for this application unless separately approved.
- [ ] Measure time from editing match data to preview and to completed export; record hardware, render settings, sample count and whether assets were pre-generated. Publish only measured results, distinguish AI asset generation from template rendering, and avoid unsupported comparisons with manual workflows.

### Phase 4 — P2: harden production system
- [ ] Inspect `src/data/matchData.ts`, `src/Root.tsx`, `src/App.tsx`, `src/App.css`, `src/i18n/translations.ts`, compositions, components and static asset helper.
- [ ] Replace duplicated defaultProps in Root.tsx with canonical defaultMatchData plus intentional composition-specific overrides (e.g. portrait/violet for MatchdayPoster). Preserve output behavior. Centralize shared design tokens across web and motion where practical.
- [ ] Declare `zod` as a direct dependency if still absent; select a version compatible with installed Remotion, update lockfile and test clean install.
- [ ] Strengthen schema and editor validation: nonnegative integer scores, sensible match-minute syntax including stoppage time, nonempty required fields, valid hex, bounded text/stat counts and appropriate asset paths. Handle invalid intermediate input without crashing or silently corrupting preview. Do not enforce goal-only rules on general full-time/matchday data; validate event-specific transitions separately.
- [ ] Test long Swedish team/player names, diacritics, zero and multi-digit scores, extreme stats, custom colors (including low contrast), missing media and empty inputs. Ensure text fits or wraps intentionally and contrast remains readable.
- [ ] Verify all six compositions use correct props, dimensions, fps and duration. Check preview/export parity at representative frames and transitions. Verify static asset paths under deployed base URL and fallback behavior.
- [ ] Confirm CLI commands in README work with installed version. Render each composition using default props and at least one custom JSON fixture; inspect actual MP4s. Add a reproducible batch-render script only if existing documented loop is insufficient. Keep generated heavy assets out of git unless intentionally published.
- [ ] Check Codespaces/StackBlitz links and studio walkthrough. Clearly distinguish real studio capture from illustrative UI. Keep technical architecture secondary to finished creative work.
- [ ] Document rights/provenance for generated imagery, music, fonts, tools and Remotion licensing. No real athlete likeness, club marks or third-party assets without appropriate rights. Public repo currently has no declared license in metadata; do not choose a license on owner's behalf. Note that any future regulated betting campaign requires client-specific legal review; do not add betting promotions to this case.

## 4. Acceptance gates / QA

| Gate | Required evidence |
|---|---|
| Build | Clean install, lint/typecheck and production build logs; no new failures |
| Creative | Full film reviewed with/without sound; actual finished outputs inspected; no unintended fallback or obvious artifacts |
| Reactive | Screen recording of one-click demo, reset, accent change and advanced edit; consistent data across outputs |
| Mobile | Actual screenshots at 360/390/430 widths; no clipped hero, unusable controls or page overflow |
| Accessibility | Keyboard navigation, visible focus, meaningful labels, language metadata, WCAG AA contrast checks, reduced motion, captions/transcript where speech requires it; no claim of full compliance without audit |
| Performance | Record mobile/desktop loading metrics and network/console results; lazy media, sensible posters/preload, no unnecessary simultaneous playback |
| Exports | Six verified render outputs with dimensions, duration, audio status and sample custom props; inspect representative frames |
| Integrity | Fictional data labeled, rights/provenance documented, no unsupported performance or live-feed claims |
| Recruiter | Within 60 seconds: identify author and concept, watch film, see finished social outputs, understand reactive demo, find contact |

## 5. Delivery and reporting

Work incrementally in phases; keep commits focused. Do not introduce new infrastructure, redesign the identity, publish to social channels, contact Tillsammans or deploy without explicit approval. If time is limited, complete Phase 0 and P0 first, then the one-click demo. Do not delay the job application for optional engineering polish.

Deliver:
- `NEXTLEVEL_REPORT.md`: current commit, baseline findings, changes by priority, files changed, test commands/results, measured timings, remaining risks and explicit verified/not verified status.
- Before/after screenshots and a short actual studio demo recording; record paths in report. Include mobile and desktop, both languages where relevant.
- Render manifest with output files, dimensions, duration and tested props. Document reproduction commands.
- Updated README/portfolio documentation reflecting actual behavior, not aspirations.
- Final go/no-go for application readiness; separate optional enhancements from blockers. If a gate cannot be tested, mark it unverified and explain why.

## 6. Application positioning (copy reference, not a task to send)

BEYOND THE SCORE — an independent AI-powered, social-first sports campaign. Every moment. Every emotion. Every game.

Present Thomas as a Visual Content Creator / AI Creative Producer who combines creative direction, filmic storytelling, motion and reusable production systems. The project demonstrates a transferable approach to dynamic content production relevant to Bannerflow, not Bannerflow experience itself. Keep Adobe experience claims separate and factual. The project does not independently establish hands-on camera production, real sports community management or commercial betting experience.

**Definition of done:** A recruiter sees compelling creative work immediately, understands the value of the actual production engine in one interaction, and can explore the process and source without needing to install anything. Preserve the existing strong visual identity throughout.
