/* eslint-disable @remotion/warn-native-media-tag -- This file is the public website, where native media is appropriate. */
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Player, type CallbackListener, type PlayerRef } from "@remotion/player";
import type { ComponentType } from "react";
import { HeroFilm40s } from "./compositions/HeroFilm40s";
import { ScoreTicker } from "./components/ScoreTicker";
import { PlayerStory } from "./compositions/PlayerStory";
import { MatchdayCard } from "./compositions/MatchdayCard";
import { ScorePost } from "./compositions/ScorePost";
import { CasePresentation } from "./compositions/CasePresentation";
import {
  LIMITS,
  MatchDataSchema,
  defaultMatchData,
  validateGoalEvent,
  type MatchData,
} from "./data/matchData";
import { colors, contrastRatio } from "./design/tokens";
import { hasStaticAsset } from "./utils/staticAsset";
import {
  translations,
  type FieldKey,
  type Lang,
} from "./i18n/translations";
import { GoalUpdate, QuickDemo } from "./site/QuickDemo";
import { OutputGallery } from "./site/OutputGallery";
import { BeatSyncComparison } from "./site/BeatSyncComparison";
import { StudioWalkthrough } from "./site/StudioWalkthrough";

const repoUrl = "https://github.com/tompat1/beyond-the-score-test-case";
const portfolioUrl = "https://rynell.org";
const codespacesUrl =
  "https://codespaces.new/tompat1/beyond-the-score-test-case?quickstart=1";
const stackblitzUrl =
  "https://stackblitz.com/github/tompat1/beyond-the-score-test-case";
