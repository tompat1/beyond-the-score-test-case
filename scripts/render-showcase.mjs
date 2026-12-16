#!/usr/bin/env node
/**
 * Renders the published showcase outputs into public/assets/renders/,
 * a JPEG poster for each, and writes src/data/renderManifest.json with the
 * measured file size, duration, audio status and render time.
 *
 *   npm run render:showcase                 # default props
 *   npm run render:showcase -- --props=fixtures/long-swedish-names.json --out=out/fixture
 *
 * With --out the files go to that folder and the site manifest is not touched.
 */
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { cpus, totalmem, platform, release, arch } from "node:os";
import { join } from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [key, ...rest] = arg.replace(/^--/, "").split("=");
    return [key, rest.join("=") || true];
  }),
);

const publish = !args.out;
const outDir = args.out ?? "public/assets/renders";
const props = args.props;
const crf = String(args.crf ?? 23);

// id, poster frame (a representative, fully settled frame)
const outputs = [
  ["HeroFilm-9x16", 50],
  ["GoalTicker-9x16", 75],
  ["GoalUpdate-4x5", 75],
  ["PlayerOfTheMatch-9x16", 89],
  ["MatchdayPoster-4x5", 60],
  ["ScoreGraphic-1x1", 60],
  ["CasePresentation-16x9", 120],
];

const only = args.only ? String(args.only).split(",") : null;
mkdirSync(outDir, { recursive: true });

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const run = (cmdArgs) =>
  execFileSync(npx, cmdArgs, {
    stdio: ["ignore", "pipe", "inherit"],
  }).toString();

const probe = (file) => {
  const json = JSON.parse(
    run([
      "remotion",
      "ffprobe",
      "-v",
      "error",
      "-show_entries",
      "format=duration:stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames",
      "-of",
      "json",
      file,
    ]),
  );
  const video = json.streams.find((s) => s.codec_type === "video");
  const audio = json.streams.find((s) => s.codec_type === "audio");
  const [num, den] = video.r_frame_rate.split("/").map(Number);
  return {
    width: video.width,
    height: video.height,
    fps: num / den,
    frames: Number(video.nb_frames),
    durationSec: Number(Number(json.format.duration).toFixed(2)),
    videoCodec: video.codec_name,
    audio: audio ? audio.codec_name : null,
  };
};

const items = [];
for (const [id, posterFrame] of outputs) {
  if (only && !only.includes(id)) continue;
  const file = join(outDir, `${id}.mp4`);
  const poster = join(outDir, `${id}.jpg`);
  const propArgs = props ? [`--props=${props}`] : [];

  const started = process.hrtime.bigint();
  run(["remotion", "render", id, file, `--crf=${crf}`, ...propArgs]);
  const renderSeconds = Number(process.hrtime.bigint() - started) / 1e9;

  run([
    "remotion",
    "still",
    id,
    poster,
    `--frame=${posterFrame}`,
    "--image-format=jpeg",
    "--jpeg-quality=82",
    "--scale=0.5",
    ...propArgs,
  ]);

  const item = {
    id,
    file: file.replace(/^public\//, ""),
    poster: poster.replace(/^public\//, ""),
    posterFrame,
    ...probe(file),
    bytes: statSync(file).size,
    posterBytes: statSync(poster).size,
    renderSeconds: Number(renderSeconds.toFixed(1)),
  };
  items.push(item);
  console.log(
    `${id.padEnd(24)} ${item.width}x${item.height} ${item.durationSec}s ` +
      `${(item.bytes / 1e6).toFixed(2)} MB audio=${item.audio ?? "none"} ` +
      `render=${item.renderSeconds}s`,
  );
}

const manifestPath = publish
  ? "src/data/renderManifest.json"
  : join(outDir, "renderManifest.json");

// --only re-renders a subset; keep the other entries from the previous run.
if (only && existsSync(manifestPath)) {
  const previous = JSON.parse(readFileSync(manifestPath, "utf8"));
  for (const old of previous.items ?? []) {
    if (!items.some((item) => item.id === old.id)) items.push(old);
  }
  items.sort(
    (a, b) =>
      outputs.findIndex(([id]) => id === a.id) -
      outputs.findIndex(([id]) => id === b.id),
  );
}

const manifest = {
  generatedAt: new Date().toISOString(),
  props: props ?? "defaultProps (src/data/matchData.ts)",
  settings: {
    codec: "h264",
    crf: Number(crf),
    concurrency: "remotion default",
  },
  machine: {
    platform: `${platform()} ${release()} ${arch()}`,
    cpu: cpus()[0]?.model ?? "unknown",
    cores: cpus().length,
    memoryGB: Math.round(totalmem() / 1024 ** 3),
    node: process.version,
  },
  note: "Render time covers bundling + rendering one composition from pre-generated assets. AI image/video generation is not included.",
  items,
};

writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`\nManifest written to ${manifestPath}`);
