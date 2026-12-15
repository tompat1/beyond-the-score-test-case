# BEYOND THE SCORE

> **An AI-powered, social-first sports campaign.**  
> *Every moment. Every emotion. Every game.*

**BEYOND THE SCORE** is a hybrid creative production pipeline and programmatic motion engine built to turn live match data into broadcast-grade social video across every vertical and square format. Instead of a static showreel, it pairs raw 35mm-styled AI sports cinematography with a type-safe, Zod-validated **Remotion** design system.

---

## Architecture

The campaign connects three production layers into one reproducible workflow:

1. **Visual Keyframes & Editorial Portraits — Nano Banana Pro**  
   Generates consistent `9:16` editorial keyframes (`public/assets/keyframes/key-1a.png`–`key-3c.png`) anchored to a shared 35mm Kodak Vision3 500T style lock, plus isolated studio athlete portraits (`public/assets/portraits/player-1.png`, `player-2.png`) on pure Carbon Black (`#0B0B0D`).
2. **Image-to-Video Motion — Google Flow (Veo)**  
   Animates each keyframe into high-intensity slow-motion sports footage (`public/assets/video/clip-1a.mp4`–`clip-3c.mp4`). Until `.mp4` clips are placed on disk, `HeroFilm40s` automatically falls back to the generated `9:16` keyframes with subtle Ken Burns motion so every composition previews immediately without errors.
3. **Programmatic Motion Engine — Remotion + Zod**  
   Composites footage, reactive score transitions, kinetic typography, and telemetry overlays from a single typed `MatchData` schema (`src/data/matchData.ts`).

---

## Design System

| Token | Value | Usage |
| --- | --- | --- |
| **Carbon Black** | `#0B0B0D` | Primary canvas & studio backdrop |
| **Chalk White** | `#F4F4F0` | Primary typography & hairline grids |
| **Acid Lime** | `#CCFF00` | Primary campaign accent & match highlights |
| **Electric Violet** | `#7B2CBF` | Secondary campaign accent & fixture mode |
| **Display Type** | `Barlow Condensed` (`700` / `800` / `900`) | Headlines, score digits, player names |
| **Data Type** | `JetBrains Mono` (`500` / `700`) | Match clock, telemetry stats, metadata |

---

## Compositions

| Composition ID | Format | Resolution | Duration | Description |
| --- | --- | --- | --- | --- |
| `HeroFilm-9x16` | `9:16` | `1080×1920` | `40s` (`1200f`) | Full campaign cut combining AI video/keyframes, `ScoreTicker`, `PlayerStory`, `MatchdayCard`, and brand reveal |
| `GoalTicker-9x16` | `9:16` | `1080×1920` | `5s` (`150f`) | Reactive `1–1 → 2–1` goal transition with impact flash, camera shake, and rolling score counter |
| `PlayerOfTheMatch-9x16` | `9:16` | `1080×1920` | `3s` (`90f`) | Editorial portrait (`player-1.png`) with animated match telemetry |
| `MatchdayPoster-4x5` | `4:5` | `1080×1350` | `5s` (`150f`) | Social feed fixture card featuring profile portrait (`player-2.png`) and venue details |
| `ScoreGraphic-1x1` | `1:1` | `1080×1080` | `5s` (`150f`) | Full-time result graphic with decisive goal metadata |
| `CasePresentation-16x9` | `16:9` | `1920×1080` | `6s` (`180f`) | Widescreen campaign case presentation |

---

## `MatchData` Schema

All compositions share the same Zod schema defined in [`src/data/matchData.ts`](src/data/matchData.ts). Editing props in Remotion Studio or passing a JSON file at render time updates every format automatically:

```json
{
  "campaignTag": "BEYOND THE SCORE",
  "homeTeam": "STHLM ATHLETIC",
  "awayTeam": "NORDIC UNITED",
  "scoreBefore": [1, 1],
  "scoreAfter": [2, 1],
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

---

## Quick Start

### 1. Install dependencies

```bash
npm install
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

All six compositions use the same match data and the media in `public/assets/`.

### 4. Typecheck, lint and build

```bash
npm run lint
npm run build
```

The static site is emitted to `dist/`, including the media files from `public/assets/`.

### Cloudflare Pages

The Git-connected **Pages** project is `beyond-the-score-test-case`, with build command `npm run build` and output directory `dist`. Cloudflare publishes that directory automatically on pushes to `main`. Its Pages configuration is in `wrangler.toml`; `npx wrangler deploy` targets Workers and should not be used for this site.

This machine is authenticated with Wrangler. To check the login and list Pages projects, run `npm run cloudflare:whoami` and `npm run cloudflare:projects`. To upload a local build manually, run `npm run deploy:pages`.

The project is published at `https://beyond-the-score-test-case.pages.dev`. The custom domain `beyond.rynell.org` is attached; Cloudflare DNS and certificate validation must finish before the domain serves traffic.

---

## Batch Rendering

Render any single composition to `out/` with the default props or a custom match JSON file:

```bash
# Render the 40s Hero Film (9:16)
npx remotion render HeroFilm-9x16 out/hero-film.mp4

# Render with custom match data
npx remotion render GoalTicker-9x16 out/goal-ticker.mp4 --props=./match-override.json
```

Batch-render the entire campaign suite in one pass:

```bash
for id in HeroFilm-9x16 GoalTicker-9x16 PlayerOfTheMatch-9x16 MatchdayPoster-4x5 ScoreGraphic-1x1 CasePresentation-16x9; do
  npx remotion render "$id" "out/${id}.mp4"
done
```

---

## Project Structure

```text
beyond-the-score-test-case/
├── index.html             # Vite entry page
├── vite.config.ts         # Static build configuration
├── public/
│   └── assets/
│       ├── audio/          # soundtrack-40s.mp3 (optional, auto-detected)
│       ├── keyframes/      # key-1a.png – key-3c.png (9:16 Nano Banana Pro stills)
│       ├── portraits/      # player-1.png, player-2.png (9:16 studio portraits)
│       └── video/          # clip-1a.mp4 – clip-3c.mp4 (Google Flow Veo clips)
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
    │   └── ScorePost.tsx
    ├── data/
    │   └── matchData.ts
    ├── utils/
    │   └── staticAsset.ts
    └── Root.tsx
```