/** Rendered by `npm run render:walkthrough` (StudioWalkthrough-16x10), one file per language. */
const studioWalkthroughPath = "assets/video/studio-walkthrough-en.mp4";
const walkthroughFile = (lang: Lang, ext: "mp4" | "jpg") =>
  `/assets/video/studio-walkthrough-${lang}.${ext}`;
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
    decisions: {
      en: {
        intent: "Open on the individual before the team: one eye, one line of light.",
        beat: "TENSION",
        camera: "Macro push-in, single hard key across the iris.",
        edit: "2.5 s. Opening line IT STARTS HERE. over the shot.",
        sound: "Soundtrack, with the clip’s own Veo audio mixed underneath.",
      },
      sv: {
        intent: "Ögat före laget: en blick, en ljusstrimma.",
        beat: "SPÄNNING",
        camera: "Makro-inzoomning, ett hårt släpljus över iris.",
        edit: "2,5 s. Öppningsraden IT STARTS HERE. över bilden.",
        sound: "Ljudspåret, med klippets egna Veo-ljud mixat under.",
      },
    },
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
    decisions: {
      en: {
        intent: "Make nerves physical: taped hands, cold breath.",
        beat: "TENSION",
        camera: "Tight waist-level close-up, handheld breathing.",
        edit: "2.5 s, no type. The image carries the beat.",
        sound: "Soundtrack, with the clip’s own Veo audio mixed underneath.",
      },
      sv: {
        intent: "Gör nerverna fysiska: tejpade händer, kall andedräkt.",
        beat: "SPÄNNING",
        camera: "Tät närbild i midjehöjd, andande handkamera.",
        edit: "2,5 s, ingen text. Bilden bär ögonblicket.",
        sound: "Ljudspåret, med klippets egna Veo-ljud mixat under.",
      },
    },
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
    decisions: {
      en: {
        intent: "Break the stillness: from waiting to speed.",
        beat: "ACCELERATION",
        camera: "Ultra-low tracking shot with a speed ramp.",
        edit: "2.5 s. EVERY SPRINT. lands on the burst.",
        sound: "Soundtrack, with the clip’s own Veo audio mixed underneath.",
      },
      sv: {
        intent: "Bryt stillheten: från väntan till fart.",
        beat: "ACCELERATION",
        camera: "Ultralåg åkning med fartramp.",
        edit: "2,5 s. EVERY SPRINT. landar på rusningen.",
        sound: "Ljudspåret, med klippets egna Veo-ljud mixat under.",
      },
    },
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
    decisions: {
      en: {
        intent: "Contact and friction right before the goal.",
        beat: "ACCELERATION → IMPACT",
        camera: "Whip-pan into raw handheld shake.",
        edit: "2.5 s, cuts straight into the reactive score graphic.",
        sound: "Soundtrack, with the clip’s own Veo audio mixed underneath.",
      },
      sv: {
        intent: "Kontakt och friktion precis före målet.",
        beat: "ACCELERATION → SMÄLL",
        camera: "Snabb panorering in i rå handkameraskakning.",
        edit: "2,5 s, klipps rakt in i den reaktiva resultatgrafiken.",
        sound: "Ljudspåret, med klippets egna Veo-ljud mixat under.",
      },
    },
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
    decisions: {
      en: {
        intent: "The scorer’s release, right after the score flips.",
        beat: "EUPHORIA",
        camera: "Handheld rush toward the athlete, subtle orbit.",
        edit: "2 s. FEEL EVERY SECOND. on the scream.",
        sound: "Soundtrack, with the clip’s own Veo audio mixed underneath.",
      },
      sv: {
        intent: "Målskyttens förlösning, direkt efter att siffran slår om.",
        beat: "EUFORI",
        camera: "Handkamera som rusar mot spelaren, lätt kretsande.",
        edit: "2 s. FEEL EVERY SECOND. på skriket.",
        sound: "Ljudspåret, med klippets egna Veo-ljud mixat under.",
      },
    },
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
    decisions: {
      en: {
        intent: "Give the other side the same dignity: the silence after the goal.",
        beat: "FRUSTRATION",
        camera: "Slow sideways drift, gaze lowering.",
        edit: "4.6 s. The longest hold in the film, on purpose.",
        sound: "Soundtrack over the quietest clip audio in the cut.",
      },
      sv: {
        intent: "Ge andra sidan samma värdighet: tystnaden efter målet.",
        beat: "FRUSTRATION",
        camera: "Långsam sidledsdrift, blicken sänks.",
        edit: "4,6 s. Filmens längsta tagning, med avsikt.",
        sound: "Ljudspåret över filmens tystaste klippljud.",
      },
    },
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
    decisions: {
      en: {
        intent: "Widen out to the stand: the result belongs to the fans.",
        beat: "RELEASE",
        camera: "Wide over-the-shoulder, handheld shake.",
        edit: "1.5 s, hands over to the player template.",
        sound: "Soundtrack, with the clip’s own Veo audio mixed underneath.",
      },
      sv: {
        intent: "Vidga till läktaren: resultatet tillhör fansen.",
        beat: "FÖRLÖSNING",
        camera: "Bred bild över axeln, skakande handkamera.",
        edit: "1,5 s, lämnar över till spelarmallen.",
        sound: "Ljudspåret, med klippets egna Veo-ljud mixat under.",
      },
    },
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
    id: "goalupdate",
    label: "Goal Update",
    ratio: "4:5",
    duration: 150,
    width: 1080,
    height: 1350,
    component: GoalUpdate,
    segments: [
      { label: "LIVE 1–1", from: 0, to: 30 },
      { label: "GOAL FLIP", from: 30, to: 46, accent: true },
      { label: "HOLD", from: 46, to: 150 },
    ],
  },
  {
    id: "player",
    label: "Player Story",
    ratio: "9:16",
    duration: 90,
    width: 1080,
    height: 1920,
    component: PlayerStory,
    segments: [
      { label: "TITLE + STATS", from: 0, to: 51 },
      { label: "PORTRAIT FADE", from: 51, to: 81, accent: true },
      { label: "HOLD", from: 81, to: 90 },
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
  { name: "CARBON BLACK", hex: colors.carbon },
  { name: "CHALK WHITE", hex: colors.chalk },
  { name: "ACID LIME", hex: colors.lime },
  { name: "ELECTRIC VIOLET", hex: colors.violet },
];

type AccentPreset = {
  label: string;
  hex: string;
  custom?: boolean;
};

const initialAccentPresets: AccentPreset[] = [
  { label: "ACID LIME", hex: colors.lime },
  { label: "ELECTRIC VIOLET", hex: colors.violet },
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
  id,
  label,
  value,
  onChange,
  error,
  maxLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  maxLength?: number;
}) {
  const errorId = `${id}-error`;
  return (
    <label className={`field${error ? " has-error" : ""}`} htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        value={value}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <small className="field-error" id={errorId}>
          {error}
        </small>
      )}
    </label>
  );
}

