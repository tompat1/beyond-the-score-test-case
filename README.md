# BEYOND THE SCORE

> **An AI-powered, social-first sports campaign.**  
> *Every moment. Every emotion. Every game.*

**BEYOND THE SCORE** is an independent, speculative campaign by Thomas Rynell (creative direction, visual design, motion, AI and development). It pairs 35mm-styled AI sports cinematography with a typed, Zod-validated **Remotion** template system that turns one match-data object into social video in four aspect ratios.

It is not commissioned work. Clubs, players, results and stats are fictional, and there is no live data feed: the data comes from the in-page editor, Remotion Studio props or a JSON file passed at render time.

---

## Architecture

The campaign connects three production layers into one reproducible workflow:

1. **Visual Keyframes & Editorial Portraits — Nano Banana Pro**  
   Generates consistent `9:16` editorial keyframes (`public/assets/keyframes/key-1a.png`–`key-3c.png`) anchored to a shared 35mm Kodak Vision3 500T style lock, plus isolated studio athlete portraits (`public/assets/portraits/player-1.png`, `player-2.png`) on pure Carbon Black (`#0B0B0D`).
2. **Image-to-Video Motion — Google Flow (Veo)**  
   Animates each keyframe into slow-motion sports footage (`public/assets/video/clip-1a.mp4`–`clip-3c.mp4`, 720×1280, 24 fps, about 8 s each, with Veo audio). The clips are committed and the hero film uses them. If a clip is missing, `HeroFilm40s` falls back to its keyframe with slow Ken Burns motion.
3. **Programmatic Motion Engine — Remotion + Zod**  
   Composites footage, reactive score transitions, kinetic typography, and telemetry overlays from a single typed `MatchData` schema (`src/data/matchData.ts`).

---

## Design System

| Token | Value | Usage |
| --- | --- | --- |
| **Carbon Black** | `#0B0B0D` | Primary canvas & studio backdrop |
| **Chalk White** | `#F4F4F0` | Primary typography & hairline grids |
| **Acid Lime** | `#CCFF00` | Primary campaign accent & match highlights |
| **Electric Violet** | `#7B2CBF` | Secondary campaign accent & fixture mode (2.8:1 on Carbon: use for large type and fills, not small text) |
| **Signal Orange** | `#FF4D00` | Example accent in the studio and demo only |
| **Display Type** | `Barlow Condensed` (`700` / `800` / `900`) | Headlines, score digits, player names |
| **Data Type** | `JetBrains Mono` (`500` / `700`) | Match clock, telemetry stats, metadata |

---

## Compositions

| Composition ID | Format | Resolution | Duration | Description |
| --- | --- | --- | --- | --- |
| `HeroFilm-9x16` | `9:16` | `1080×1920` | `40s` (`1200f`) | Full campaign cut combining AI video/keyframes, `ScoreTicker`, `PlayerStory`, `MatchdayCard`, and brand reveal |
| `GoalTicker-9x16` | `9:16` | `1080×1920` | `5s` (`150f`) | Goal transition from `scoreBefore` to `scoreAfter` (impact at frame 30): flash, shake and a score roll on the side that scored |
| `GoalUpdate-4x5` | `4:5` | `1080×1350` | `5s` (`150f`) | `ScorePost` in goal mode: "LIVE · minuteBefore" with the old score, then "GOAL · minute" with the new score |
| `PlayerOfTheMatch-9x16` | `9:16` | `1080×1920` | `3s` (`90f`) | Editorial portrait (`player-1.png`) with animated match telemetry |
| `MatchdayPoster-4x5` | `4:5` | `1080×1350` | `5s` (`150f`) | Social feed fixture card featuring profile portrait (`player-2.png`) and venue details |
| `ScoreGraphic-1x1` | `1:1` | `1080×1080` | `5s` (`150f`) | `ScorePost` in full-time mode: result graphic with decisive goal metadata |
| `CasePresentation-16x9` | `16:9` | `1920×1080` | `6s` (`180f`) | Widescreen campaign case presentation |
| `StudioWalkthrough-16x10` | `16:10` | `1440×900` | `45.3s` (`1360f`) | The site's "how it works" video: a real Studio screen recording with chapter titles and callouts on top. Props: `lang` (`en`/`sv`), optional `voiceover` (plays the generated lines from `src/data/walkthroughVoiceover.json`). Not driven by MatchData |

