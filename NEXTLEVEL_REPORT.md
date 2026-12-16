# NEXTLEVEL_REPORT — BEYOND THE SCORE

Brief: `nextlevel.md`. Branch `feat/next-level`, cut from `main` at `40090bc` (feat: add internationalization support…). Work dates: 2026-12-16.

**Deployed on 2026-12-16 with the owner's approval.** `feat/next-level` was fast-forwarded into `main` at `4338fd0` and pushed, and Cloudflare Pages published it to beyond.rynell.org and beyond-the-score-test-case.pages.dev.

## Verdict

**Live.** The site builds, lints and passes the demo, accessibility and render checks below. Before deploying, I flagged two open items as blockers: the footer and context wording around Tillsammans, and the soundtrack provenance (the file's embedded tags name another artist). The owner chose to deploy with both as they are. The soundtrack's origin and licence are still unconfirmed and now public, so confirming them is the most important follow-up.

---

## 1. Baseline (Phase 0)

The environment was Node v26.7.0 and npm 11.19.0 on an Apple M3 with 8 cores and 16 GB, running macOS (Darwin 27.2.0).

| Check | Result |
|---|---|
| `npm ci` | OK (11.8 s). 29 audit advisories and install-script warnings, all pre-existing. |
| `npm run lint` (eslint + tsc) | Pass |
| `npm run build` | Pass. One warning: the JS chunk is 759 KB. |
| `zod` | Only present as a transitive dependency (4.6.7), even though the source imports it. |

Baseline renders used the default props and default CRF:

| Composition | Render time | Notes |
|---|---|---|
| HeroFilm-9x16 | 42.0 s | 22.8 MB |
| GoalTicker-9x16 | 4.1 s | |
| PlayerOfTheMatch-9x16 | 3.2 s | |
| MatchdayPoster-4x5 | 3.4 s | |
| ScoreGraphic-1x1 | 3.2 s | |
| CasePresentation-16x9 | 4.1 s | |

All six renders had the expected dimensions, 30 fps and the expected frame counts.

### Baseline findings

**Page weight and load**
- Each load transferred about 7 MB, because the hero player preloads a clip and the soundtrack.
- The favicon returned a 404.

**Hidden overflow**
- `overflow-x: clip` hid real overflow. The swatch panel overflowed at 360 and 390 px, and the Swedish format cards overflowed at 430 px.

**Text size and mobile layout**
- About 150 text nodes were smaller than 12 px.
- The nav was hidden at 900 px and below.
- On mobile the film sat below the fold.
- `.type-display` rendered in Inter instead of Barlow Condensed.

**Copy problems**
- The footer said "BUILT FOR TILLSAMMANS".
- A developer note was visible to the public: "Drop a 15–20s screen capture".
- The illustrative studio mockup had no label saying it was a mockup.
- One label read "01 — LIVE", although the case has no live data.
- An "in minutes" claim was not measured.
- The 130 BPM claim was also unmeasured. The soundtrack's estimated tempo is about 171–173 (or 86) BPM.

**Data and parity bugs**
- The ticker had "LIVE · 88'" hard-coded.
- The score roll always animated the home side, whichever side scored.
- The web preview of Player Story ran 240 frames, but the export runs 90.

**Media inventory**
- **Clips:** 7 clips, 720×1280, 24 fps, H.264 with AAC stereo, 8.04 s each. They carry real Veo audio, peaking between −2.7 and −13.4 dBFS.
- **Stills:** the keyframes are 756×1344. The portraits are 576×1024 and 756×1344.
- **Soundtrack:** 39.48 s, silent after 36.8 s. Its embedded tags read artist "DonTomato", title "Game Time".
- **Hero film timing:** frames 1126–1200 (about 37.5–40 s) are black and silent.
- **Hero film audio:** the hero mixes clip audio under the music, and its render peaks at 0.0 dBFS with 1 clipped sample.

Baseline screenshots: `docs/nextlevel/screenshots/baseline/` (70 JPGs: {en,sv} × {360,390,430,1440,1920} × full/top/concept/assets/studio/system/footer). Baseline renders and logs: `out/nextlevel/baseline/` (gitignored).

---

## 2. Changes, by priority

### Phase 1 (P0): recruiter polish
- **Authorship:** the hero now says "CASE BY THOMAS RYNELL" and lists the disciplines (creative direction, visual design, motion, AI, development).
- **Calls to action:** two buttons, "WATCH CAMPAIGN FILM" (scrolls to the film and starts it) and "TRY LIVE STUDIO".
- **Integrity note:** the hero now has one. The eyebrow reads "INDEPENDENT SPECULATIVE CAMPAIGN" / "FRISTÅENDE SPEKULATIV KAMPANJ".
- **Fictional labels:** "SIMULATED DATA · NOT A LIVE FEED" in the studio, "ILLUSTRATIVE UI · NOT A SCREEN CAPTURE" on the mockup, and "MATCH RESULT" in place of "LIVE MATCH RESULT".
- **Copy removed:** the "in minutes" and 130 BPM claims, and the public developer instruction.
- **Footer contact:** name, role, a portfolio link (rynell.org) and GitHub. The credit line now reads "INDEPENDENT SPECULATIVE CASE · NOT COMMISSIONED · FICTIONAL TEAMS, PLAYERS AND DATA". *This replaces "BUILT FOR TILLSAMMANS". See Owner decisions.*
- **Output gallery (section 02):** seven rendered MP4s with posters. Each card gives the ratio, size, length, whether it has audio, the channel it is designed for, and a download link with the file size. It also shows sample post copy in EN and SV, marked as not published. Videos use `preload="none"`.
- **Small text:** functional text is now at least 11–12 px (controls 12, captions 11, inputs 14, and 16 on mobile to stop iOS zoom). Small text dropped from about 150 nodes to 105–111, mostly 11 px captions and the illustrative mockup.
- **Mobile:**
  - The nav is a scrollable second row.
  - The film comes right after the headline.
  - The overflow is fixed.
  - Touch targets are 44 px on narrow and coarse-pointer screens.
  - The studio window bar wraps.
- **Other fixes:** `.type-display` uses Barlow Condensed, the favicon is added, the meta description is rewritten, and dead CSS is removed.

### Phase 2 (P1): one-click reactive demo (section 05)
- `src/site/QuickDemo.tsx` drives three live Remotion Players from the same data: GoalTicker 9:16, GoalUpdate 4:5 and GoalUpdate 1:1.
- **Simulate:** it seeks to frame 24 (just before the impact at frame 30) and plays all three. Each holds on its final frame.
- **Reset:** returns to 88' and 1–1.
- **Accent buttons:** lime, violet and orange, shared with the studio.
- **Status:** an `aria-live` region reports each step.
- **Reduced motion:** with reduced motion on, the outputs jump straight to the settled frame.
- **Performance:** players mount only near the viewport and pause when offscreen.
- **Edit link:** "Edit" opens the studio on the Goal Ticker tab.
- **Invalid data:** the demo and the studio keep showing the last valid data and display the error.
- **Bug fixed:** the first click appeared to do nothing, because the Player rewound to frame 0 when it ended. Fixed with `moveToBeginningWhenEnded={false}`.

### Phase 3 (P1): creative decisions, content, downloads, timings
- **Creative decisions:** the pipeline section has a decisions panel per scene (intent, beat, camera, edit, sound) in EN and SV, and the pipeline steps are tagged as AI or human. Edit lengths come from `HeroFilm40s.tsx`. Sound lines only say what can be measured. **This is drafted copy, for the owner to check.**
- **Output content:** sample SV/EN post copy for each output, and download links.
- **Render timings:** measured and published in `src/data/renderManifest.json` and on the cards (see section 4).
- **Not done: platform safe-zone guides.** Platform-current guidance would need to be sourced and verified, and I did not want to publish unverified numbers.
- **Not done: a rejected/approved pair.** No rejected generation exists in the repo. Per the brief, I did not fabricate one.

### "How it works" clip (added after review)
- **Clip:** a real screen recording of Remotion Studio running this repo, captured from headless Chromium with the Chrome screencast; a drawn cursor marks the clicks. The raw recording is `public/assets/video/source/studio-walkthrough-raw.mp4` (1440×900, 38.3 s, no audio, 1.1 MB). What the site plays is rendered from it (see "Graphics and voiceover" below).
- **What it shows:** the goal ticker plays, then GoalUpdate 4:5, ScoreGraphic 1:1, MatchdayPoster 4:5 and CasePresentation 16:9 with the same match data. Then the home team is changed to "MALMÖ HÄSSLEHOLM BK" and the accent to violet, the preview updates and plays, and the Render dialog opens. It runs at real speed, not sped up. Nothing was rendered, and the props Studio saved to `Root.tsx` during the recording were reverted (`check:props` passes).
- **Hero link:** under the two hero buttons, "SEE HOW IT’S BUILT · STUDIO WALKTHROUGH · 44 S" / "SE HUR DET ÄR BYGGT · STUDIOGENOMGÅNG · 44 S". It scrolls to the clip and starts it (an explicit click, so it plays even with reduced motion; the scroll is instant then). It's tested with mouse and keyboard at 1440 and 390 px in EN and SV, with no overflow and no console errors. On a phone it's above the fold. On a 1440×900 desktop it's just below the fold, because it gets its own row under the buttons.
- **Placement:** the system section already had a slot for this file that replaces the illustrative mockup, under the existing "REMOTION STUDIO" window frame. The tag now reads "SCREEN RECORDING · REMOTION STUDIO" / "SKÄRMINSPELNING · REMOTION STUDIO", and a caption in EN and SV says what it is.
- **Loading:** `src/site/StudioWalkthrough.tsx` uses `preload="none"`, so only the poster loads with the page. The video plays muted while on screen, pauses offscreen, and doesn't autoplay under reduced motion. Its `aria-label` describes the content.
- **Why not the on-page demo recording:** that frame says Remotion Studio, so a recording of the website inside it would mislabel it, and visitors can already try the demo itself a few sections above. The old `docs/nextlevel/demo-recording/*.mp4` files are stitched stills at 10 fps and stay local QA evidence.

### Graphics and voiceover (added after review)
- **Composition `StudioWalkthrough-16x10`** (`src/compositions/StudioWalkthroughFilm.tsx`) puts the campaign's own type and colours on top of the raw recording:
  - **Chapter bands** over the timeline: "01 One match. One data object.", "02 Same data. Every format.", "03 Edit the data, not the design.", "04 Render to MP4."
  - **A format rail** in chapter 02 that steps with each tab change.
  - **Outlines and tags** on the props panel, the goal, the composition list, the home-team and accent fields, the replay and the Render button.
  - **A 2 s hold** on the Render dialog, then an end card: "One idea. One schema. Every format."
- **Timing:** taken from the recording itself, by detecting when the tabs, preview and props panel change: goal at 2.3 s, formats at 7.25 / 12.65 / 17.09 / 21.49 s, edits from 26.3 s, accent scroll at 30.0 s, replay at 32.2 s, Render dialog at 37.3 s. All coordinates are in the recording's pixel space, and I checked each beat with rendered stills in both languages.
- **Claims:** every claim on screen is backed by the code or a measurement: one data object (`check:props`), the goal at frame 30 (`IMPACT_FRAME`), fit-to-width names (`fitText.ts`), the Zod schema, and "3–5 s measured, Apple M3" for renders.
- **Languages:** the `lang` prop gives an English and a Swedish render. `npm run render:walkthrough` writes `studio-walkthrough-{en,sv}.mp4` and posters: 43.8 s, 1440×900, about 1.45 MB each, about 30 s per render on the M3. The site plays the version that matches the visitor's language and swaps it when they switch.
- **Voiceover manuscript:** `docs/walkthrough/VOICEOVER.md`, in EN and SV, with a cue sheet whose timecodes match the cuts, a clean booth read, pronunciation notes, the claim sources and recording and mix specs (48 kHz/24-bit WAV, −16 LUFS, −1 dBTP). It is 91 words, about 30 s of speech in 44 s of picture.
- **Voiceover not recorded:** the composition takes an optional `voiceover` file, and `render:walkthrough -- --voiceover-en=… --voiceover-sv=…` adds the audio track. Without it the MP4s have no audio track.
- **Deployed but unused by the page:** the raw recording and its last frame sit in `public/`, so Vite also copies them into `dist/` (about 1.3 MB, never loaded by the page). Remotion's `staticFile()` needs them there.

### Voiceover (added after review)
- **Voice:** the author's own ElevenLabs voice (`qshQTXEBagqXzoUs77cx`), generated with ElevenLabs text-to-speech (`eleven_v4`), one clip per line. The site caption says it's an AI voice clone.
- **Setup:** `npx -y @elevenlabs/cli@latest onboard init` signed in, wrote a new key to `.env` (gitignored, never printed) and stored the login in the macOS Keychain. The SDK `@elevenlabs/elevenlabs-js` is a dev dependency. The ElevenLabs Claude Code plugin was also installed (user scope); its MCP sign-in was not completed and isn't needed for this.
- **Scripts:** `npm run voiceover` (`scripts/generate-voiceover.mjs`) generates the clips into `public/assets/audio/walkthrough-vo/<lang>/`. Clips are named after their text, so only new or edited lines are sent. The script measures each clip's spoken length and lays the lines out on the cues in `src/data/walkthroughVoiceover.json`. `npm run render:walkthrough -- --voiceover` mixes them in at +2 dB, AAC 128 kbps.
- **Fit:** the voice reads slower than the draft assumed, so the script was tightened and the end card made 1.5 s longer (the video is now 45.3 s). Speech ends at 44.4 s (EN) and 44.9 s (SV). In the renders, speech averages about −20 dBFS, peaks at −2 dBFS, with no clipping. Checked by decoding the mixed audio: every spoken segment falls inside its planned window, with no overlaps.
- **Credits:** a mistake on my part. I deleted the first set of clips before the second run, so it regenerated 11 lines whose text hadn't changed (about 450 characters), and then the account ran out (4 credits left; resets 2026-12-31). The five missing Swedish lines were restored at no cost from the ElevenLabs history (the first run's takes, matched by exact character count and order), so Swedish lines 7–11 keep the first run's wording.
- **Site:** the clip still autoplays muted on scroll. The hero link now starts it from the beginning with sound. Captions in both languages credit the voice. The files are now 2.2 MB each.

