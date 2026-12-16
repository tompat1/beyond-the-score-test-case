/**
 * Generates the "how it works" voiceover with ElevenLabs text-to-speech, one
 * clip per line, and lays the clips out on the walkthrough's cues.
 *
 *   npm run voiceover                    # both languages
 *   npm run voiceover -- --lang=sv       # one language
 *   npm run voiceover -- --force         # regenerate every line
 *
 * Needs ELEVENLABS_API_KEY in .env (created by `npx -y @elevenlabs/cli@latest
 * onboard init`). The key is only read from the environment, never printed.
 *
 * Clips are named after their text, so unchanged lines are reused and only
 * new or edited lines are sent. Writes public/assets/audio/walkthrough-vo/<lang>/*.mp3
 * and the timing file
 * src/data/walkthroughVoiceover.json that StudioWalkthroughFilm reads. Each
 * line starts at its cue, or just after the previous line's speech ends
 * (trailing silence is measured and ignored) if that runs long.
 * The script text mirrors docs/walkthrough/VOICEOVER.md: keep them in step.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { createWriteStream } from "node:fs";

// The key must reach the environment before the SDK is imported.
if (existsSync(".env")) process.loadEnvFile(".env");
if (!process.env.ELEVENLABS_API_KEY) {
  console.error(
    "ELEVENLABS_API_KEY is not set. Run: npx -y @elevenlabs/cli@latest onboard init",
  );
  process.exit(1);
}
const { ElevenLabsClient } = await import("@elevenlabs/elevenlabs-js");

const VOICE_ID = "qshQTXEBagqXzoUs77cx"; // Thomas Rynell's own voice
const MODEL_ID = "eleven_v4";
const VOICE_SETTINGS = { stability: 0.55, similarityBoost: 0.8 };
const OUTPUT_FORMAT = "mp3_44100_128";
/** Video length in seconds (StudioWalkthrough-16x10). */
const VIDEO_SECONDS = 1360 / 30;
/** Minimum silence between two lines, and how late a line may start before we warn. */
const GAP = 0.2;
const MAX_DRIFT = 0.9;

/** Earliest start of each line, in seconds of the video (see the cue sheet). */
const CUES = [0.3, 2.4, 7.3, 12.7, 17.1, 21.5, 26.5, 30.3, 32.4, 37.4, 40.6];
const LINES = {
  en: [
    "This is the engine behind Beyond the Score.",
    "Every output starts from one match-data object.",
    "New format, same match. Nothing is re-typed.",
    "The full-time score reads the same data.",
    "So does the matchday poster.",
    "And the case slide. Change it once — every format follows.",
    "Now edit the data. A long club name — the type shrinks to fit.",
    "New accent.",
    "Same template — and the schema checks every field.",
    "Then render. In seconds.",
    "One idea. One schema. Every format.",
  ],
  sv: [
    "Det här är motorn bakom Beyond the Score.",
    "Allt utgår från ett enda matchdataobjekt.",
    "Nytt format, samma match. Inget skrivs in igen.",
    "Slutresultatet läser samma data.",
    "Liksom matchdagsaffischen.",
    "Och case-bilden. Ändra en gång – alla format följer med.",
    "Du ändrar data, inte design.",
    "En ny accentfärg.",
    "Samma mall, ny match – och schemat kontrollerar varje fält.",
    "Sen renderar du till MP4. På sekunder.",
    "En idé. Ett schema. Varje format.",
  ],
};
for (const lang of Object.keys(LINES)) {
  if (LINES[lang].length !== CUES.length)
    throw new Error(
      `${lang}: ${LINES[lang].length} lines for ${CUES.length} cues`,
    );
}

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, ...v] = a.replace(/^--/, "").split("=");
    return [k, v.join("=")];
  }),
);
const langs = args.lang ? [args.lang] : ["en", "sv"];
const force = "force" in args;
for (const lang of langs)
  if (!LINES[lang]) throw new Error(`Unknown --lang=${lang}`);

const TIMING_PATH = "src/data/walkthroughVoiceover.json";
const timing = existsSync(TIMING_PATH)
  ? JSON.parse(readFileSync(TIMING_PATH, "utf8"))
  : {};
const client = new ElevenLabsClient();