---

## `MatchData` Schema

All compositions share the same Zod schema defined in [`src/data/matchData.ts`](src/data/matchData.ts), and every composition in `Root.tsx` starts from the same data as `defaultMatchData`. Passing a JSON file at render time updates every format:

```json
{
  "campaignTag": "BEYOND THE SCORE",
  "homeTeam": "STHLM ATHLETIC",
  "awayTeam": "NORDIC UNITED",
  "scoreBefore": [1, 1],
  "scoreAfter": [2, 1],
  "minuteBefore": "88'",
  "minute": "89'",
  "scorer": "LINDQVIST #10",
  "matchDate": "SAT 19 DEC",
  "kickoff": "20:45 CET",
  "venue": "ARENA NORD · STOCKHOLM",
  "playerImage": "assets/portraits/player-1.png",
  "accentColor": "#CCFF00",
  "stats": [
    { "label": "TOP SPEED", "value": "34.8 KM/H" },
    { "label": "DISTANCE", "value": "12.4 KM" },
    { "label": "HEART RATE PEAK", "value": "194 BPM" }
  ]
}
```

Limits the schema enforces (`LIMITS` in `matchData.ts`): text fields are trimmed and must not be empty; team and scorer names up to 24 characters, venue 40, campaign tag 32; scores are whole numbers 0–99; minutes look like `89'` or `90+4'` (1–130, added time 1–19); `minuteBefore` is optional; one to three stats; `playerImage` must be a file in `assets/portraits/`; `accentColor` is a 6-digit hex.

`validateGoalEvent()` checks the goal itself (exactly one goal added, no score going down) separately, so full-time and fixture data stay valid. The site warns about an accent under 3:1 contrast on Carbon. Long names shrink to fit (`src/utils/fitText.ts`).

Test fixtures: `fixtures/long-swedish-names.json` (longest allowed names, added time) and `fixtures/away-goal-high-score-low-contrast.json` (away goal, two-digit scores, low-contrast accent).

---

## Quick Start

### 1. Install dependencies

```bash
npm ci
```

### 2. Launch the public case site

```bash
npm run dev
```

Open the local Vite URL to explore the case page and edit match data in the live content studio.

### 3. Launch Remotion Studio

```bash
npm run studio
```

The seven campaign compositions use the same match data and the media in `public/assets/`. An eighth, `StudioWalkthrough-16x10`, builds the how-it-works video.

### 4. Typecheck, lint and build

```bash
npm run lint
npm run build
```

`npm run lint` runs ESLint, `tsc` and `npm run check:props`.

The static site is emitted to `dist/`, including the media files from `public/assets/`.

#### Why `Root.tsx` repeats the match data

Each composition's `defaultProps` in `Root.tsx` is written out as a plain object literal. Remotion Studio can only save props you edit in its panel back to the file when they are literals; a shared variable or a spread turns that off. To keep one source of truth anyway, `npm run check:props` (`scripts/check-root-props.mjs`) fails if any composition drifts from `defaultMatchData`. The only allowed differences are listed in its `OVERRIDES`: MatchdayPoster's portrait and violet accent, and the `event` of the two `ScorePost` formats. If you save edits from Studio, either revert them or update `defaultMatchData` to match.

### Cloudflare Pages

The Git-connected **Pages** project is `beyond-the-score-test-case`, with build command `npm run build` and output directory `dist`. Cloudflare publishes that directory automatically on pushes to `main`. Its Pages configuration is in `wrangler.toml`; `npx wrangler deploy` targets Workers and should not be used for this site.

This machine is authenticated with Wrangler. To check the login and list Pages projects, run `npm run cloudflare:whoami` and `npm run cloudflare:projects`. To upload a local build manually, run `npm run deploy:pages`.

The project is published at `https://beyond-the-score-test-case.pages.dev`. The custom domain `beyond.rynell.org` is attached; Cloudflare DNS and certificate validation must finish before the domain serves traffic.

---

## Batch Rendering

The showcase renders on the site (`public/assets/renders/`) and their manifest (`src/data/renderManifest.json`: size, audio, render time, machine) come from one script:

