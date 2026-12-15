/* eslint-disable @remotion/warn-native-media-tag -- This file is the public website, where native media is appropriate. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Player, type CallbackListener, type PlayerRef } from "@remotion/player";
import type { ComponentType } from "react";
import { HeroFilm40s } from "./compositions/HeroFilm40s";
import { ScoreTicker } from "./components/ScoreTicker";
import { PlayerStory } from "./compositions/PlayerStory";
import { MatchdayCard } from "./compositions/MatchdayCard";
import { ScorePost } from "./compositions/ScorePost";
import { CasePresentation } from "./compositions/CasePresentation";
import {
  MatchDataSchema,
  defaultMatchData,
  type MatchData,
} from "./data/matchData";
import { hasStaticAsset } from "./utils/staticAsset";

const repoUrl = "https://github.com/tompat1/beyond-the-score-test-case";
const codespacesUrl =
  "https://codespaces.new/tompat1/beyond-the-score-test-case?quickstart=1";
const stackblitzUrl =
  "https://stackblitz.com/github/tompat1/beyond-the-score-test-case";
const studioWalkthroughPath = "assets/video/studio-walkthrough.mp4";
const styleLock =
  "Shot on 35mm Kodak Vision3 500T film, heavy natural film grain, anamorphic lens, deep carbon black shadows (#0B0B0D), raw editorial sports photography, high contrast chiaroscuro stadium lighting, subtle acid-lime and electric-violet LED rim light reflections, hyper-realistic skin texture, vertical 9:16 framing.";

const chapters = [
  {
    time: "00—05",
    frame: 0,
    title: "IT STARTS HERE.",
    detail: "Tunnel vision. Hands. Breath.",
  },
  {
    time: "05—10",
    frame: 150,
    title: "EVERY SPRINT.",
    detail: "Explosive movement and contact.",
  },
  {
    time: "10—15",
    frame: 300,
    title: "GOAL.",
    detail: "A live score turns the match.",
  },
  {
    time: "15—20",
    frame: 450,
    title: "FEEL EVERY SECOND.",
    detail: "Euphoria, frustration, the crowd.",
  },
  {
    time: "20—34",
    frame: 600,
    title: "THE SYSTEM.",
    detail: "Player and match templates in motion.",
  },
  {
    time: "34—40",
    frame: 1020,
    title: "BEYOND THE SCORE.",
    detail: "The campaign signs off.",
  },
];

const scenes = [
  {
    id: "1A",
    title: "TUNNEL FOCUS",
    image: "key-1a.png",
    video: "clip-1a.mp4",
    imagePrompt:
      "Extreme macro close-up of a focused football player's eyes in a pitch-black stadium tunnel, glistening sweat droplets on brow, intense determination, single sharp beam of cold chalk-white spotlight cutting across the iris, deep shadow obscuring the rest of the face, [STYLE LOCK]",
    motionPrompt:
      "Slow subtle push-in macro camera movement, micro-tremor in the eyelid, a single bead of sweat slowly rolling down the temple, subtle flicker of distant stadium lights reflecting in the pupil, 24fps cinematic slow motion.",
  },
  {
    id: "1B",
    title: "HANDS & BREATH",
    image: "key-1b.png",
    video: "clip-1b.mp4",
    imagePrompt:
      "Tight close-up of an athlete's taped hands clenching tightly at waist level in darkness, visible white vapor of heavy breathing exhaled into cold night air in the background, dramatic rim lighting outlining knuckles and jersey fabric, [STYLE LOCK]",
    motionPrompt:
      "Hands clench tighter with sudden tension as a plume of cold breath drifts upward through a shaft of light, subtle handheld camera breathing, moody atmospheric motion.",
  },
  {
    id: "2A",
    title: "EXPLOSIVE SPRINT",
    image: "key-2a.png",
    video: "clip-2a.mp4",
    imagePrompt:
      "Ultra-low-angle action shot of football cleats tearing violently into wet dark turf during an explosive sprint, blades of grass, mud, and water droplets frozen mid-air, blazing stadium floodlights creating dramatic backlight flare through mist, [STYLE LOCK]",
    motionPrompt:
      "High-speed tracking shot skimming just above the wet grass, speed-ramp from ultra-slow motion as cleats strike the turf into a sudden violent burst forward, flying water droplets and motion blur.",
  },
  {
    id: "2B",
    title: "SHOULDER COLLISION",
    image: "key-2b.png",
    video: "clip-2b.mp4",
    imagePrompt:
      "Dynamic tight handheld action shot of two athletes colliding shoulder-to-shoulder mid-stride on a rain-slicked pitch at night, strained muscles, flying sweat, dramatic stadium rim light separating silhouettes from the pitch-black background, [STYLE LOCK]",
    motionPrompt:
      "Whip-pan camera impact following the shoulder collision, intense kinetic motion blur, sweat spraying off jerseys in slow motion, raw documentary sports camera shake.",
  },
  {
    id: "3A",
    title: "EUPHORIA",
    image: "key-3a.png",
    video: "clip-3a.mp4",
    imagePrompt:
      "Raw medium close-up of an exhausted athlete roaring in pure euphoria after scoring a winning goal, veins visible on neck, rain and sweat flying off hair, head tilted back, dramatic stadium floodlights and subtle acid-lime LED stadium board glow in the dark background, [STYLE LOCK]",
    motionPrompt:
      "Handheld camera rushes toward the screaming athlete, subtle orbit motion, rain droplets suspended in backlighting, visceral emotional intensity, 60fps slowed to 24fps.",
  },
  {
    id: "3B",
    title: "FRUSTRATION",
    image: "key-3b.png",
    video: "clip-3b.mp4",
    imagePrompt:
      "Poignant close-up of an opposing player standing alone in deep shadow with hands resting on top of head in disbelief and exhaustion, heavy chest breathing, drenched jersey, cool electric-violet ambient stadium haze behind, [STYLE LOCK]",
    motionPrompt:
      "Slow steady camera drift sideways, athlete slowly lowers gaze toward the ground, chest heaving with heavy breath, atmospheric stadium mist drifting past.",
  },
  {
    id: "3C",
    title: "CROWD ERUPTION",
    image: "key-3c.png",
    video: "clip-3c.mp4",
    imagePrompt:
      "Over-the-shoulder wide-angle shot from inside a packed night stadium stand erupting in celebration, silhouettes of fans with arms raised against blazing floodlights, subtle flare and smoke, deep contrast, [STYLE LOCK]",
    motionPrompt:
      "Energetic handheld camera shake as the crowd jumps in unison, flares of stadium light pulsing through haze, authentic documentary sports atmosphere.",
  },
];

const portraits = [
  {
    id: "P1",
    title: "THE MATCH WINNER",
    image: "player-1.png",
    imagePrompt:
      "Editorial studio sports portrait of a confident young athlete looking directly into the lens, arms crossed, wearing a sleek matte black jersey, dramatic split lighting with sharp chalk-white key light on one side and crisp acid-lime (#CCFF00) rim light on the other, isolated on a solid pure carbon black (#0B0B0D) background, sharp focus, 85mm portrait lens, subtle 35mm grain, vertical 9:16 framing.",
  },
  {
    id: "P2",
    title: "THE CONTENDER",
    image: "player-2.png",
    imagePrompt:
      "Dramatic profile portrait of an athlete looking upward toward stadium lights, sweat on jawline, dark minimalist sportswear, electric-violet (#7B2CBF) backlight highlighting the silhouette against a solid pure carbon black (#0B0B0D) background, high contrast editorial sports campaign aesthetic, 85mm lens, vertical 9:16 framing.",
  },
];

type TimelineSegment = {
  label: string;
  from: number;
  to: number;
  accent?: boolean;
};

type Format = {
  id: string;
  label: string;
  ratio: string;
  duration: number;
  width: number;
  height: number;
  component: ComponentType<MatchData>;
  segments: TimelineSegment[];
};

const formats: Format[] = [
  {
    id: "hero",
    label: "Hero Film",
    ratio: "9:16",
    duration: 1200,
    width: 1080,
    height: 1920,
    component: HeroFilm40s,
    segments: [
      { label: "01 TUNNEL", from: 0, to: 150 },
      { label: "02 SPRINT", from: 150, to: 300 },
      { label: "03 GOAL!", from: 300, to: 450, accent: true },
      { label: "04 EMOTION", from: 450, to: 600 },
      { label: "05 PLAYER", from: 600, to: 810 },
      { label: "06 MATCHDAY", from: 810, to: 1020 },
      { label: "07 REVEAL", from: 1020, to: 1200, accent: true },
    ],
  },
  {
    id: "goal",
    label: "Goal Ticker",
    ratio: "9:16",
    duration: 150,
    width: 1080,
    height: 1920,
    component: ScoreTicker,
    segments: [
      { label: "PRE-GOAL 1–1", from: 0, to: 30 },
      { label: "IMPACT + ROLL", from: 30, to: 46, accent: true },
      { label: "GOAL! MARQUEE", from: 46, to: 150 },
    ],
  },
  {
    id: "player",
    label: "Player Story",
    ratio: "9:16",
    duration: 240,
    width: 1080,
    height: 1920,
    component: PlayerStory,
    segments: [
      { label: "TITLE + STATS", from: 0, to: 78 },
      { label: "PORTRAIT FADE", from: 78, to: 108, accent: true },
      { label: "HOLD + ZOOM", from: 108, to: 240 },
    ],
  },
  {
    id: "matchday",
    label: "Matchday Card",
    ratio: "4:5",
    duration: 150,
    width: 1080,
    height: 1350,
    component: MatchdayCard,
    segments: [
      { label: "SPRING IN", from: 0, to: 30, accent: true },
      { label: "FIXTURE HOLD", from: 30, to: 150 },
    ],
  },
  {
    id: "score",
    label: "Score Graphic",
    ratio: "1:1",
    duration: 150,
    width: 1080,
    height: 1080,
    component: ScorePost,
    segments: [
      { label: "SCORE POP", from: 0, to: 30, accent: true },
      { label: "FULL TIME", from: 30, to: 150 },
    ],
  },
  {
    id: "case",
    label: "Case Presentation",
    ratio: "16:9",
    duration: 180,
    width: 1920,
    height: 1080,
    component: CasePresentation,
    segments: [
      { label: "TITLE + RESULT", from: 0, to: 30, accent: true },
      { label: "STATS STAGGER", from: 30, to: 65 },
      { label: "PORTRAIT PAN", from: 65, to: 180 },
    ],
  },
];

const formatTimecode = (frame: number, fps = 30) => {
  const safe = Math.max(0, Math.floor(frame));
  const totalSeconds = Math.floor(safe / fps);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const remFrames = safe % fps;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(remFrames).padStart(2, "0")}`;
};

const swatches = [
  { name: "CARBON BLACK", hex: "#0B0B0D" },
  { name: "CHALK WHITE", hex: "#F4F4F0" },
  { name: "ACID LIME", hex: "#CCFF00" },
  { name: "ELECTRIC VIOLET", hex: "#7B2CBF" },
];

type AccentPreset = {
  label: string;
  hex: string;
  custom?: boolean;
};

const initialAccentPresets: AccentPreset[] = [
  { label: "ACID LIME", hex: "#CCFF00" },
  { label: "ELECTRIC VIOLET", hex: "#7B2CBF" },
];

const isLightHex = (hex: string): boolean => {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55;
};

function SectionHeading({
  number,
  title,
  kicker,
}: {
  number: string;
  title: string;
  kicker: string;
}) {
  return (
    <div className="section-heading">
      <div className="eyebrow">
        <span>{number}</span> / {kicker}
      </div>
      <h2>{title}</h2>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

export function App() {
  const [data, setData] = useState<MatchData>(defaultMatchData);
  const [activeFormat, setActiveFormat] = useState("goal");
  const [assetKind, setAssetKind] = useState<"scenes" | "portraits">("scenes");
  const [assetIndex, setAssetIndex] = useState(0);
  const [copied, setCopied] = useState("");
  const [accentPresets, setAccentPresets] =
    useState<AccentPreset[]>(initialAccentPresets);
  const [customHex, setCustomHex] = useState("#FF4D00");
  const [studioFrame, setStudioFrame] = useState(0);
  const [studioPlaying, setStudioPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const heroRef = useRef<PlayerRef>(null);
  const previewRef = useRef<PlayerRef>(null);
  const selectedFormat =
    formats.find((format) => format.id === activeFormat) ?? formats[1];
  const selectedScene = scenes[assetIndex] ?? scenes[0];
  const selectedPortrait = portraits[assetIndex] ?? portraits[0];
  const schemaValid = useMemo(
    () => MatchDataSchema.safeParse(data).success,
    [data],
  );

  useEffect(() => {
    const player = previewRef.current;
    if (!player) return;

    const onFrameUpdate: CallbackListener<"frameupdate"> = (event) => {
      setStudioFrame(event.detail.frame);
    };
    const onPlay: CallbackListener<"play"> = () => setStudioPlaying(true);
    const onPause: CallbackListener<"pause"> = () => setStudioPlaying(false);

    player.addEventListener("frameupdate", onFrameUpdate);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);

    return () => {
      player.removeEventListener("frameupdate", onFrameUpdate);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
    };
  }, [selectedFormat.id]);

  const seekStudio = (targetFrame: number) => {
    const clamped = Math.max(
      0,
      Math.min(selectedFormat.duration - 1, Math.round(targetFrame)),
    );
    previewRef.current?.seekTo(clamped);
    setStudioFrame(clamped);
  };

  const stepStudioFrame = (delta: number) => {
    previewRef.current?.pause();
    seekStudio(studioFrame + delta);
  };

  const applyCustomAccent = (hexValue: string) => {
    const normalized = hexValue.toUpperCase();
    setCustomHex(normalized);
    if (/^#[0-9A-F]{6}$/.test(normalized)) {
      update("accentColor", normalized);
    }
  };

  const addAccentPreset = () => {
    const normalized = customHex.trim().toUpperCase();
    if (!/^#[0-9A-F]{6}$/.test(normalized)) return;
    if (!accentPresets.some((p) => p.hex.toUpperCase() === normalized)) {
      setAccentPresets((current) => [
        ...current,
        { label: normalized, hex: normalized, custom: true },
      ]);
    }
    update("accentColor", normalized);
  };

  const removeAccentPreset = (hexToRemove: string) => {
    setAccentPresets((current) =>
      current.filter((p) => p.hex.toUpperCase() !== hexToRemove.toUpperCase()),
    );
    if (data.accentColor.toUpperCase() === hexToRemove.toUpperCase()) {
      update("accentColor", "#CCFF00");
    }
  };

  const update = <K extends keyof MatchData>(key: K, value: MatchData[K]) => {
    setData((current) => ({ ...current, [key]: value }));
  };

  const updateScore = (
    key: "scoreBefore" | "scoreAfter",
    side: 0 | 1,
    value: string,
  ) => {
    const parsed = Number(value);
    setData((current) => {
      const score: [number, number] = [...current[key]];
      score[side] = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
      return { ...current, [key]: score };
    });
  };

  const updateStat = (index: number, key: "label" | "value", value: string) => {
    setData((current) => ({
      ...current,
      stats: current.stats.map((stat, statIndex) =>
        statIndex === index ? { ...stat, [key]: value } : stat,
      ),
    }));
  };

  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("Copy unavailable");
    }
  };

  return (
    <div
      className="site-shell"
      style={
        {
          "--live-accent": data.accentColor,
          "--live-accent-ink": isLightHex(data.accentColor)
            ? "#0B0B0D"
            : "#F4F4F0",
        } as React.CSSProperties
      }
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a
          className="wordmark"
          href="#top"
          aria-label="Beyond the Score, back to top"
        >
          <span className="wordmark-mark">B/S</span>
          <span>BEYOND THE SCORE</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#concept">CONCEPT</a>
          <a href="#assets">ASSETS</a>
          <a href="#studio">LIVE STUDIO</a>
          <a href="#system">SYSTEM</a>
        </nav>
        <a
          className="header-source"
          href={repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          SOURCE ↗
        </a>
      </header>

      <main id="main">
        <section
          className="hero section-wrap"
          id="top"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <div className="eyebrow">
              <span>CASE STUDY 01</span> / SELF-INITIATED CAMPAIGN
            </div>
            <h1 id="hero-title">
              BEYOND
              <br />
              THE <em>SCORE.</em>
            </h1>
            <p className="hero-tagline">
              EVERY MOMENT. EVERY EMOTION. EVERY GAME.
            </p>
            <p className="hero-intro">
              An AI-powered, social-first sports campaign. A raw 40-second film
              meets a code-driven content engine that turns one match into an
              entire system of stories.
            </p>
            <div className="discipline-tags">
              <span>CREATIVE DIRECTION</span>
              <span>VISUAL DESIGN</span>
              <span>MOTION</span>
              <span>GENERATIVE AI</span>
              <span>CONTENT AUTOMATION</span>
            </div>
            <a className="button button-lime" href="#concept">
              EXPLORE THE CASE <span>↘</span>
            </a>
          </div>
          <div className="hero-visual">
            <div className="player-topline">
              <span>CAMPAIGN FILM / 40 SEC</span>
              <span>01 — LIVE</span>
            </div>
            <div className="hero-player-frame">
              <Player
                ref={heroRef}
                component={HeroFilm40s}
                inputProps={data}
                durationInFrames={1200}
                compositionWidth={1080}
                compositionHeight={1920}
                fps={30}
                controls
                loop
                style={{ width: "100%", height: "100%" }}
                className="hero-player"
              />
            </div>
            <div className="player-caption">
              <span>9:16 VERTICAL MASTER</span>
              <span>PLAY WITH SOUND ↗</span>
            </div>
          </div>
        </section>

        <section className="section-wrap concept-section" id="concept">
          <SectionHeading
            number="01"
            kicker="THE CREATIVE CONCEPT"
            title="THE SECONDS AROUND THE SCORE."
          />
          <div className="concept-intro">
            <p>
              Sports communication is often reduced to the result, or slowed
              down by film production that takes weeks. This campaign holds onto
              the moments fans actually feel: tunnel focus, a late winner, and
              the silence on the other side.
            </p>
            <div className="concept-aside">
              <span>THE IDEA</span>
              <strong>
                ONE FILM.
                <br />A COMPLETE CONTENT SYSTEM.
              </strong>
            </div>
          </div>
          <div className="storyboard" aria-label="Interactive film chapters">
            {chapters.map((chapter, index) => (
              <button
                className="chapter"
                key={chapter.frame}
                onClick={() => {
                  heroRef.current?.seekTo(chapter.frame);
                  document
                    .getElementById("top")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="chapter-index">0{index + 1}</span>
                <span className="chapter-time">{chapter.time} SEC</span>
                <strong>{chapter.title}</strong>
                <small>{chapter.detail}</small>
                <span className="chapter-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section-wrap art-section" id="art">
          <SectionHeading
            number="02"
            kicker="ART DIRECTION"
            title="BUILT FOR THE NIGHT GAME."
          />
          <p className="section-lede">
            Raw editorial imagery borrows from 35mm sports photography:
            floodlights, wet turf, deep shadows, visible grain. A tight system
            of color and type keeps every format recognizably part of one
            campaign.
          </p>
          <div className="art-grid">
            <div className="swatch-panel">
              <h3>COLOR / CLICK TO COPY</h3>
              <div className="swatches">
                {swatches.map((swatch) => (
                  <button
                    key={swatch.hex}
                    className="swatch"
                    onClick={() => copy(swatch.hex, swatch.hex)}
                    aria-label={`Copy ${swatch.name} ${swatch.hex}`}
                  >
                    <span
                      className="swatch-color"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <strong>{swatch.name}</strong>
                    <small>{swatch.hex}</small>
                  </button>
                ))}
              </div>
              <span className="copy-status" aria-live="polite">
                {copied && `${copied} copied`}
              </span>
            </div>
            <div className="type-panel">
              <h3>TYPE / TWO VOICES</h3>
              <div className="type-display">
                BARLOW
                <br />
                CONDENSED <span>900</span>
              </div>
              <div className="type-mono">
                JETBRAINS MONO / MATCH DATA 00:89:00
              </div>
            </div>
          </div>
          <div className="portrait-strip">
            <div className="portrait-strip-copy">
              <span className="eyebrow">STUDIO PORTRAITS</span>
              <h3>LIGHT IS THE CUTOUT.</h3>
              <p>
                Portraits sit against Carbon Black. The Remotion templates use{" "}
                <code>mixBlendMode: 'lighten'</code> to let the lit athlete
                emerge from the dark card.
              </p>
            </div>
            {portraits.map((portrait) => (
              <img
                key={portrait.id}
                src={`/assets/portraits/${portrait.image}`}
                alt={portrait.title}
                loading="lazy"
              />
            ))}
          </div>
        </section>

        <section className="section-wrap pipeline-section" id="assets">
          <SectionHeading
            number="03"
            kicker="AI PRODUCTION PIPELINE"
            title="DIRECTED IN LAYERS."
          />
          <p className="section-lede">
            Seven controlled keyframes became short motion clips, then a
            purpose-built soundtrack tied the sequence together. Each tool had a
            defined role in the art direction.
          </p>
          <div className="pipeline-steps">
            <article>
              <span>01 / IMAGE</span>
              <h3>NANO BANANA PRO</h3>
              <p>
                Seven scene anchors and two player portraits share a locked 35mm
                visual language.
              </p>
            </article>
            <article>
              <span>02 / MOTION</span>
              <h3>GOOGLE FLOW / VEO</h3>
              <p>
                Image-to-video prompts add camera energy, slow motion, rain and
                crowd atmosphere.
              </p>
            </article>
            <article>
              <span>03 / SOUND</span>
              <h3>FLOW MUSIC</h3>
              <p>
                A 130 BPM, 40-second soundtrack follows the film from tense
                pulse to final bass hits.
              </p>
            </article>
          </div>

          <div className="asset-explorer">
            <div className="explorer-header">
              <div>
                <span className="eyebrow">ASSET & PROMPT EXPLORER</span>
                <h3>FROM FRAME TO FILM.</h3>
              </div>
              <div className="segmented" role="group" aria-label="Asset type">
                <button
                  className={assetKind === "scenes" ? "active" : ""}
                  onClick={() => {
                    setAssetKind("scenes");
                    setAssetIndex(0);
                  }}
                >
                  SCENES / 07
                </button>
                <button
                  className={assetKind === "portraits" ? "active" : ""}
                  onClick={() => {
                    setAssetKind("portraits");
                    setAssetIndex(0);
                  }}
                >
                  PORTRAITS / 02
                </button>
              </div>
            </div>
            <div className="asset-picker">
              {(assetKind === "scenes" ? scenes : portraits).map(
                (asset, index) => (
                  <button
                    key={asset.id}
                    className={index === assetIndex ? "selected" : ""}
                    onClick={() => setAssetIndex(index)}
                  >
                    {asset.id} <span>{asset.title}</span>
                  </button>
                ),
              )}
            </div>
            {assetKind === "scenes" ? (
              <div className="asset-detail">
                <figure>
                  <img
                    src={`/assets/keyframes/${selectedScene.image}`}
                    alt={`${selectedScene.title} generated keyframe`}
                    loading="lazy"
                  />
                  <figcaption>01 / KEYFRAME · PNG</figcaption>
                </figure>
                <figure>
                  <video
                    key={selectedScene.video}
                    src={`/assets/video/${selectedScene.video}`}
                    poster={`/assets/keyframes/${selectedScene.image}`}
                    controls
                    muted
                    playsInline
                    preload="none"
                  />
                  <figcaption>02 / MOTION CLIP · MP4</figcaption>
                </figure>
                <div className="prompt-stack">
                  <div>
                    <div className="prompt-title">
                      IMAGE PROMPT{" "}
                      <button
                        onClick={() =>
                          copy(
                            `${selectedScene.imagePrompt.replace("[STYLE LOCK]", styleLock)}`,
                            "Image prompt",
                          )
                        }
                      >
                        COPY ↗
                      </button>
                    </div>
                    <pre>
                      {selectedScene.imagePrompt.replace(
                        "[STYLE LOCK]",
                        styleLock,
                      )}
                    </pre>
                  </div>
                  <div>
                    <div className="prompt-title">
                      MOTION PROMPT{" "}
                      <button
                        onClick={() =>
                          copy(selectedScene.motionPrompt, "Motion prompt")
                        }
                      >
                        COPY ↗
                      </button>
                    </div>
                    <pre>{selectedScene.motionPrompt}</pre>
                  </div>
                </div>
              </div>
            ) : (
              <div className="asset-detail portrait-detail">
                <figure>
                  <img
                    src={`/assets/portraits/${selectedPortrait.image}`}
                    alt={`${selectedPortrait.title} studio portrait`}
                    loading="lazy"
                  />
                  <figcaption>EDITORIAL PORTRAIT · PNG</figcaption>
                </figure>
                <div className="portrait-note">
                  <span className="eyebrow">
                    PORTRAIT / {selectedPortrait.id}
                  </span>
                  <h4>{selectedPortrait.title}</h4>
                  <p>
                    Dark-background portrait designed for the live Remotion
                    templates.
                  </p>
                </div>
                <div className="prompt-stack">
                  <div>
                    <div className="prompt-title">
                      IMAGE PROMPT{" "}
                      <button
                        onClick={() =>
                          copy(selectedPortrait.imagePrompt, "Portrait prompt")
                        }
                      >
                        COPY ↗
                      </button>
                    </div>
                    <pre>{selectedPortrait.imagePrompt}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="studio-section" id="studio">
          <div className="section-wrap">
            <SectionHeading
              number="04"
              kicker="CONTENT AUTOMATION & REMOTION ENGINE"
              title="THE LIVE SYSTEM STUDIO."
            />
            <p className="studio-quote">
              “One creative idea. One visual system. Endless content
              variations.”
            </p>
            <div className="studio-layout">
              <div className="studio-controls">
                <div className="panel-heading">
                  <span>01 / LIVE DATA CONTROLLER</span>
                  <button onClick={() => setData(defaultMatchData)}>
                    RESET DATA ↺
                  </button>
                </div>
                <div className="control-group">
                  <h3>IDENTITY</h3>
                  <div className="field-grid">
                    <Field
                      label="HOME TEAM"
                      value={data.homeTeam}
                      onChange={(value) => update("homeTeam", value)}
                    />
                    <Field
                      label="AWAY TEAM"
                      value={data.awayTeam}
                      onChange={(value) => update("awayTeam", value)}
                    />
                  </div>
                  <div className="accent-control">
                    <span>ACCENT COLOR</span>
                    <div
                      className="accent-swatches"
                      role="group"
                      aria-label="Accent color"
                    >
                      {accentPresets.map((preset) => {
                        const isSelected =
                          data.accentColor.toUpperCase() ===
                          preset.hex.toUpperCase();
                        return (
                          <div
                            key={preset.hex}
                            className={`accent-pill${isSelected ? " active" : ""}`}
                          >
                            <button
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => update("accentColor", preset.hex)}
                            >
                              <i style={{ backgroundColor: preset.hex }} />{" "}
                              {preset.label}
                            </button>
                            {preset.custom && (
                              <button
                                type="button"
                                className="accent-remove"
                                aria-label={`Remove ${preset.hex}`}
                                onClick={() => removeAccentPreset(preset.hex)}
                              >
                                ×
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className="accent-custom-row">
                      <label className="color-picker-wrap">
                        <input
                          type="color"
                          aria-label="Pick custom accent color"
                          value={
                            /^#[0-9A-Fa-f]{6}$/.test(customHex)
                              ? customHex
                              : "#FF4D00"
                          }
                          onChange={(event) =>
                            applyCustomAccent(event.target.value)
                          }
                        />
                        <span
                          className="color-swatch-preview"
                          style={{ backgroundColor: customHex }}
                        />
                      </label>
                      <input
                        type="text"
                        className="accent-hex-input"
                        aria-label="Custom hex color"
                        value={customHex}
                        maxLength={7}
                        placeholder="#FF4D00"
                        onChange={(event) =>
                          applyCustomAccent(event.target.value)
                        }
                      />
                      <button
                        type="button"
                        className="accent-add-btn"
                        onClick={addAccentPreset}
                      >
                        + ADD COLOR
                      </button>
                    </div>
                  </div>
                </div>
                <div className="control-group">
                  <h3>MATCH EVENT</h3>
                  <div className="field-grid">
                    <Field
                      label="SCORER"
                      value={data.scorer}
                      onChange={(value) => update("scorer", value)}
                    />
                    <Field
                      label="MINUTE"
                      value={data.minute}
                      onChange={(value) => update("minute", value)}
                    />
                  </div>
                  <div className="score-editors">
                    {(["scoreBefore", "scoreAfter"] as const).map((key) => (
                      <fieldset key={key}>
                        <legend>
                          {key === "scoreBefore"
                            ? "SCORE BEFORE"
                            : "SCORE AFTER"}
                        </legend>
                        <input
                          type="number"
                          min="0"
                          aria-label={`${key} home`}
                          value={data[key][0]}
                          onChange={(event) =>
                            updateScore(key, 0, event.target.value)
                          }
                        />
                        <span>—</span>
                        <input
                          type="number"
                          min="0"
                          aria-label={`${key} away`}
                          value={data[key][1]}
                          onChange={(event) =>
                            updateScore(key, 1, event.target.value)
                          }
                        />
                      </fieldset>
                    ))}
                  </div>
                </div>
                <div className="control-group">
                  <h3>PLAYER & STATS</h3>
                  <label className="field">
                    <span>PORTRAIT</span>
                    <select
                      value={data.playerImage}
                      onChange={(event) =>
                        update("playerImage", event.target.value)
                      }
                    >
                      <option value="assets/portraits/player-1.png">
                        PLAYER 01 / ACID LIME
                      </option>
                      <option value="assets/portraits/player-2.png">
                        PLAYER 02 / ELECTRIC VIOLET
                      </option>
                    </select>
                  </label>
                  <div className="stat-editors">
                    {data.stats.map((stat, index) => (
                      <div className="stat-editor" key={index}>
                        <span>0{index + 1}</span>
                        <Field
                          label="LABEL"
                          value={stat.label}
                          onChange={(value) =>
                            updateStat(index, "label", value)
                          }
                        />
                        <Field
                          label="VALUE"
                          value={stat.value}
                          onChange={(value) =>
                            updateStat(index, "value", value)
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="json-panel">
                  <div className="prompt-title">
                    <span>
                      LIVE MATCHDATA.JSON{" "}
                      <em
                        className={
                          schemaValid ? "schema-badge valid" : "schema-badge"
                        }
                      >
                        {schemaValid ? "ZOD VALID ✓" : "SCHEMA ERROR"}
                      </em>
                    </span>
                    <button
                      onClick={() =>
                        copy(JSON.stringify(data, null, 2), "JSON")
                      }
                    >
                      COPY ↗
                    </button>
                  </div>
                  <pre>{JSON.stringify(data, null, 2)}</pre>
                </div>
              </div>
              <div className="studio-preview">
                <div className="panel-heading">
                  <span>02 / MULTI-FORMAT LIVE PREVIEW</span>
                  <span>REACT + REMOTION</span>
                </div>
                <div
                  className="format-tabs"
                  role="tablist"
                  aria-label="Preview format"
                >
                  {formats.map((format) => (
                    <button
                      role="tab"
                      aria-selected={activeFormat === format.id}
                      className={activeFormat === format.id ? "active" : ""}
                      key={format.id}
                      onClick={() => {
                        setActiveFormat(format.id);
                        setStudioFrame(0);
                        setStudioPlaying(false);
                      }}
                    >
                      {format.label}
                      <small>{format.ratio}</small>
                    </button>
                  ))}
                </div>
                <div className="preview-stage">
                  <div
                    className="preview-player-wrap"
                    style={{
                      aspectRatio: `${selectedFormat.width} / ${selectedFormat.height}`,
                      maxWidth:
                        selectedFormat.width > selectedFormat.height
                          ? "100%"
                          : selectedFormat.height === 1920
                            ? "min(100%, 340px)"
                            : "min(100%, 450px)",
                    }}
                  >
                    <Player
                      ref={previewRef}
                      key={selectedFormat.id}
                      component={selectedFormat.component}
                      inputProps={data}
                      durationInFrames={selectedFormat.duration}
                      compositionWidth={selectedFormat.width}
                      compositionHeight={selectedFormat.height}
                      fps={30}
                      playbackRate={playbackRate}
                      controls
                      loop
                      style={{ width: "100%", height: "100%" }}
                      className="preview-player"
                    />
                  </div>
                </div>
                <div className="studio-timeline" aria-label="Mini Remotion Studio timeline">
                  <div className="studio-transport">
                    <div className="transport-buttons">
                      <button
                        type="button"
                        onClick={() => previewRef.current?.toggle()}
                        aria-label={studioPlaying ? "Pause preview" : "Play preview"}
                        className="transport-play"
                      >
                        {studioPlaying ? "❚❚ PAUSE" : "▶ PLAY"}
                      </button>
                      <button
                        type="button"
                        onClick={() => stepStudioFrame(-1)}
                        aria-label="Previous frame"
                      >
                        −1F
                      </button>
                      <button
                        type="button"
                        onClick={() => stepStudioFrame(1)}
                        aria-label="Next frame"
                      >
                        +1F
                      </button>
                      <button
                        type="button"
                        onClick={() => seekStudio(0)}
                        aria-label="Jump to start"
                      >
                        ↺ 00
                      </button>
                    </div>
                    <div className="transport-readout">
                      <strong>{formatTimecode(studioFrame)}</strong>
                      <span>
                        FRAME {String(studioFrame).padStart(3, "0")} /{" "}
                        {selectedFormat.duration}
                      </span>
                      <span className="transport-meta">
                        {selectedFormat.width}×{selectedFormat.height} · 30FPS
                      </span>
                    </div>
                    <div className="speed-pills" role="group" aria-label="Playback speed">
                      {[0.5, 1, 2].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          className={playbackRate === rate ? "active" : ""}
                          onClick={() => setPlaybackRate(rate)}
                        >
                          {rate}×
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="timeline-track-wrap">
                    <input
                      type="range"
                      min={0}
                      max={selectedFormat.duration - 1}
                      value={Math.min(studioFrame, selectedFormat.duration - 1)}
                      onChange={(event) => seekStudio(Number(event.target.value))}
                      aria-label="Scrub timeline frame"
                      className="timeline-scrubber"
                    />
                    <div className="timeline-segments">
                      {selectedFormat.segments.map((segment) => {
                        const widthPct =
                          ((segment.to - segment.from) /
                            selectedFormat.duration) *
                          100;
                        const isActive =
                          studioFrame >= segment.from &&
                          studioFrame < segment.to;
                        return (
                          <button
                            key={`${selectedFormat.id}-${segment.label}`}
                            type="button"
                            style={{ width: `${widthPct}%` }}
                            className={`timeline-seg${segment.accent ? " is-accent" : ""}${isActive ? " is-active" : ""}`}
                            onClick={() => seekStudio(segment.from)}
                            title={`${segment.label} (frame ${segment.from}–${segment.to})`}
                          >
                            <span>{segment.label}</span>
                          </button>
                        );
                      })}
                      <div
                        className="timeline-playhead"
                        style={{
                          left: `${(studioFrame / Math.max(1, selectedFormat.duration - 1)) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="preview-note">
                  <span>
                    {selectedFormat.label.toUpperCase()} /{" "}
                    {selectedFormat.ratio}
                  </span>
                  <span>EDIT THE DATA TO CHANGE THE FRAME ↗</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap execution-section" id="formats">
          <SectionHeading
            number="05"
            kicker="SOCIAL-FIRST EXECUTION"
            title="ONE MATCH. EVERY FORMAT."
          />
          <p className="section-lede">
            The same match data feeds every composition. Aspect ratios change;
            the campaign language holds.
          </p>
          <div className="format-matrix">
            <article>
              <span>9:16</span>
              <h3>STORIES IN MOTION</h3>
              <p>
                Hero film, goal ticker and player story for Reels, TikTok and
                Stories.
              </p>
              <small>VERTICAL / 03 FORMATS</small>
            </article>
            <article>
              <span>4:5</span>
              <h3>THE MATCHDAY POSTER</h3>
              <p>A feed-ready editorial card for Instagram and LinkedIn.</p>
              <small>FEED / 01 FORMAT</small>
            </article>
            <article>
              <span>1:1</span>
              <h3>THE RESULT CARD</h3>
              <p>
                A compact full-time graphic made for a decisive score update.
              </p>
              <small>SQUARE / 01 FORMAT</small>
            </article>
            <article>
              <span>16:9</span>
              <h3>THE WIDE SCREEN</h3>
              <p>Campaign presentation for digital screens and pitch rooms.</p>
              <small>WIDESCREEN / 01 FORMAT</small>
            </article>
          </div>
        </section>

        <section className="section-wrap architecture-section" id="system">
          <SectionHeading
            number="06"
            kicker="ARCHITECTURE & SOURCE CODE"
            title="A CAMPAIGN YOU CAN COMPILE."
          />
          <div className="architecture-flow">
            <div>
              <span>01</span>
              <strong>
                NANO BANANA PRO
                <br />+ GOOGLE FLOW
              </strong>
            </div>
            <b>→</b>
            <div>
              <span>02</span>
              <strong>PUBLIC / ASSETS</strong>
            </div>
            <b>→</b>
            <div>
              <span>03</span>
              <strong>
                MATCHDATA.TS
                <br />+ ZOD SCHEMA
              </strong>
            </div>
            <b>→</b>
            <div>
              <span>04</span>
              <strong>
                REMOTION
                <br />
                COMPOSITIONS
              </strong>
            </div>
            <b>→</b>
            <div>
              <span>05</span>
              <strong>
                BATCH CLI
                <br />+ WEB PLAYER
              </strong>
            </div>
          </div>
          <div className="studio-showcase">
            <div className="studio-window">
              <div className="studio-window-bar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="window-title">
                  REMOTION STUDIO · LOCALHOST:3000 / BEYOND-THE-SCORE
                </span>
                <span className="window-tag">
                  {hasStaticAsset(studioWalkthroughPath)
                    ? "WALKTHROUGH · LOOP"
                    : "STUDIO WORKFLOW"}
                </span>
              </div>
              {hasStaticAsset(studioWalkthroughPath) ? (
                <video
                  className="studio-walkthrough-video"
                  src={`/${studioWalkthroughPath}`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              ) : (
                <div className="studio-mockup">
                  <div className="mockup-sidebar">
                    <span className="mockup-label">COMPOSITIONS</span>
                    <ul>
                      <li className="is-selected">HeroFilm-9x16</li>
                      <li>GoalTicker-9x16</li>
                      <li>PlayerOfTheMatch-9x16</li>
                      <li>MatchdayPoster-4x5</li>
                      <li>ScoreGraphic-1x1</li>
                      <li>CasePresentation-16x9</li>
                    </ul>
                  </div>
                  <div className="mockup-canvas">
                    <img
                      src={`/assets/keyframes/${scenes[0].image}`}
                      alt="Remotion Studio canvas preview"
                      loading="lazy"
                    />
                    <div className="mockup-canvas-badge">
                      LIVE VISUAL TIMELINE · 30FPS
                    </div>
                  </div>
                  <div className="mockup-inspector">
                    <span className="mockup-label">ZOD SCHEMA PROPS</span>
                    <div className="mockup-prop">
                      <span>homeTeam</span>
                      <strong>{data.homeTeam}</strong>
                    </div>
                    <div className="mockup-prop">
                      <span>scorer</span>
                      <strong>{data.scorer}</strong>
                    </div>
                    <div className="mockup-prop">
                      <span>accentColor</span>
                      <strong className="accent-val">{data.accentColor}</strong>
                    </div>
                    <div className="mockup-render-btn">
                      ▶ RENDER MP4 · CLI / STUDIO
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="cloud-launch-panel">
              <span className="eyebrow">TRY THE REAL STUDIO</span>
              <h3>LAUNCH IN THE CLOUD.</h3>
              <p>
                Remotion Studio runs as a local dev server with full timeline
                editing, visual layer scrubbing, and MP4 rendering. Spin up an
                isolated cloud workspace in one click—then run{" "}
                <code>npm run studio</code>.
              </p>
              <div className="cloud-actions">
                <a
                  className="button button-lime"
                  href={codespacesUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  OPEN IN CODESPACES <span>↗</span>
                </a>
                <a
                  className="button button-outline"
                  href={stackblitzUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  OPEN IN STACKBLITZ <span>↗</span>
                </a>
              </div>
              <small className="walkthrough-hint">
                Drop a 15–20s screen capture at{" "}
                <code>public/assets/video/studio-walkthrough.mp4</code> to
                replace this preview with a looping Studio walkthrough.
              </small>
            </div>
          </div>
          <div className="architecture-bottom">
            <p>
              The website imports the same React compositions used by Remotion
              Studio. Change a match event in the live controller, or
              batch-render a new film with <code>npx remotion render</code>.
            </p>
            <a
              className="button button-outline"
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              EXPLORE SOURCE CODE <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>BEYOND THE SCORE.</strong>
          <span>EVERY MOMENT. EVERY EMOTION. EVERY GAME.</span>
        </div>
        <a href={repoUrl} target="_blank" rel="noreferrer">
          GITHUB / TOMPat1 ↗
        </a>
        <small>SELF-INITIATED CAMPAIGN CONCEPT · BUILT FOR TILLSAMMANS</small>
      </footer>
    </div>
  );
}