/** Length of the file and of its speech (trailing silence below −40 dBFS ignored). */
const measure = (file) => {
  const wav = join(tmpdir(), `vo-measure-${process.pid}.wav`);
  execFileSync("npx", [
    "remotion",
    "ffmpeg",
    "-y",
    "-loglevel",
    "error",
    "-i",
    file,
    "-ac",
    "1",
    "-ar",
    "16000",
    "-c:a",
    "pcm_s16le",
    wav,
  ]);
  const buf = readFileSync(wav);
  rmSync(wav);
  const dataAt = buf.indexOf("data") + 8;
  const samples = new Int16Array(
    buf.buffer.slice(
      buf.byteOffset + dataAt,
      buf.byteOffset + buf.length - ((buf.length - dataAt) % 2),
    ),
  );
  const threshold = 32768 * 10 ** (-40 / 20);
  let last = 0;
  for (let i = 0; i < samples.length; i++)
    if (Math.abs(samples[i]) > threshold) last = i;
  return {
    duration: probeSeconds(file),
    speech: Math.min(probeSeconds(file), (last + 1) / 16000 + 0.05),
  };
};

const probeSeconds = (file) =>
  Number(
    execFileSync(
      "npx",
      [
        "remotion",
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "csv=p=0",
        file,
      ],
      {
        encoding: "utf8",
      },
    ).trim(),
  );

let characters = 0;
for (const lang of langs) {
  const lines = LINES[lang];
  const dir = `public/assets/audio/walkthrough-vo/${lang}`;
  mkdirSync(dir, { recursive: true });
  const measured = [];
  const keep = new Set();
  for (let i = 0; i < lines.length; i++) {
    const hash = createHash("sha1")
      .update(
        JSON.stringify([lang, lines[i], VOICE_ID, MODEL_ID, VOICE_SETTINGS]),
      )
      .digest("hex")
      .slice(0, 10);
    const name = `${String(i + 1).padStart(2, "0")}-${hash}.mp3`;
    const file = `${dir}/${name}`;
    keep.add(name);
    if (force || !existsSync(file)) {
      const audio = await client.textToSpeech.convert(VOICE_ID, {
        text: lines[i],
        modelId: MODEL_ID,
        languageCode: lang,
        voiceSettings: VOICE_SETTINGS,
        outputFormat: OUTPUT_FORMAT,
        previousText: lines[i - 1],
        nextText: lines[i + 1],
      });
      await pipeline(Readable.fromWeb(audio), createWriteStream(file));
      characters += lines[i].length;
    }
    measured.push({ name, ...measure(file) });
  }
  // Remove clips of lines that no longer exist or have changed.
  for (const f of readdirSync(dir))
    if (f.endsWith(".mp3") && !keep.has(f)) rmSync(`${dir}/${f}`);

  // Lay out: each line at its cue, or right after the previous one.
  const placed = [];
  let prevEnd = 0;
  for (let i = 0; i < lines.length; i++) {
    const { name, duration, speech } = measured[i];
    const start = Math.max(CUES[i], prevEnd + (i ? GAP : 0));
    placed.push({
      line: i + 1,
      src: `assets/audio/walkthrough-vo/${lang}/${name}`,
      cue: CUES[i],
      start: Math.round(start * 1000) / 1000,
      duration: Math.round(duration * 1000) / 1000,
      speech: Math.round(speech * 1000) / 1000,
      text: lines[i],
    });
    prevEnd = start + speech;
  }
  timing[lang] = { voiceId: VOICE_ID, model: MODEL_ID, lines: placed };

  console.log(`\n${lang.toUpperCase()}  (line: cue → start, length, drift)`);
  for (const p of placed) {
    const drift = p.start - p.cue;
    const flag = drift > MAX_DRIFT ? "  ⚠ starts late" : "";
    console.log(
      `  ${String(p.line).padStart(2)}: ${p.cue.toFixed(1)}s → ${p.start.toFixed(2)}s, speech ${p.speech.toFixed(2)}s, +${drift.toFixed(2)}s${flag}  ${p.text}`,
    );
  }
  const last = placed.at(-1);
  const lastEnd = last.start + last.speech;
  console.log(
    `  ends at ${lastEnd.toFixed(2)}s of ${VIDEO_SECONDS.toFixed(2)}s${lastEnd > VIDEO_SECONDS - 0.2 ? "  ⚠ runs past the end" : ""}`,
  );
}

writeFileSync(TIMING_PATH, JSON.stringify(timing, null, 2) + "\n");
console.log(`\nWrote ${TIMING_PATH}. Characters sent this run: ${characters}.`);