### Phase 4 (P2): hardening
- **Root:** each composition's `defaultProps` is a plain inline object literal again, which is what Remotion Studio needs to save edited props back to the file. My first dedupe used `defaultProps={defaultMatchData}`, and that turned the save off: Studio showed "Can't save default props". You chose to restore saving. To keep one source of truth, `npm run check:props` (`scripts/check-root-props.mjs`, now part of `npm run lint`) fails if any composition drifts from `defaultMatchData`. The only allowed differences are listed in its `OVERRIDES`: `MatchdayPoster`'s portrait and violet accent, and the `event` of the two `ScorePost` formats. It also validates every composition against the schema.
- **New composition:** `GoalUpdate-4x5` (ScorePost in goal mode). `ScorePost` gained a schema-validated `event: 'fulltime' | 'goal'` prop.
- **zod:** now a direct dependency, pinned at `4.6.7` (the version already installed, so there is no version change).
- **Schema limits** (`LIMITS`):
  - Text fields are trimmed and must not be empty, with a maximum length per field.
  - Scores are whole numbers from 0 to 99.
  - Minutes follow a pattern (1'–130', with added time +1 to +19).
  - There are 1–3 stats.
  - `playerImage` is limited to `assets/portraits/`.
  - `minuteBefore` is a new optional field.
