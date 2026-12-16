> **Note (2026-12-16):** This is the original build specification, kept for history. Parts of it no longer describe the site: the footer no longer says the case was built for Tillsammans, the 130 BPM claim was removed (it was not measured), and the "in minutes" claim is gone. See `README.md` for current behaviour and `NEXTLEVEL_REPORT.md` for what changed.

# PORTFOLIO CASE SPEC: BEYOND THE SCORE

> **Instruktion till byggagent (Antigravity / AI-utvecklare):**
> Konfigurera detta repository (`beyond-the-score-test-case`) så att det fungerar **både** som lokal Remotion Studio-arbetsyta och som en publik, interaktiv webbapplikation som byggs statiskt med Vite till `dist/` och driftsätts på **Cloudflare Pages** (subdomän under `rynell.org`, t.ex. `beyond.rynell.org`).
>
> **Kärnfunktion:** Startsidan (`/`) ska använda **`@remotion/player`** för att bädda in projektets faktiska React-kompositioner live på sidan – komplett med ett interaktivt kontrollpanel-gränssnitt ("Live Content Engine") där besökaren kan ändra `MatchData`-props i realtid och utforska alla projektets assets och källkod.

---

## 1. Projektmetadata & Hero-sektion

* **Projektnamn:** `BEYOND THE SCORE`
* **Underrubrik:** *An AI-powered, social-first sports campaign.*
* **Tagline:** *Every moment. Every emotion. Every game.*
* **Discipliner:** `Creative Direction` · `Visual Design` · `Motion` · `Generative AI` · `Content Automation`
* **Kontext:** Självinitierat kampanjkoncept och programmatiskt innehållssystem, framtaget specifikt för att demonstrera kreativ höjd och skalbar produktionsteknik för **Tillsammans**.
* **Live-URL:** `https://beyond.rynell.org` (Cloudflare Pages)
* **Källkod:** [github.com/tompat1/beyond-the-score-test-case](https://github.com/tompat1/beyond-the-score-test-case)

### Introduktionstext (Ingress)
Sportkommunikation fastnar ofta i antingen rena matchresultat eller resurskrävande filmproduktioner som tar veckor att ta fram. **BEYOND THE SCORE** förenar båda världarna: en rå, filmisk 40-sekunderskampanj som fångar nerv och mänsklig närvaro före, under och efter slutsignalen – kopplad till en kodbaserad mallmotor i **Remotion** som automatiskt genererar match- och spelarunikt innehåll över samtliga sociala kanaler på några minuter.

---

## 2. Designsystem & Visuell Identitet (Tokens för webbplatsen)

Webbsidan ska spegla kampanjens egna designsystem för att skapa en sömlös, redaktionell upplevelse (tänk *A24 / Nike Running / modern sports editorial*):

* **Färgpalett:**
  * Bakgrund (Carbon Black): `#0B0B0D`
  * Ytor / Kort (Elevated Dark): `#141418` med `1px solid rgba(244, 244, 240, 0.12)`
  * Text (Chalk White): `#F4F4F0`
  * Sekundär text: `rgba(244, 244, 240, 0.65)`
  * Primär accent (Acid Lime): `#CCFF00`
  * Sekundär accent (Electric Violet): `#7B2CBF`
* **Typografi (Google Fonts):**
  * Rubriker & Display: `Barlow Condensed` (700, 800, 900, versaler, tight line-height `0.9`)
  * UI, Taggar, Kod & Metadata: `JetBrains Mono` (400, 500, 700)
  * Brödtext: `Inter` eller `Plus Jakarta Sans` (för hög läsbarhet i längre case-texter)

---

## 3. Sidans Struktur & Pedagogiska Sektioner

Bygg startsidan (`src/App.tsx`) i sju tydliga, pedagogiska akter som tar besökaren från övergripande kreativ idé ner i den tekniska motorn:

### Sektion 01 · Hero & Live Campaign Player
* **Layout:** Tvåkolumns hero på desktop.
  * **Vänster:** Projektetikett (`CASE STUDY · 01`), gigantisk rubrik (`BEYOND THE SCORE`), tagline i accentfärg, disciplin-taggar samt en länkknapp till GitHub-repot.
  * **Höger:** En inbäddad **`<Player />`** från `@remotion/player` som spelar upp **`HeroFilm40s`** (`1080×1920`, `9:16`, 30 fps, 1200 frames) i en stilren mobil/cinema-ram med kontroller för Play/Pause, Ljud av/på och tidslinje-scrubbing.

### Sektion 02 · The Creative Concept (Idén)
* **Rubrik:** `01 · CREATIVE CONCEPT`
* **Brödtext:** Det som får supportrar att stanna upp i flödet är sällan siffrorna i tabellen, utan sekunderna runt omkring: tunnelblicken före avspark, urladdningen vid ett sent segermål och tystnaden hos motståndaren.
* **Pedagogisk tidslinje (Interactive Storyboard Breakdown):** Visa kampanjens 40-sekundersbåge uppdelad i 6 klickbara kapitel. När användaren klickar på ett kapitel hoppar Hero-spelaren till motsvarande bildruta (`playerRef.current.seekTo(frame)`):
  1. `00–05s` (Frame `0`): **IT STARTS HERE.** – Extrema närbilder i mörker (ögon, händer, andedräkt).
  2. `05–10s` (Frame `150`): **EVERY SPRINT.** – Explosiv matchintensitet, grässprut och närkamp.
  3. `10–15s` (Frame `300`): **GOAL! (1–1 → 2–1).** – Reaktiv kodad målgrafik och kinetisk typografi.
  4. `15–20s` (Frame `450`): **FEEL EVERY SECOND.** – Kontrast mellan eufori, frustration och publikens extas.
  5. `20–34s` (Frame `600`): **DYNAMIC CONTENT SYSTEM.** – Datadrivna spelarporträtt och matchkort i drift.
  6. `34–40s` (Frame `1020`): **BEYOND THE SCORE.** – Brand reveal och kampanjsignatur.

### Sektion 03 · Art Direction & Visual Identity
* **Rubrik:** `02 · ART DIRECTION`
* **Innehåll:** Ett rått, redaktionellt bildspråk inspirerat av analog 35mm-sportfotografi (Kodak Vision3 500T) och kvällsmatcher under strålkastarljus.
* **Interaktiva UI-block:**
  * **Color Swatches:** Interaktiva färgkort för `#0B0B0D`, `#F4F4F0`, `#CCFF00` och `#7B2CBF` med klick-för-att-kopiera hex-kod.
  * **Typography Specimen:** Visuell jämförelse mellan `Barlow Condensed 900` (Display/Siffror) och `JetBrains Mono` (Telemetri/Metadata).
  * **Studio Portraits:** Visa `player-1.png` och `player-2.png` ljussatta mot `#0B0B0D` och förklara hur `mixBlendMode: 'lighten'` smälter in porträtten utan manuell friläggning.

### Sektion 04 · Hybrid AI Production Pipeline (Before / After)
* **Rubrik:** `03 · AI PRODUCTION PIPELINE`
* **Pedagogisk förklaring:** Istället för att låta AI generera hela filmen i ett okontrollerat svep delades produktionen upp i tre specialiserade lager:
  1. **Nano Banana Pro (Art Direction & Keyframes):** Genererade 7 nyckelscener med en låst stilnyckel (*Style Lock*) samt fristående spelarporträtt.
  2. **Google Flow / Veo (Image-to-Video):** Animerade varje keyframe till 3-sekunders klipp med fokus på kameraenergi, slow-motion och atmosfär.
  3. **Flow Music (130 BPM Soundtrack):** Specialgenererat 40s-ljudspår synkroniserat mot filmens dramaturgi.
* **Asset & Prompt Inspector (Interaktivt galleri):**
  * Bygg en flik- eller kortvy där besökaren kan inspektera råmaterialet från produktionen:
  * Visa **Keyframe (PNG)** sida vid sida med **Råklipp (MP4)** för scenerna (`1A`, `1B`, `2A`, `2B`, `3A`, `3B`, `3C`), tillsammans med den exakta **bild- och rörelseprompten** i en kopierbar kodruta.

### Sektion 05 · Interactive Content Engine (Live Remotion Studio-upplevelse)
* **Rubrik:** `04 · CONTENT AUTOMATION & REMOTION ENGINE`
* **Citat:** *"En kreativ idé. Ett visuellt system. Oändligt många innehållsvariationer."*
* **Detta är casets viktigaste interaktiva sektion.** Bygg en "Mini Remotion Studio" direkt i webbläsaren bestående av två delar:
  1. **Vänsterpanel – Live Data Controller (JSON / UI-reglage):**
     * Låt besökaren ändra värden i `matchData`-statet i realtid:
       * **Accentfärg:** Toggle mellan **Acid Lime (`#CCFF00`)** och **Electric Violet (`#7B2CBF`)**
       * **Hemmalag / Bortalag:** Textfält (t.ex. `STHLM ATHLETIC` vs `NORDIC UNITED`)
       * **Resultat:** Sifferreglage för `scoreBefore` (`1–1`) och `scoreAfter` (`2–1`)
       * **Målskytt & Matchminut:** Textfält (`LINDQVIST #10`, `89'`)
       * **Spelarporträtt:** Välj mellan `player-1.png` och `player-2.png`
       * **Statistik:** Redigera `TOP SPEED`, `DISTANCE` och `HEART RATE PEAK`
     * Visa även en live-uppdaterad **JSON-förhandsvisning** (`matchData.ts`) som speglar ändringarna i realtid.
  2. **Högerpanel – Multi-Format Live Preview (`@remotion/player`):**
     * Flikar för att växla mellan kampanjens samtliga kodade format som alla lyssnar på samma `inputProps`:
       * `GoalTicker-9x16` (Reaktiv målgrafik `1–1 → 2–1`)
       * `PlayerOfTheMatch-9x16` (Spelarporträtt + telemetri)
       * `MatchdayPoster-4x5` (Matchdagsposter)
       * `ScoreGraphic-1x1` (Slutresultat)
       * `CasePresentation-16x9` (Widescreen-pitchvy)

### Sektion 06 · Social-First Execution (All-Format Matrix)
* **Rubrik:** `05 · SOCIAL-FIRST EXECUTION`
* **Layout:** Ett responsivt gallerirutnät som visar hur ett och samma JSON-anrop renderar ut ett komplett matchpaket anpassat för olika plattformar:
  * `9:16` · Reels / TikTok / Stories (`HeroFilm`, `GoalTicker`, `PlayerStory`)
  * `4:5` · Instagram / LinkedIn Feed (`MatchdayPoster`)
  * `1:1` · Resultatkort (`ScoreGraphic`)
  * `16:9` · Digitala skärmar & Pitch (`CasePresentation`)

### Sektion 07 · System Architecture & Repository
* **Rubrik:** `06 · ARCHITECTURE & SOURCE CODE`
* **Innehåll:** Visa ett stilrent arkitekturdiagram (ASCII/SVG-flöde: `Nano Banana Pro + Google Flow` → `public/assets/` → `matchData.ts (Zod Schema)` → `Remotion Compositions` → `Batch CLI / Cloudflare Web Player`).
* **CTA:** Tydlig knapp till [github.com/tompat1/beyond-the-score-test-case](https://github.com/tompat1/beyond-the-score-test-case) samt instruktion för hur nya matchhändelser kan batch-renderas via `npx remotion render`.

---

## 4. Arkitektur & Cloudflare Pages-driftsättning (`rynell.org`)

Eftersom projektet har initierats med Remotion kombineras Remotion Studio och en statisk Vite-webbapp i samma repository utan duplicerad kod:

### Filstruktur för delad körning
```text
beyond-the-score-test-case/
├── index.html                   # Vite entry HTML (startsida)
├── vite.config.ts               # Vite-konfiguration (bygger till dist/)
├── package.json                 # Scripts: dev (Vite), studio (Remotion), build (Vite)
├── public/
│   └── assets/                  # Kopieras till dist/assets/ vid vite build
│       ├── audio/soundtrack-40s.mp3
│       ├── keyframes/key-*.png
│       ├── portraits/player-*.png
│       └── video/clip-*.mp4
└── src/
    ├── main.tsx                 # React DOM mount för publika webbsidan
    ├── App.tsx                  # Case-sidan med inbäddad @remotion/player
    ├── index.ts                 # Remotion CLI entry point
    ├── Root.tsx                 # Remotion Studio kompositionsregister
    ├── data/matchData.ts        # Delat Zod-schema & defaultMatchData
    ├── components/              # Delade UI/motion-komponenter (ScoreTicker, KineticText)
    └── compositions/            # Delade videokompositioner (HeroFilm40s, PlayerStory, m.fl.)
```

### Nödvändiga `package.json`-scripts
Matcha versionsnumret på `@remotion/player` exakt mot `remotion` i `package.json`:
```json
{
  "scripts": {
    "dev": "vite",
    "studio": "remotion studio",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### Cloudflare Pages-konfiguration & Media-regler
* **Build command:** `npm run build`
* **Build output directory:** `dist`
* **Custom domain:** Koppla subdomän under `rynell.org` (t.ex. `beyond.rynell.org`) direkt i Cloudflare Pages.
* **Filstorlek & `.gitignore`:** Cloudflare Pages har en gräns på **25 MB per enskild fil**. Eftersom 3-sekundersklippen från Google Flow är ca 2–4 MB styck ligger de väl under gränsen. Se till att `public/assets/video/*.mp4` och `public/assets/audio/*.mp3` **inte** blockeras i `.gitignore` så att de följer med i Git-pushen och kopieras in i `dist/assets/` vid bygge.
* **Graceful fallbacks:** Behåll mörka stilrena platshållare i Remotion-kompositionerna ifall någon lokal mediafil ännu inte har laddats upp, så att byggprocessen och webbspelaren alltid fungerar felfritt.