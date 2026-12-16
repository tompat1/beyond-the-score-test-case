# Voiceover: "How it works" walkthrough

**Video:** `StudioWalkthrough-16x10`, 1440×900, 30 fps, **45.3 s**. The rendered files, with voiceover, are `public/assets/video/studio-walkthrough-en.mp4` and `-sv.mp4`. The source recording is `public/assets/video/source/studio-walkthrough-raw.mp4`.

**Voice:** Thomas Rynell's own voice (ElevenLabs voice `qshQTXEBagqXzoUs77cx`), generated with ElevenLabs text-to-speech, model `eleven_v4` (stability 0.55, similarity 0.8). It's an AI clone of the author's own voice, used by the author, and the site caption says so.

**How it's made:** `npm run voiceover` generates one clip per line, and `npm run render:walkthrough -- --voiceover` mixes them in (see "Regenerating" below). The tables are the timings currently in `src/data/walkthroughVoiceover.json`.
- **Cue:** the earliest a line may start, matched to the picture.
- **Starts:** where the line actually sits. Each line starts at its cue, or 0.2 s after the previous line's speech if that runs long.
- **Speech:** the measured spoken length, with trailing silence ignored.

---

## English (ends at 44.4 s)

| # | Cue | Starts | Speech | Picture | Line |
|---|---|---|---|---|---|
| 1 | 0.3 s | **0.30 s** | 2.65 s | Studio open on the goal ticker, 1–1 | This is the engine behind Beyond the Score. |
| 2 | 2.4 s | **3.15 s** | 3.32 s | The goal lands, 2–1 | Every output starts from one match-data object. |
| 3 | 7.3 s | **7.30 s** | 4.00 s | Tab: 4:5 goal update | New format, same match. Nothing is re-typed. |
| 4 | 12.7 s | **12.70 s** | 3.08 s | Tab: 1:1 full time | The full-time score reads the same data. |
| 5 | 17.1 s | **17.10 s** | 2.23 s | Tab: 4:5 matchday poster | So does the matchday poster. |
| 6 | 21.5 s | **21.50 s** | 4.32 s | Tab: 16:9 case slide | And the case slide. Change it once — every format follows. |
| 7 | 26.5 s | **26.50 s** | 4.94 s | Back to the goal ticker; home team typed | Now edit the data. A long club name — the type shrinks to fit. |
| 8 | 30.3 s | **31.64 s** | 1.07 s | Accent set to violet | New accent. |
| 9 | 32.4 s | **32.91 s** | 3.97 s | Goal replays in violet | Same template — and the schema checks every field. |
| 10 | 37.4 s | **37.40 s** | 2.45 s | Render dialog opens | Then render. In seconds. |
| 11 | 40.6 s | **40.60 s** | 3.80 s | End card | One idea. One schema. Every format. |

## Swedish (ends at 44.9 s)

| # | Cue | Starts | Speech | Picture | Line |
|---|---|---|---|---|---|
| 1 | 0.3 s | **0.30 s** | 2.81 s | Studio open on the goal ticker, 1–1 | Det här är motorn bakom Beyond the Score. |
| 2 | 2.4 s | **3.31 s** | 3.71 s | The goal lands, 2–1 | Allt utgår från ett enda matchdataobjekt. |
| 3 | 7.3 s | **7.30 s** | 4.31 s | Tab: 4:5 goal update | Nytt format, samma match. Inget skrivs in igen. |
| 4 | 12.7 s | **12.70 s** | 2.90 s | Tab: 1:1 full time | Slutresultatet läser samma data. |
| 5 | 17.1 s | **17.10 s** | 2.01 s | Tab: 4:5 matchday poster | Liksom matchdagsaffischen. |
| 6 | 21.5 s | **21.50 s** | 5.15 s | Tab: 16:9 case slide | Och case-bilden. Ändra en gång – alla format följer med. |
| 7 | 26.5 s | **26.85 s** | 2.71 s | Back to the goal ticker; home team typed | Du ändrar data, inte design. |
| 8 | 30.3 s | **30.30 s** | 1.61 s | Accent set to violet | En ny accentfärg. |
| 9 | 32.4 s | **32.40 s** | 4.71 s | Goal replays in violet | Samma mall, ny match – och schemat kontrollerar varje fält. |
| 10 | 37.4 s | **37.40 s** | 3.60 s | Render dialog opens | Sen renderar du till MP4. På sekunder. |
| 11 | 40.6 s | **41.21 s** | 3.70 s | End card | En idé. Ett schema. Varje format. |

The Swedish chapter-3 and closing lines (7–11) are the takes from the first generation run, downloaded from the ElevenLabs history and matched by character count. They keep that run's wording, which fits the timing. The second run ran out of credits before reaching them.

---

## Changes from the first draft

The cloned voice reads at about 2.2 words a second, slower than the draft's estimate of 2.5, so the first draft ran 5 s (EN) and 8 s (SV) past the end. To make it fit:
- **Line 3** was shortened.
- **Chapter 3:** "Editing is just data" was merged with the long-name line (EN), and the accent line was cut to "New accent." (EN).
- **Line 10** became "Then render. In seconds." (EN).
- **End card:** 1.5 s longer, so the closing line isn't cut off.

Picture timings didn't change: they come from the screen recording.

## Why every line is true

- **One data object:** all seven campaign compositions start from `defaultMatchData`, and `npm run check:props` enforces it.
- **The type shrinks to fit:** `fitFontSize()` in `src/utils/fitText.ts`, visible as the long name goes in.
- **The schema checks every field:** `MatchDataSchema` (Zod) in `src/data/matchData.ts`.
- **In seconds:** short formats rendered in 3–5 s on an Apple M3 (`src/data/renderManifest.json`). Don't upgrade this to "instantly".
- **Fictional:** the clubs, players and data are fictional. No real club names are read aloud.

## Mix

- **Gain:** the clips are raised by 2 dB in the composition (`VO_GAIN`). Measured in the renders, speech averages about −20 dBFS, peaks are at −2 dBFS, and nothing clips.
- **Encoding:** AAC at 128 kbps, voice only, no music bed.
- **On the site:** the clip autoplays muted when scrolled into view. The hero link "See how it's built" starts it from the beginning with sound, because a click allows audio.

## Regenerating

```bash
npm run voiceover                 # only new or edited lines are sent (clips are named after their text)
npm run voiceover -- --lang=sv    # one language
npm run voiceover -- --force      # every line again
npm run render:walkthrough -- --voiceover
```

- **Lines:** they live in `LINES` in `scripts/generate-voiceover.mjs`. Keep this doc in step when you change them.
- **Warnings:** the script prints the timing table, and warns when a line starts more than 0.9 s after its cue or runs past the end.
- **Credits:** one full run is about 1,000 credits. The key in `.env` came from `npx -y @elevenlabs/cli@latest onboard init`.

## Recording it yourself instead

If you'd rather record a human read:
- **Lines:** use the ones above.
- **Format:** 48 kHz, 24-bit WAV, mono, about 15–20 cm from the mic.
- **Level:** −16 LUFS, −1 dBTP.
- **Files:** one file per line, swapped in for the clips in `public/assets/audio/walkthrough-vo/<lang>/`.
- **Timing:** re-run `npm run voiceover` to re-measure. Unchanged file names are reused, so name the files after the existing ones.