- **Goal-event checks:** `validateGoalEvent()` (no change / more than one goal / score decreased) is kept separate from the schema, so full-time data still validates.
- **Edge cases:** `scoringSide()` makes the roll, pop and flash land on the side that scored. `fitFontSize()` shrinks long names. `inkOn()` picks dark or light text on accent fills.
- **Design tokens:** `src/design/tokens.ts`. The site warns when an accent has less than 3:1 contrast on Carbon.
- **Parity:** the Player Story preview now runs 90 frames, matching the export.
- **Fixtures:** `fixtures/long-swedish-names.json` and `fixtures/away-goal-high-score-low-contrast.json`.
- **Render script:** `scripts/render-showcase.mjs` (`npm run render:showcase`) renders the outputs and posters, probes them, and writes the manifest. Options: `--out`, `--props`, `--only`.
- **Docs:** `README.md` updated. `portfolio.md` gets a note that it is the original specification and is partly outdated.

---

## 3. Files changed

**Modified:**
- `index.html`
- `package.json`, `package-lock.json`
- `tsconfig.json` (`resolveJsonModule`)
- `README.md`, `portfolio.md`
- `src/App.tsx`, `src/App.css`
- `src/Root.tsx`
- `src/components/ScoreTicker.tsx`
- `src/compositions/CasePresentation.tsx`, `MatchdayCard.tsx`, `PlayerStory.tsx`, `ScorePost.tsx`
- `src/data/matchData.ts`
- `src/i18n/translations.ts`

