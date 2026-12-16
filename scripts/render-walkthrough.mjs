/**
 * Renders the "how it works" walkthrough (StudioWalkthrough-16x10) in English
 * and Swedish, plus a poster for each, into public/assets/video/.
 *
 *   npm run render:walkthrough
 *   npm run render:walkthrough -- --voiceover   # with the generated voiceover (npm run voiceover)
 *
 * Without --voiceover the MP4s have no audio track. The site starts them muted either way.
 * The voiceover script is docs/walkthrough/VOICEOVER.md.
 */
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";

const COMPOSITION = "StudioWalkthrough-16x10";
const OUT = "public/assets/video";
const POSTER_FRAME = 120;

const args = Object.fromEntries(
  process.argv.slice(2).map((arg) => {
    const [k, ...v] = arg.replace(/^--/, "").split("=");
    return [k, v.join("=")];
  }),
);

const run = (cmdArgs) =>
  execFileSync("npx", ["remotion", ...cmdArgs], {
    stdio: ["ignore", "ignore", "inherit"],
  });

for (const lang of ["en", "sv"]) {
  const voiceover = "voiceover" in args;
  const props = JSON.stringify(
    voiceover ? { lang, voiceover: true } : { lang },
  );
  const mp4 = `${OUT}/studio-walkthrough-${lang}.mp4`;
  const jpg = `${OUT}/studio-walkthrough-${lang}.jpg`;
  const t0 = Date.now();
  run([
    "render",
    COMPOSITION,
    mp4,
    `--props=${props}`,
    "--codec=h264",
    "--crf=24",
    "--log=error",
    ...(voiceover ? ["--audio-bitrate=128k"] : ["--muted"]),
  ]);
  const seconds = ((Date.now() - t0) / 1000).toFixed(1);
  run([
    "still",
    COMPOSITION,
    jpg,
    `--props=${props}`,
    `--frame=${POSTER_FRAME}`,
    "--image-format=jpeg",
    "--jpeg-quality=82",
    "--log=error",
  ]);
  const mb = (statSync(mp4).size / 1e6).toFixed(2);
  console.log(
    `${lang}: ${mp4} ${mb} MB, rendered in ${seconds}s${voiceover ? ", with voiceover" : ", no audio"}`,
  );
}