/** Maps a schema issue path to the translated field hint. */
const fieldKeyFor = (path: PropertyKey[]): FieldKey | null => {
  const [head, , leaf] = path;
  if (head === "scoreBefore" || head === "scoreAfter") return "score";
  if (head === "stats") return leaf === "value" ? "statValue" : "statLabel";
  if (
    head === "homeTeam" ||
    head === "awayTeam" ||
    head === "scorer" ||
    head === "minute" ||
    head === "minuteBefore" ||
    head === "accentColor"
  )
    return head;
  return null;
};

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return window.localStorage.getItem("beyond-lang") === "sv" ? "sv" : "en";
    } catch {
      return "en";
    }
  });
  const t = translations[lang];
  const [data, setData] = useState<MatchData>(defaultMatchData);
  const [activeFormat, setActiveFormat] = useState("goal");
  const [assetKind, setAssetKind] = useState<"scenes" | "portraits">("scenes");
  const [assetIndex, setAssetIndex] = useState(0);
  const [copied, setCopied] = useState("");
  const [accentPresets, setAccentPresets] =
    useState<AccentPreset[]>(initialAccentPresets);
  const [customHex, setCustomHex] = useState<string>(colors.orange);
  const [studioFrame, setStudioFrame] = useState(0);
  const [studioPlaying, setStudioPlaying] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const heroRef = useRef<PlayerRef>(null);
  const previewRef = useRef<PlayerRef>(null);
  const lastValidRef = useRef<MatchData>(defaultMatchData);
  const selectedFormat =
    formats.find((format) => format.id === activeFormat) ?? formats[1];
  const selectedScene = scenes[assetIndex] ?? scenes[0];
  const selectedPortrait = portraits[assetIndex] ?? portraits[0];

  // One canonical MatchData state feeds every player. While the editor holds
  // invalid intermediate input, the players keep the last valid version.
  const validation = useMemo(() => MatchDataSchema.safeParse(data), [data]);
  const schemaValid = validation.success;
  const previewData = useMemo(() => {
    if (validation.success) lastValidRef.current = validation.data;
    return lastValidRef.current;
  }, [validation]);
  const fieldErrors = useMemo(() => {
    const errors: Partial<Record<string, string>> = {};
    if (validation.success) return errors;
    for (const issue of validation.error.issues) {
      const key = fieldKeyFor(issue.path);
      if (!key) continue;
      errors[issue.path.join(".")] = t.studio.errors[key];
    }
    return errors;
  }, [validation, t]);
  const goalIssue = validateGoalEvent(data);
  const accentContrast = contrastRatio(previewData.accentColor, colors.carbon);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("beyond-lang", lang);
    } catch {
      // ignore storage restrictions
    }
  }, [lang]);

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

  const watchFilm = () => {
    document
      .getElementById("film")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
    // Called inside the click handler so the browser allows sound.
    heroRef.current?.play();
  };

  const watchWalkthrough = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("walkthrough")
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    // An explicit click, so play even with reduced motion (it never autoplays
    // then), and with the voiceover on: browsers allow sound after a click.
    const video = document.querySelector<HTMLVideoElement>(
      ".studio-walkthrough-video",
    );
    if (video) {
      video.muted = false;
      video.currentTime = 0;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  };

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

  const update = <K extends keyof MatchData>(key: K, value: MatchData[K]) => {
    setData((current) => ({ ...current, [key]: value }));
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
      update("accentColor", colors.lime);
    }
  };

  const setDemoAccent = (hex: string) => {
    update("accentColor", hex);
    if (
      !accentPresets.some((p) => p.hex.toUpperCase() === hex.toUpperCase())
    ) {
      setAccentPresets((current) => [
        ...current,
        { label: hex, hex, custom: true },
      ]);
    }
  };

  const openEditor = () => {
    setActiveFormat("goal");
    setStudioFrame(0);
    setStudioPlaying(false);
    document
      .getElementById("studio")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /**
   * Scores keep the raw number while typing so invalid input (empty, 1.5, -1)
   * is reported by the schema instead of being silently rewritten.
   */
  const updateScore = (
    key: "scoreBefore" | "scoreAfter",
    side: 0 | 1,
    value: string,
  ) => {
    const parsed = value.trim() === "" ? Number.NaN : Number(value);
    setData((current) => {
      const score: [number, number] = [...current[key]];
      score[side] = parsed;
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

  const sceneDecisions = selectedScene.decisions[lang];

  return (
    <div
      className="site-shell"
      style={
        {
          "--live-accent": previewData.accentColor,
          "--live-accent-ink": isLightHex(previewData.accentColor)
            ? colors.carbon
            : colors.chalk,
        } as React.CSSProperties
      }
    >
      <a className="skip-link" href="#main">
        {t.skipToContent}
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={t.backToTopAria}>
          <span className="wordmark-mark">B/S</span>
          <span>BEYOND THE SCORE</span>
        </a>
        <nav aria-label={t.navAria}>
          <a href="#concept">{t.nav.concept}</a>
          <a href="#outputs">{t.nav.outputs}</a>
          <a href="#assets">{t.nav.assets}</a>
          <a href="#demo">{t.nav.studio}</a>
          <a href="#beat-sync">{t.nav.beatSync}</a>
          <a href="#system">{t.nav.system}</a>
        </nav>
        <div className="header-actions">
          <div className="lang-switcher" role="group" aria-label={t.langAria}>
            <button
              type="button"
              lang="en"
              aria-pressed={lang === "en"}
              className={lang === "en" ? "active" : ""}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              lang="sv"
              aria-pressed={lang === "sv"}
              className={lang === "sv" ? "active" : ""}
              onClick={() => setLang("sv")}
            >
              SV
            </button>
          </div>
          <a
            className="header-source"
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            {t.nav.source}
          </a>
        </div>
      </header>

      <main id="main">
        <section
          className="hero section-wrap"
          id="top"
          aria-labelledby="hero-title"
        >
          <div className="hero-copy">
            <div className="eyebrow">
              <span>{t.hero.eyebrowNum}</span> / {t.hero.eyebrowText}
            </div>
            <h1 id="hero-title">
              BEYOND
              <br />
              THE <em>SCORE.</em>
            </h1>
            <p className="hero-tagline">{t.hero.tagline}</p>
            <p className="hero-intro">{t.hero.intro}</p>
            <p className="hero-system">{t.hero.introSystem}</p>
            <div className="hero-credit">
              <span>{t.hero.authorLabel}</span>
              <strong>{t.hero.authorName}</strong>
            </div>
            <div className="discipline-tags">
              {t.hero.disciplines.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="hero-actions">
              <button
                type="button"
                className="button button-lime"
                onClick={watchFilm}
              >
                {t.hero.ctaFilm} <span>▶</span>
              </button>
              <a className="button button-outline" href="#demo">
                {t.hero.ctaStudio} <span>↘</span>
              </a>
              {hasStaticAsset(studioWalkthroughPath) && (
                <a
                  className="hero-walkthrough-link"
                  href="#walkthrough"
                  onClick={watchWalkthrough}
                >
                  <span aria-hidden="true">▶</span>
                  {t.hero.ctaWalkthrough}
                  <small>{t.hero.ctaWalkthroughMeta}</small>
                </a>
              )}
            </div>
            <p className="integrity-note">{t.hero.integrity}</p>
          </div>
          <div className="hero-visual" id="film">
            <div className="player-topline">
              <span>{t.hero.filmTopline}</span>
              <span>{t.hero.filmLive}</span>
            </div>
            <div className="hero-player-frame">
              <Player
                ref={heroRef}
                component={HeroFilm40s}
                inputProps={previewData}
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
              <span>{t.hero.filmCaptionLeft}</span>
              <span>{t.hero.filmCaptionRight}</span>
            </div>
          </div>
        </section>

        <section className="section-wrap concept-section" id="concept">
          <SectionHeading
            number="01"
            kicker={t.concept.kicker}
            title={t.concept.title}
          />
          <div className="concept-intro">
            <p>{t.concept.intro}</p>
            <div className="concept-aside">
              <span>{t.concept.ideaLabel}</span>
              <strong>
                {t.concept.ideaLine1}
                <br />
                {t.concept.ideaLine2}
              </strong>
            </div>
          </div>
          <div className="storyboard" aria-label={t.concept.storyboardAria}>
            {chapters.map((chapter, index) => {
              const localized = t.concept.chapters[index] ?? chapter;
              return (
                <button
                  type="button"
                  className="chapter"
                  key={chapter.frame}
                  aria-label={`${t.concept.chapterAria} ${index + 1}: ${localized.title} (${chapter.time} ${t.concept.secUnit})`}
                  onClick={() => {
                    heroRef.current?.seekTo(chapter.frame);
                    document
                      .getElementById("film")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                >
                  <span className="chapter-index">0{index + 1}</span>
                  <span className="chapter-time">
                    {chapter.time} {t.concept.secUnit}
                  </span>
                  <strong>{localized.title}</strong>
                  <small>{localized.detail}</small>
                  <span className="chapter-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <OutputGallery t={t.outputs} sectionNumber="02" />

        <section className="section-wrap art-section" id="art">
          <SectionHeading
            number="03"
            kicker={t.art.kicker}
            title={t.art.title}
          />
          <p className="section-lede">{t.art.lede}</p>
          <div className="art-grid">
            <div className="swatch-panel">
              <h3>{t.art.colorTitle}</h3>
              <div className="swatches">
                {swatches.map((swatch) => (
                  <button
                    type="button"
                    key={swatch.hex}
                    className="swatch"
                    onClick={() => copy(swatch.hex, swatch.hex)}
                    aria-label={`${t.art.copyAria} ${swatch.name} ${swatch.hex}`}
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
                {copied && `${copied} ${t.art.copiedSuffix}`}
              </span>
            </div>
            <div className="type-panel">
              <h3>{t.art.typeTitle}</h3>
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
              <span className="eyebrow">{t.art.portraitsEyebrow}</span>
              <h3>{t.art.portraitsTitle}</h3>
              <p>
                {t.art.portraitsCopyPrefix}
                <code>mixBlendMode: 'lighten'</code>
                {t.art.portraitsCopySuffix}
              </p>
            </div>
            {portraits.map((portrait) => (
              <img
                key={portrait.id}
                src={`/assets/portraits/${portrait.image}`}
                alt={`${portrait.title} — ${t.pipeline.aiLabel}`}
                loading="lazy"
              />
            ))}
          </div>
        </section>

        <section className="section-wrap pipeline-section" id="assets">
          <SectionHeading
            number="04"
            kicker={t.pipeline.kicker}
            title={t.pipeline.title}
          />
          <p className="section-lede">{t.pipeline.lede}</p>
          <div className="pipeline-steps">
            {t.pipeline.steps.map((step) => (
              <article key={step.tag}>
                <span>{step.tag}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>

          <div className="asset-explorer">
            <div className="explorer-header">
              <div>
                <span className="eyebrow">{t.pipeline.explorerEyebrow}</span>
                <h3>{t.pipeline.explorerTitle}</h3>
              </div>
              <div
                className="segmented"
                role="group"
                aria-label={t.pipeline.assetTypeAria}
              >
                <button
                  type="button"
                  aria-pressed={assetKind === "scenes"}
                  className={assetKind === "scenes" ? "active" : ""}
                  onClick={() => {
                    setAssetKind("scenes");
                    setAssetIndex(0);
                  }}
                >
                  {t.pipeline.scenesTab}
                </button>
                <button
                  type="button"
                  aria-pressed={assetKind === "portraits"}
                  className={assetKind === "portraits" ? "active" : ""}
                  onClick={() => {
                    setAssetKind("portraits");
                    setAssetIndex(0);
                  }}
                >
                  {t.pipeline.portraitsTab}
                </button>
              </div>
            </div>
            <div className="asset-picker">
              {(assetKind === "scenes" ? scenes : portraits).map(
                (asset, index) => (
                  <button
                    type="button"
                    key={asset.id}
                    aria-pressed={index === assetIndex}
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
                    alt={`${selectedScene.title} — ${t.pipeline.aiLabel} keyframe`}
                    loading="lazy"
                  />
                  <figcaption>
                    {t.pipeline.keyframeCaption}{" "}
                    <span className="ai-tag">{t.pipeline.aiLabel}</span>
                  </figcaption>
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
                    aria-label={`${selectedScene.title} — ${t.pipeline.motionCaption}`}
                  />
                  <figcaption>
                    {t.pipeline.motionCaption}{" "}
                    <span className="ai-tag">{t.pipeline.aiLabel}</span>
                  </figcaption>
                </figure>
                <div className="prompt-stack">
                  <div className="decisions-panel">
                    <div className="prompt-title">
                      <span>
                        {t.pipeline.decisionsTitle} / {selectedScene.id}
                      </span>
                    </div>
                    <dl>
                      {(
                        ["intent", "beat", "camera", "edit", "sound"] as const
                      ).map((key) => (
                        <div key={key}>
                          <dt>{t.pipeline.decisionLabels[key]}</dt>
                          <dd>{sceneDecisions[key]}</dd>
                        </div>
                      ))}
                      <div>
                        <dt>{t.pipeline.styleLockLabel}</dt>
                        <dd>35mm Kodak Vision3 500T · #0B0B0D · lime / violet rim light</dd>
                      </div>
                    </dl>
                  </div>
                  <div>
                    <div className="prompt-title">
                      {t.pipeline.imagePrompt}{" "}
                      <button
                        type="button"
                        onClick={() =>
                          copy(
                            `${selectedScene.imagePrompt.replace("[STYLE LOCK]", styleLock)}`,
                            t.pipeline.imagePrompt,
                          )
                        }
                      >
                        {t.pipeline.copyBtn}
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
                      {t.pipeline.motionPrompt}{" "}
                      <button
                        type="button"
                        onClick={() =>
                          copy(
                            selectedScene.motionPrompt,
                            t.pipeline.motionPrompt,
                          )
                        }
                      >
                        {t.pipeline.copyBtn}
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
                    alt={`${selectedPortrait.title} — ${t.pipeline.aiLabel} portrait`}
                    loading="lazy"
                  />
                  <figcaption>
                    {t.pipeline.portraitCaption}{" "}
                    <span className="ai-tag">{t.pipeline.aiLabel}</span>
                  </figcaption>
                </figure>
                <div className="portrait-note">
                  <span className="eyebrow">
                    {t.pipeline.portraitPrefix} / {selectedPortrait.id}
                  </span>
                  <h4>{selectedPortrait.title}</h4>
                  <p>{t.pipeline.portraitNote}</p>
                </div>
                <div className="prompt-stack">
                  <div>
                    <div className="prompt-title">
                      {t.pipeline.imagePrompt}{" "}
                      <button
                        type="button"
                        onClick={() =>
                          copy(
                            selectedPortrait.imagePrompt,
                            t.pipeline.imagePrompt,
                          )
                        }
                      >
                        {t.pipeline.copyBtn}
                      </button>
                    </div>
                    <pre>{selectedPortrait.imagePrompt}</pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <QuickDemo
          data={previewData}
          dataIsValid={schemaValid}
          t={t.demo}
          onAccent={setDemoAccent}
          onOpenEditor={openEditor}
        />

        <section className="studio-section" id="studio">
          <div className="section-wrap">
            <SectionHeading
              number="06"
              kicker={t.studio.kicker}
              title={t.studio.title}
            />
            <p className="studio-quote">{t.studio.quote}</p>
            <div className="studio-layout">
              <div className="studio-controls">
                <div className="panel-heading">
                  <span>{t.studio.controllerTitle}</span>
                  <button type="button" onClick={() => setData(defaultMatchData)}>
                    {t.studio.resetBtn}
                  </button>
                </div>
                <p className="simulated-badge studio-badge">
                  {t.studio.simulatedBadge}
                </p>
                <div className="control-group">
                  <h3>{t.studio.identity}</h3>
                  <div className="field-grid">
                    <Field
                      id="field-home"
                      label={t.studio.homeTeam}
                      value={data.homeTeam}
                      maxLength={LIMITS.team + 8}
                      error={fieldErrors.homeTeam}
                      onChange={(value) => update("homeTeam", value)}
                    />
                    <Field
                      id="field-away"
                      label={t.studio.awayTeam}
                      value={data.awayTeam}
                      maxLength={LIMITS.team + 8}
                      error={fieldErrors.awayTeam}
                      onChange={(value) => update("awayTeam", value)}
                    />
                  </div>
                  <div className="accent-control">
                    <span id="accent-label">{t.studio.accentColor}</span>
                    <div
                      className="accent-swatches"
                      role="group"
                      aria-labelledby="accent-label"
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
                                aria-label={`${t.studio.removeColorAria} ${preset.hex}`}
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
                          aria-label={t.studio.pickColorAria}
                          value={
                            /^#[0-9A-Fa-f]{6}$/.test(customHex)
                              ? customHex
                              : colors.orange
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
                        aria-label={t.studio.hexAria}
                        value={customHex}
                        maxLength={7}
                        placeholder={colors.orange}
                        onChange={(event) =>
                          applyCustomAccent(event.target.value)
                        }
                      />
                      <button
                        type="button"
                        className="accent-add-btn"
                        onClick={addAccentPreset}
                      >
                        {t.studio.addColor}
                      </button>
                    </div>
                    {accentContrast < 3 && (
                      <p className="field-warning" role="status">
                        {t.studio.lowContrast(accentContrast.toFixed(2))}
                      </p>
                    )}
                  </div>
                </div>
                <div className="control-group">
                  <h3>{t.studio.matchEvent}</h3>
                  <div className="field-grid">
                    <Field
                      id="field-scorer"
                      label={t.studio.scorer}
                      value={data.scorer}
                      maxLength={LIMITS.scorer + 8}
                      error={fieldErrors.scorer}
                      onChange={(value) => update("scorer", value)}
                    />
                    <Field
                      id="field-minute-before"
                      label={t.studio.minuteBefore}
                      value={data.minuteBefore ?? ""}
                      maxLength={8}
                      error={fieldErrors.minuteBefore}
                      onChange={(value) =>
                        update("minuteBefore", value === "" ? undefined : value)
                      }
                    />
                    <Field
                      id="field-minute"
                      label={t.studio.minute}
                      value={data.minute}
                      maxLength={8}
                      error={fieldErrors.minute}
                      onChange={(value) => update("minute", value)}
                    />
                  </div>
                  <div className="score-editors">
                    {(["scoreBefore", "scoreAfter"] as const).map((key) => {
                      const legend =
                        key === "scoreBefore"
                          ? t.studio.scoreBefore
                          : t.studio.scoreAfter;
                      const error =
                        fieldErrors[`${key}.0`] ?? fieldErrors[`${key}.1`];
                      return (
                        <fieldset
                          key={key}
                          className={error ? "has-error" : ""}
                          aria-describedby={error ? `${key}-error` : undefined}
                        >
                          <legend>{legend}</legend>
                          <div className="score-inputs">
                            {([0, 1] as const).map((side) => (
                              <Fragment key={side}>
                                {side === 1 && <span aria-hidden="true">—</span>}
                                <input
                                  type="number"
                                  inputMode="numeric"
                                  min="0"
                                  max={LIMITS.maxScore}
                                  step="1"
                                  aria-label={`${legend} ${side === 0 ? t.studio.homeScoreAria : t.studio.awayScoreAria}`}
                                  aria-invalid={Boolean(
                                    fieldErrors[`${key}.${side}`],
                                  )}
                                  value={
                                    Number.isNaN(data[key][side])
                                      ? ""
                                      : data[key][side]
                                  }
                                  onChange={(event) =>
                                    updateScore(key, side, event.target.value)
                                  }
                                />
                              </Fragment>
                            ))}
                          </div>
                          {error && (
                            <small className="field-error" id={`${key}-error`}>
                              {error}
                            </small>
                          )}
                        </fieldset>
                      );
                    })}
                  </div>
                  {schemaValid && goalIssue && (
                    <p className="field-warning" role="status">
                      {t.studio.goalIssue[goalIssue]}
                    </p>
                  )}
                </div>
                <div className="control-group">
                  <h3>{t.studio.playerStats}</h3>
                  <label className="field" htmlFor="field-portrait">
                    <span>{t.studio.portrait}</span>
                    <select
                      id="field-portrait"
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
                        <span aria-hidden="true">0{index + 1}</span>
                        <Field
                          id={`field-stat-${index}-label`}
                          label={`${t.studio.statLabel} 0${index + 1}`}
                          value={stat.label}
                          maxLength={LIMITS.statLabel + 8}
                          error={fieldErrors[`stats.${index}.label`]}
                          onChange={(value) =>
                            updateStat(index, "label", value)
                          }
                        />
                        <Field
                          id={`field-stat-${index}-value`}
                          label={`${t.studio.statValue} 0${index + 1}`}
                          value={stat.value}
                          maxLength={LIMITS.statValue + 8}
                          error={fieldErrors[`stats.${index}.value`]}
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
                      MATCHDATA.JSON{" "}
                      <em
                        className={
                          schemaValid ? "schema-badge valid" : "schema-badge"
                        }
                        role="status"
                      >
                        {schemaValid ? t.studio.zodValid : t.studio.zodError}
                      </em>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copy(JSON.stringify(data, null, 2), "JSON")
                      }
                    >
                      {t.pipeline.copyBtn}
                    </button>
                  </div>
                  {!schemaValid && (
                    <p className="json-note">{t.studio.lastValidNote}</p>
                  )}
                  <pre>{JSON.stringify(data, null, 2)}</pre>
                </div>
              </div>
              <div className="studio-preview">
                <div className="panel-heading">
                  <span>{t.studio.previewTitle}</span>
                  <span>REACT + REMOTION</span>
                </div>
                <div
                  className="format-tabs"
                  role="tablist"
                  aria-label={t.studio.formatAria}
                >
                  {formats.map((format) => (
                    <button
                      type="button"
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
                      inputProps={previewData}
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
                <div className="studio-timeline" aria-label={t.studio.timelineAria}>
                  <div className="studio-transport">
                    <div className="transport-buttons">
                      <button
                        type="button"
                        onClick={() => previewRef.current?.toggle()}
                        aria-label={
                          studioPlaying ? t.studio.pauseAria : t.studio.playAria
                        }
                        className="transport-play"
                      >
                        {studioPlaying ? t.studio.pause : t.studio.play}
                      </button>
                      <button
                        type="button"
                        onClick={() => stepStudioFrame(-1)}
                        aria-label={t.studio.prevFrameAria}
                      >
                        −1F
                      </button>
                      <button
                        type="button"
                        onClick={() => stepStudioFrame(1)}
                        aria-label={t.studio.nextFrameAria}
                      >
                        +1F
                      </button>
                      <button
                        type="button"
                        onClick={() => seekStudio(0)}
                        aria-label={t.studio.startAria}
                      >
                        ↺ 00
                      </button>
                    </div>
                    <div className="transport-readout">
                      <strong>{formatTimecode(studioFrame)}</strong>
                      <span>
                        {t.studio.frameLabel}{" "}
                        {String(studioFrame).padStart(3, "0")} /{" "}
                        {selectedFormat.duration}
                      </span>
                      <span className="transport-meta">
                        {selectedFormat.width}×{selectedFormat.height} · 30FPS
                      </span>
                    </div>
                    <div
                      className="speed-pills"
                      role="group"
                      aria-label={t.studio.speedAria}
                    >
                      {[0.5, 1, 2].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          aria-pressed={playbackRate === rate}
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
                      aria-label={t.studio.scrubAria}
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
                  <span>{t.studio.previewHint}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <BeatSyncComparison t={t.beatSync} sectionNumber="07" />

        <section className="section-wrap architecture-section" id="system">
          <SectionHeading
            number="08"
            kicker={t.system.kicker}
            title={t.system.title}
          />
          <div className="architecture-flow">
            <div>
              <span>01</span>
              <strong>
                NANO BANANA PRO
                <br />+ GOOGLE FLOW
              </strong>
            </div>
            <b aria-hidden="true">→</b>
            <div>
              <span>02</span>
              <strong>PUBLIC / ASSETS</strong>
            </div>
            <b aria-hidden="true">→</b>
            <div>
              <span>03</span>
              <strong>
                MATCHDATA.TS
                <br />+ ZOD SCHEMA
              </strong>
            </div>
            <b aria-hidden="true">→</b>
            <div>
              <span>04</span>
              <strong>
                REMOTION
                <br />
                COMPOSITIONS
              </strong>
            </div>
            <b aria-hidden="true">→</b>
            <div>
              <span>05</span>
              <strong>
                BATCH CLI
                <br />+ WEB PLAYER
              </strong>
            </div>
          </div>
          <div className="studio-showcase">
            <div className="studio-window" id="walkthrough">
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
                    ? t.system.walkthroughLoop
                    : t.system.illustrative}
                </span>
              </div>
              {hasStaticAsset(studioWalkthroughPath) ? (
                <StudioWalkthrough
                  key={lang}
                  src={walkthroughFile(lang, "mp4")}
                  poster={walkthroughFile(lang, "jpg")}
                  label={t.system.walkthroughAria}
                />
              ) : (
                <div
                  className="studio-mockup"
                  role="img"
                  aria-label={t.system.illustrative}
                >
                  <div className="mockup-sidebar">
                    <span className="mockup-label">
                      {t.system.compositionsLabel}
                    </span>
                    <ul>
                      <li className="is-selected">HeroFilm-9x16</li>
                      <li>GoalTicker-9x16</li>
                      <li>GoalUpdate-4x5</li>
                      <li>PlayerOfTheMatch-9x16</li>
                      <li>MatchdayPoster-4x5</li>
                      <li>ScoreGraphic-1x1</li>
                      <li>CasePresentation-16x9</li>
                    </ul>
                  </div>
                  <div className="mockup-canvas">
                    <img
                      src={`/assets/keyframes/${scenes[0].image}`}
                      alt=""
                      loading="lazy"
                    />
                    <div className="mockup-canvas-badge">
                      {t.system.canvasBadge}
                    </div>
                  </div>
                  <div className="mockup-inspector">
                    <span className="mockup-label">
                      {t.system.zodPropsLabel}
                    </span>
                    <div className="mockup-prop">
                      <span>homeTeam</span>
                      <strong>{previewData.homeTeam}</strong>
                    </div>
                    <div className="mockup-prop">
                      <span>scorer</span>
                      <strong>{previewData.scorer}</strong>
                    </div>
                    <div className="mockup-prop">
                      <span>accentColor</span>
                      <strong className="accent-val">
                        {previewData.accentColor}
                      </strong>
                    </div>
                    <div className="mockup-render-btn">
                      {t.system.renderBtn}
                    </div>
                  </div>
                </div>
              )}
              {hasStaticAsset(studioWalkthroughPath) && (
                <p className="studio-walkthrough-caption">
                  {t.system.walkthroughCaption}
                </p>
              )}
            </div>
            <div className="cloud-launch-panel">
              <span className="eyebrow">{t.system.cloudEyebrow}</span>
              <h3>{t.system.cloudTitle}</h3>
              <p>
                {t.system.cloudBodyPrefix}
                <code>npm run studio</code>
                {t.system.cloudBodySuffix}
              </p>
              <div className="cloud-actions">
                <a
                  className="button button-lime"
                  href={codespacesUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.system.openCodespaces} <span>↗</span>
                </a>
                <a
                  className="button button-outline"
                  href={stackblitzUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.system.openStackblitz} <span>↗</span>
                </a>
              </div>
            </div>
          </div>
          <div className="architecture-bottom">
            <p>
              {t.system.bottomTextPrefix}
              <code>npx remotion render</code>
              {t.system.bottomTextSuffix}
            </p>
            <a
              className="button button-outline"
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              {t.system.exploreSource} <span>↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <strong>BEYOND THE SCORE.</strong>
          <span>{t.footer.tagline}</span>
        </div>
        <div className="footer-contact">
          <span>{t.footer.createdBy}</span>
          <strong>{t.footer.name}</strong>
          <p>{t.footer.role}</p>
          <div className="footer-links">
            <a href={portfolioUrl} target="_blank" rel="noreferrer">
              {t.footer.portfolio}
            </a>
            <a href={repoUrl} target="_blank" rel="noreferrer">
              {t.footer.github}
            </a>
          </div>
        </div>
        <small>{t.footer.credit}</small>
      </footer>
    </div>
  );
}