**New:**
- `src/design/tokens.ts`
- `src/utils/fitText.ts`
- `src/site/QuickDemo.tsx`, `src/site/OutputGallery.tsx`, `src/site/StudioWalkthrough.tsx`
- `src/compositions/StudioWalkthroughFilm.tsx`
- `docs/walkthrough/VOICEOVER.md`
- `src/data/renderManifest.json`
- `scripts/render-showcase.mjs`, `scripts/check-root-props.mjs`, `scripts/render-walkthrough.mjs`
- `fixtures/*.json`
- `public/favicon.svg`
- `public/assets/video/studio-walkthrough-{en,sv}.mp4` and `.jpg` (about 3.1 MB together), plus `public/assets/video/source/` (raw recording and last frame, 1.3 MB), all published on purpose
- `public/assets/renders/*` (7 MP4s and 7 JPEG posters, 14 MB, published on purpose because the gallery serves them)
- `NEXTLEVEL_REPORT.md`

**Unchanged:** `HeroFilm40s.tsx`, `KineticText.tsx`, and the unused scaffold `src/Composition.tsx`.

**Not committed:**
- `nextlevel.md`: the brief. The owner decides whether to commit it.
- `docs/nextlevel/screenshots/` and `docs/nextlevel/demo-recording/` (23 MB): gitignored as heavy generated evidence. They are still on disk.