```bash
npm run render:showcase                       # all seven outputs, CRF 23, plus JPEG posters
npm run render:showcase -- --only=GoalUpdate-4x5
npm run render:showcase -- --props=fixtures/long-swedish-names.json --out=out/fixture
```

With `--out` the files and a manifest go to that folder and the site manifest is left alone.

The how-it-works video is rendered in both languages, with posters, by:

```bash
npm run voiceover                          # ElevenLabs TTS, one clip per line → public/assets/audio/walkthrough-vo/
npm run render:walkthrough -- --voiceover  # → public/assets/video/studio-walkthrough-{en,sv}.mp4/.jpg (about 35 s each on an M3)
```

The voiceover is the author's own voice, generated with ElevenLabs (an AI voice clone). `npm run voiceover` needs `ELEVENLABS_API_KEY` in `.env`; `npx -y @elevenlabs/cli@latest onboard init` creates it. Only new or edited lines are sent. The script and timings are in [`docs/walkthrough/VOICEOVER.md`](docs/walkthrough/VOICEOVER.md). On an Apple M3 (16 GB) the hero film takes about 33 s and each short output 3–5 s.

Render any single composition to `out/` with the default props or a custom match JSON file:

```bash
# Render the 40s Hero Film (9:16)
npx remotion render HeroFilm-9x16 out/hero-film.mp4

# Render with custom match data
npx remotion render GoalTicker-9x16 out/goal-ticker.mp4 --props=./match-override.json
```

Batch-render the entire campaign suite in one pass:

```bash
for id in HeroFilm-9x16 GoalTicker-9x16 PlayerOfTheMatch-9x16 MatchdayPoster-4x5 ScoreGraphic-1x1 GoalUpdate-4x5 CasePresentation-16x9; do
  npx remotion render "$id" "out/${id}.mp4"
done
```

---

## Project Structure

```text
beyond-the-score-test-case/
├── index.html             # Vite entry page
├── fixtures/              # Edge-case match data for renders
├── scripts/
│   ├── render-showcase.mjs # Renders site outputs + manifest
│   ├── generate-voiceover.mjs # ElevenLabs voiceover clips + timing
│   ├── render-walkthrough.mjs # Renders the EN/SV how-it-works video
│   └── check-root-props.mjs # Root.tsx props vs defaultMatchData
├── vite.config.ts         # Static build configuration
├── public/
│   └── assets/
│       ├── audio/          # soundtrack-40s.mp3 (optional, auto-detected)
│       ├── keyframes/      # key-1a.png – key-3c.png (9:16 Nano Banana Pro stills)
│       ├── portraits/      # player-1.png, player-2.png (9:16 studio portraits)
│       ├── renders/        # Showcase MP4s + posters (npm run render:showcase)
│       └── video/          # clip-1a.mp4 – clip-3c.mp4 (Google Flow Veo clips),
│                           # studio-walkthrough-{en,sv}.mp4/.jpg (rendered how-it-works video)
│                           # source/ (raw Studio screen recording + last frame)
└── src/
    ├── App.tsx             # Public case page and live player
    ├── App.css             # Editorial site styles
    ├── main.tsx            # Vite React entry point
    ├── index.ts            # Remotion CLI entry point
    ├── components/
    │   ├── KineticText.tsx
    │   └── ScoreTicker.tsx
    ├── compositions/
    │   ├── HeroFilm40s.tsx
    │   ├── CasePresentation.tsx
    │   ├── MatchdayCard.tsx
    │   ├── PlayerStory.tsx
    │   ├── StudioWalkthroughFilm.tsx
    │   └── ScorePost.tsx
    ├── data/
    │   ├── matchData.ts        # Schema, defaults, limits, goal checks
    │   └── renderManifest.json # Written by render:showcase
    ├── design/
    │   └── tokens.ts           # Colours, fonts, contrast helpers
    ├── i18n/
    │   └── translations.ts     # EN / SV site copy
    ├── site/
    │   ├── OutputGallery.tsx   # Rendered outputs, downloads, sample copy
    │   ├── StudioWalkthrough.tsx # Lazy, muted Studio screen recording
    │   └── QuickDemo.tsx       # One-click goal demo across three formats
    ├── utils/
    │   ├── fitText.ts
    │   └── staticAsset.ts
    └── Root.tsx
```
