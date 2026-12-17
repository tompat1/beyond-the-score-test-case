/**
 * Renders the hero film in each beat-sync mode for the website's Beat sync
 * section, with a poster for each, and writes the cut data its timeline draws.
 *
 *   npm run render:beatsync
 *
 * Outputs:
 *   public/assets/renders/beat-sync/<mode>.mp4 and <mode>.jpg
 *   src/data/beatSyncEdits.json
 *
 * The cut data comes from the same functions the film uses
 * (src/utils/beatSync.ts), run on the same soundtrack, so the timeline on the
 * site matches the videos.
 */
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "public/assets/renders/beat-sync");
const DATA = join(ROOT, "src/data/beatSyncEdits.json");
const SOUNDTRACK = join(ROOT, "public/assets/audio/soundtrack-40s.mp3");
const MODES = ["off", "snap", "repace", "snap-repace"];
const POSTER_FRAME = 130;

const { detectOnsets, repaceEdit, snapCuts, snapWithTexture } = await import(
  new URL("../src/utils/beatSync.ts", import.meta.url).href
);

// Same values as the film's defaults (src/compositions/HeroFilm40s.tsx).
const FPS = 30;
const CUTS = [75, 75, 75, 75, 99, 60, 137, 45, 122, 125, 238];
const KINDS = [
  "footage",
  "footage",
  "footage",
  "footage",
  "graphic",
  "footage",
  "footage",
  "footage",
  "graphic",
  "graphic",
  "reveal",
];
const SNAP_FRAMES = 8;
const REPACE_REACH = 24;

/**
 * Fewer parallel frames and a longer timeout: on a busy machine the video
 * frame extractor can stall a render. A render that still fails is retried once.
 */
const STEADY = ["--concurrency=2", "--timeout=90000"];
const withRetry = (run) => {
  try {
    run();
  } catch {
    console.log("  failed, retrying once…");
    run();
  }
};

const npx = (args) =>
  execFileSync("npx", args, {
    cwd: ROOT,
    stdio: ["ignore", "ignore", "inherit"],
  });

// 1. Beats. The film hears the track through the browser's decoder
// (@remotion/media-utils: 48 kHz, both channels), so decode the same way.
const RATE = 48000;
const tmp = mkdtempSync(join(tmpdir(), "beat-sync-"));
const wav = join(tmp, "soundtrack.wav");
npx([
  "remotion",
  "ffmpeg",
  "-v",
  "error",
  "-y",
  "-i",
  SOUNDTRACK,
  "-ac",
  "2",
  "-ar",
  String(RATE),
  "-c:a",
  "pcm_s16le",
  "-map_metadata",
  "-1",
  wav,
]);
const bytes = readFileSync(wav);
rmSync(tmp, { recursive: true, force: true });
let at = 12;
while (bytes.toString("latin1", at, at + 4) !== "data")
  at += 8 + bytes.readUInt32LE(at + 4);
const count = Math.floor(bytes.readUInt32LE(at + 4) / 4);
const channels = [new Float32Array(count), new Float32Array(count)];
for (let i = 0; i < count; i++) {
  channels[0][i] = bytes.readInt16LE(at + 8 + i * 4) / 32768;
  channels[1][i] = bytes.readInt16LE(at + 10 + i * 4) / 32768;
}
const onsets = detectOnsets(channels, RATE, FPS);

// 2. Each mode's edit, as the film plans it.
const none = CUTS.map(() => []);
const edits = {
  off: { cuts: CUTS, jumpCuts: none, hits: none },
  snap: {
    cuts: snapCuts(CUTS, onsets, { window: SNAP_FRAMES }),
    jumpCuts: none,
    hits: none,
  },
  repace: repaceEdit(CUTS, KINDS, onsets, { reach: REPACE_REACH }),
  "snap-repace": snapWithTexture(CUTS, KINDS, onsets, { window: SNAP_FRAMES }),
};
const shots = (edit) => {
  let start = 0;
  return edit.cuts.map((length, i) => {
    const shot = {
      start,
      jumps: edit.jumpCuts[i].map((f) => f + start),
      hits: edit.hits[i].map((f) => f + start),
    };
    start += length;
    return shot;
  });
};
writeFileSync(
  DATA,
  JSON.stringify(
    {
      fps: FPS,
      totalFrames: 1200,
      filmEnd: CUTS.reduce((a, b) => a + b, 0),
      onsets: onsets
        .filter((o) => o.strength >= 0.1)
        .map((o) => [o.frame, Math.round(o.strength * 100) / 100]),
      edits: Object.fromEntries(MODES.map((m) => [m, shots(edits[m])])),
    },
    null,
    1,
  ) + "\n",
);
console.log(`Wrote ${DATA}`);

// 3. Videos and posters, half size, with sound. --data-only skips them.
if (process.argv.includes("--data-only")) process.exit(0);
mkdirSync(OUT, { recursive: true });
for (const mode of MODES) {
  const props = JSON.stringify({ beatSync: mode });
  console.log(`Rendering ${mode}…`);
  withRetry(() =>
    npx([
      "remotion",
      "render",
      "HeroFilm-9x16",
      join(OUT, `${mode}.mp4`),
      `--props=${props}`,
      "--scale=0.5",
      "--crf=27",
      ...STEADY,
    ]),
  );
  withRetry(() =>
    npx([
      "remotion",
      "still",
      "HeroFilm-9x16",
      join(OUT, `${mode}.jpg`),
      `--props=${props}`,
      `--frame=${POSTER_FRAME}`,
      "--scale=0.5",
      "--image-format=jpeg",
      "--jpeg-quality=80",
      "--timeout=90000",
    ]),
  );
}
console.log(`Done: ${OUT}`);