---

## 4. Tests and measured results

### Build and lint (after the changes)
- **Install:** clean `rm -rf node_modules && npm ci` OK (7.0 s).
- **zod:** `npm ls zod` shows the direct 4.6.7 dependency, deduped.
- **Lint:** `npm run lint` passes. It now includes `check:props`, which passes on all 7 compositions. I also tested that it fails as it should on a drifted value, a wrong override, and a non-literal value.
- **Build:** `npm run build` passes. The JS chunk is now 788 KB, up 29 KB, mostly from the demo and gallery. The chunk-size warning remains.
- **Dev server:** `npm run dev` boots (HTTP 200). The page renders the demo and gallery with 0 console errors.
- **Studio:** `npm run studio` boots (HTTP 200) and lists all 7 compositions, `GoalUpdate-4x5` included, with 0 console errors. With the inline props restored, the "Can't save default props" warning is gone (checked on GoalTicker, MatchdayPoster and GoalUpdate). Editing `homeTeam` and leaving the field wrote the new value into `Root.tsx`, and `check:props` then flagged it. I reverted the file afterwards.
- **Walkthrough clip on the site** (`vite preview`, 1440 and 390 px):
  - Before scrolling, only the poster is requested; the MP4 loads when it comes into view.
  - It plays muted at 1440×900 and pauses offscreen.
  - Under reduced motion it stays paused.
  - The EN and SV tag and caption are correct.
  - No overflow at 390 px, 0 console errors, 0 failed requests.
- **Bundle:** JS is 789 KB after the walkthrough component.

### Schema test
A scratch `schema-test.ts` was run with `npx tsx`; it is not committed. Result: **26/26 pass**. It checked:
- Both fixtures are valid.
- Empty, over-long and whitespace-only fields are rejected, and so are fractional and negative scores, 100+ scores, bad minutes, bad image paths and 0 or 4 stats.
- The minute pattern handles added time.
- The goal-event checks behave as specified.

### Demo QA
Desktop 1440 and mobile 390, against `vite preview`. **Pass.**
- **Before the goal:** 1–1 at 88'.
- **Simulate:** all three outputs show 2–1, "GOAL 89'" and "LINDQVIST #10", and hold on that frame. Replay works, and Reset returns to 88' 1–1.
- **Accent:** violet reaches the CSS variable, the ticker and the studio pill.
- **Edit link:** opens the studio on the Goal Ticker tab.
- **Empty home team:**
  - The schema error, the field error and `aria-invalid` all appear.
  - The preview keeps the last valid data.
  - The demo shows a warning.
- **Valid edits:** reach both the studio preview and the demo.
- **Console and network:** 0 errors, 0 failed requests.
- **Reduced motion:** with reduced motion emulated, one click shows the final 2–1 frame at once in all three outputs, and the status says so.
- **Recordings:** `docs/nextlevel/demo-recording/desktop.mp4`, `mobile-390.mp4`, and the source frames in `desktop/` and `mobile-390/` (000-pre … 015-editor-invalid).

### Accessibility checks
- **Keyboard:** every tab stop has an accessible name (0 unnamed) and a visible 2 px lime focus outline. The only exception is the `body` start position. A skip link is present.
- **Contrast:** 339 text samples checked, 0 below their WCAG AA threshold.
- **Language:** `html lang` follows EN/SV, and the post-copy blocks carry their own `lang`.
- **Edit to preview:** 45, 23, 7, 8 and 6 ms over five samples (local, M3).

### After screenshots
`docs/nextlevel/screenshots/after/` (100 JPGs: {en,sv} × {360,390,430,1440,1920} × full/top/concept/outputs/art/assets/demo/studio/system/footer).

The checks below are from local `vite preview` runs:
- 0 console errors and 0 failed requests.
- `overflowX` is 0. The only elements still flagged as overflowing are nav links inside the scrollable mobile nav row, which is intended.
- First contentful paint was 56–108 ms. Transfer is still about 7 MB (see Remaining risks).

### Renders
Run with `npm run render:showcase` at CRF 23 on the M3. Each row is in `src/data/renderManifest.json`:

| Output | Size | Size on disk | Audio | Render time |
|---|---|---|---|---|
| HeroFilm-9x16 (40 s) | 1080×1920 | 13.00 MB | AAC | 32.6 s |
| GoalTicker-9x16 (5 s) | 1080×1920 | 0.48 MB | none | 3.8 s |
| GoalUpdate-4x5 (5 s) | 1080×1350 | 0.08 MB | none | 3.2 s |
| PlayerOfTheMatch-9x16 (3 s) | 1080×1920 | 0.22 MB | none | 3.3 s |
| MatchdayPoster-4x5 (5 s) | 1080×1350 | 0.14 MB | none | 3.5 s |
| ScoreGraphic-1x1 (5 s) | 1080×1080 | 0.07 MB | none | 3.1 s |
| CasePresentation-16x9 (6 s) | 1920×1080 | 0.32 MB | none | 4.5 s |

With the long-Swedish-names fixture, the six short outputs rendered in 3.1–6.3 s each, about 33 s for all six including posters. Command: `npm run render:showcase -- --props=fixtures/long-swedish-names.json --out=out/nextlevel/fixture --only=…`. I checked the posters visually: "ÖSTERSUNDS SKÄRGÅRDS IF", "MALMÖ HÄSSLEHOLM BK", "ÅSTRÖM-BJÖRKLUND #77" and "45+2'" all fit with no clipping. The away-goal fixture also renders correctly. The low-contrast accent `#1E2A4A` is hard to read, which is why the UI now warns about low contrast.

**To reproduce:** `npm ci && npm run lint && npm run build && npm run render:showcase`.

---

## 5. Rights and provenance

- **Soundtrack (`public/assets/audio/soundtrack-40s.mp3`):** its embedded tags say artist "DonTomato", title "Game Time", date 2026-12-15. This does not match the earlier "Flow Music" description. **Its origin and licence need to be confirmed before publishing.**
- **AI imagery and video:** produced with Nano Banana Pro and Google Flow (Veo), as the case describes. The athletes are generated, not real, and no club marks are used. Check each tool's terms for portfolio use.
- **Remotion:** commercial use may need a company licence, depending on who uses it. For a personal portfolio this is likely free, but the owner should confirm.
- **Fonts:** Barlow Condensed, JetBrains Mono and Inter are loaded from Google Fonts (OFL).
- **Licence:** the repo declares no licence. I did not choose one. That is the owner's decision.
- **Betting:** no betting content was added. Any future betting-related work would need legal review.

## 6. Owner decisions

1. **Footer wording.** I replaced "BUILT FOR TILLSAMMANS" with "INDEPENDENT SPECULATIVE CASE · NOT COMMISSIONED", so that it doesn't imply a client relationship. Keep it, or choose other wording. `portfolio.md` still names Tillsammans in its original context.
2. **Soundtrack provenance** (see section 5).
3. **Clip audio in the hero mix.** Veo audio sits 2–6.5 dB under the music, and the render peaks at 0.0 dBFS (1 clipped sample). Keep it, duck it, or remove it. Not changed.
4. **Black tail.** The last 2.5 s of the hero film (frames 1126–1200) are black and silent. Trim the composition to about 37.5 s or fill the gap. Not changed.
5. **Violet contrast.** `#7B2CBF` is 2.77:1 on Carbon. It is fine for fills and large type, but not for small text. It is a brand colour, so I left it unchanged.
6. **Creative-decision copy.** The scene intent, beat, camera and sound lines are drafts in your voice. Please check them for accuracy.
7. **Author line.** The author line reads "THOMAS RYNELL" with the disciplines above. Confirm the role wording.
8. **Unused dependency: resolved.** `"tailwind": "^4.0.0"` was not Tailwind CSS but an unrelated package ("a base module for streaming and evented CQS applications"), and nothing imported it. Removed with your approval. That took 230 entries out of the lock file, changed no other package versions, and lint and build still pass.

## 7. Remaining risks and issues

- **Page weight:** still about 7 MB on first load, because the hero Player loads its clip and the soundtrack. Possible fixes are a poster frame with mount-on-click, or a lighter soundtrack. Not done, because it changes how the hero feels.
- **Bundle size:** the JS chunk is 788 KB. Code-splitting the studio and demo would help.
- **Cloudflare:** the live site serves a Cloudflare challenge script. Not changed.
- **Audit advisories:** `npm audit` reported 29, all pre-existing. After removing the unused `tailwind` package it reports 5 moderate.
- **Prettier:** `prettier --check` still reports `App.tsx` and `App.css`. Those files were not fully reformatted, to keep the diff readable. The new files are formatted.
- **Tests:** there is no automated test suite in the repo. The schema, demo and accessibility checks were run with scratch scripts, which are not committed.

## 8. Verified / not verified

**Verified:**
- Install, lint and build.
- Dev server and Studio boot. Studio saves edited props to `Root.tsx` again.
- All 7 renders at the right dimensions, with timings.
- Fixture renders.
- Schema test 26/26.
- Demo flow on desktop and mobile, with reduced motion.
- Accessibility checks: keyboard focus and names, and contrast.
- EN/SV screenshots at 5 widths.
- No console errors or 404s.
- Walkthrough clip: lazy loading, play and pause on visibility, reduced motion, EN/SV labels.

- **Production deploy (`4338fd0`):** after the build finished, both domains served the new page.
  - The English and Swedish walkthrough videos, the hero film and the soundtrack all came back as the right file type and size.
  - A browser load of beyond.rynell.org showed the gallery (7 outputs), the demo, the walkthrough link and the new footer, with 0 console errors.
  - One request showed as aborted: the hero's first clip, still loading when the check closed the page. It isn't a missing file.

**Not verified:**
- Platform safe zones.
- Real devices: only headless Chromium was used, no Safari or iOS.
- Screen reader behaviour.
- Rights to the soundtrack and AI tools.
- Lighthouse scores.
