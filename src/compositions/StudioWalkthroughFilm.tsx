import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { colors, fonts } from "../design/tokens";
import voiceoverTiming from "../data/walkthroughVoiceover.json";

type VoiceoverLine = {
  line: number;
  src: string;
  start: number;
  duration: number;
};
const VOICEOVER = voiceoverTiming as Partial<
  Record<"en" | "sv", { lines: VoiceoverLine[] }>
>;

/**
 * "How it works": the real Remotion Studio screen recording with chapter
 * titles and callouts on top. All coordinates are in the recording's own
 * 1440×900 pixel space; all times are seconds into the recording
 * (public/assets/video/source/studio-walkthrough-raw.mp4).
 * The voiceover script in docs/walkthrough/VOICEOVER.md follows these chapters.
 */
export const StudioWalkthroughSchema = z.object({
  lang: z.enum(["en", "sv"]),
  /**
   * Play the generated voiceover (npm run voiceover), placed line by line
   * from src/data/walkthroughVoiceover.json.
   */
  voiceover: z.boolean().optional(),
});
export type StudioWalkthroughProps = z.infer<typeof StudioWalkthroughSchema>;

const FPS = 30;
const RAW_SRC = "assets/video/source/studio-walkthrough-raw.mp4";
const LAST_FRAME_SRC = "assets/video/source/studio-walkthrough-last.jpg";
/** Length of the raw recording. */
const RECORDING_FRAMES = 1150;
/** Freeze on the render dialog, then the end card. */
const HOLD_FRAMES = 60;
const END_CARD_FRAMES = 150;
export const WALKTHROUGH_DURATION =
  RECORDING_FRAMES + HOLD_FRAMES + END_CARD_FRAMES;

/** +2 dB on the ElevenLabs clips (speech averages about −22 dBFS; peaks stay under −1.5 dBFS). */
const VO_GAIN = 1.26;

const f = (seconds: number) => Math.round(seconds * FPS);

type Copy = {
  kicker: string;
  chapters: { title: string; sub: string }[];
  formats: string[];
  callouts: {
    props: string;
    goal: string;
    list: string;
    homeTeam: string;
    accent: string;
    sameTemplate: string;
    render: string;
  };
  end: { lines: [string, string, string]; credit: string; source: string };
};

const COPY: Record<"en" | "sv", Copy> = {
  en: {
    kicker: "HOW IT WORKS",
    chapters: [
      {
        title: "One match. One data object.",
        sub: "Teams, score, minute, scorer and accent live in one typed MatchData object.",
      },
      {
        title: "Same data. Every format.",
        sub: "Five of the seven templates read the same match. Nothing is re-typed.",
      },
      {
        title: "Edit the data, not the design.",
        sub: "The preview updates as you type. Long names shrink to fit; Zod checks every field.",
      },
      {
        title: "Render to MP4.",
        sub: "A few seconds per short format on a laptop (3–5 s measured, Apple M3).",
      },
    ],
    formats: [
      "9:16 TICKER",
      "4:5 UPDATE",
      "1:1 FULL TIME",
      "4:5 MATCHDAY",
      "16:9 CASE",
    ],
    callouts: {
      props: "MATCHDATA · TYPED PROPS",
      goal: "GOAL AT FRAME 30",
      list: "7 COMPOSITIONS · 1 SCHEMA",
      homeTeam: "NEW CLUB · LONG NAME",
      accent: "NEW ACCENT",
      sameTemplate: "SAME TEMPLATE · NEW DATA",
      render: "RENDER TO MP4",
    },
    end: {
      lines: ["One idea.", "One schema.", "Every format."],
      credit:
        "BEYOND THE SCORE · BUILT WITH REMOTION + ZOD · FICTIONAL CLUBS AND DATA",
      source: "SOURCE · GITHUB.COM/TOMPAT1/BEYOND-THE-SCORE-TEST-CASE",
    },
  },
  sv: {
    kicker: "SÅ FUNKAR DET",
    chapters: [
      {
        title: "En match. Ett dataobjekt.",
        sub: "Lag, ställning, minut, målskytt och accentfärg ligger i ett typat MatchData-objekt.",
      },
      {
        title: "Samma data. Varje format.",
        sub: "Fem av de sju mallarna läser samma match. Inget skrivs in två gånger.",
      },
      {
        title: "Ändra datan, inte designen.",
        sub: "Förhandsvisningen uppdateras direkt. Långa namn krymps; Zod kontrollerar varje fält.",
      },
      {
        title: "Rendera till MP4.",
        sub: "Några sekunder per kort format på en laptop (3–5 s uppmätt, Apple M3).",
      },
    ],
    formats: [
      "9:16 TICKER",
      "4:5 UPPDATERING",
      "1:1 SLUTRESULTAT",
      "4:5 MATCHDAG",
      "16:9 CASE",
    ],
    callouts: {
      props: "MATCHDATA · TYPADE PROPS",
      goal: "MÅL PÅ BILDRUTA 30",
      list: "7 KOMPOSITIONER · 1 SCHEMA",
      homeTeam: "NY KLUBB · LÅNGT NAMN",
      accent: "NY ACCENT",
      sameTemplate: "SAMMA MALL · NY DATA",
      render: "RENDERA TILL MP4",
    },
    end: {
      lines: ["En idé.", "Ett schema.", "Varje format."],
      credit:
        "BEYOND THE SCORE · BYGGT MED REMOTION + ZOD · FIKTIVA KLUBBAR OCH DATA",
      source: "KÄLLKOD · GITHUB.COM/TOMPAT1/BEYOND-THE-SCORE-TEST-CASE",
    },
  },
};

/** Chapter windows, in recording seconds. The last one runs into the freeze. */
const CHAPTERS = [
  { from: 0.2, to: 6.9 },
  { from: 7.0, to: 26.0 },
  { from: 26.15, to: 37.1 },
  { from: 37.25, to: (RECORDING_FRAMES + HOLD_FRAMES) / FPS },
];

/** When each format in chapter 02 comes on screen (tab change in the recording). */
const FORMAT_TIMES = [0, 7.25, 12.65, 17.09, 21.49];

type Box = { x: number; y: number; w: number; h: number };
type CalloutKey = keyof Copy["callouts"];
const CALLOUTS: {
  key: CalloutKey;
  from: number;
  to: number;
  box: Box;
  side: "left" | "right" | "top" | "bottom";
}[] = [
  {
    key: "props",
    from: 0.4,
    to: 2.15,
    box: { x: 1098, y: 290, w: 336, h: 340 },
    side: "left",
  },
  {
    key: "goal",
    from: 2.3,
    to: 6.6,
    box: { x: 532, y: 65, w: 320, h: 569 },
    side: "right",
  },
  {
    key: "list",
    from: 7.0,
    to: 10.2,
    box: { x: 6, y: 96, w: 274, h: 200 },
    side: "bottom",
  },
  {
    key: "homeTeam",
    from: 26.9,
    to: 29.85,
    box: { x: 1102, y: 365, w: 324, h: 31 },
    side: "left",
  },
  {
    key: "accent",
    from: 30.15,
    to: 32.1,
    box: { x: 1102, y: 337, w: 324, h: 31 },
    side: "left",
  },
  {
    key: "sameTemplate",
    from: 32.25,
    to: 37.0,
    box: { x: 532, y: 65, w: 320, h: 569 },
    side: "right",
  },
  {
    key: "render",
    from: 37.5,
    to: (RECORDING_FRAMES + HOLD_FRAMES) / FPS,
    box: { x: 947, y: 286, w: 140, h: 46 },
    side: "top",
  },
];

/** 0 → 1 → 0 envelope for an element on screen between two frames. */
const useEnvelope = (from: number, to: number, inFrames = 9, outFrames = 7) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - from,
    fps,
    config: { damping: 18, stiffness: 140 },
    durationInFrames: inFrames * 2,
  });
  const exit = interpolate(frame, [to - outFrames, to], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return frame < from || frame > to ? 0 : Math.min(enter, exit);
};

const Callout: React.FC<{
  label: string;
  from: number;
  to: number;
  box: Box;
  side: "left" | "right" | "top" | "bottom";
}> = ({ label, from, to, box, side }) => {
  const v = useEnvelope(f(from), f(to));
  if (v <= 0) return null;
  const pad = 6;
  const tag: React.CSSProperties = {
    position: "absolute",
    padding: "6px 10px",
    background: colors.lime,
    color: colors.carbon,
    fontFamily: fonts.mono,
    fontWeight: 700,
    fontSize: 13,
    letterSpacing: "0.08em",
    whiteSpace: "nowrap",
    boxShadow: "0 6px 24px rgba(0,0,0,0.45)",
  };
  const tagPos: React.CSSProperties =
    side === "left"
      ? {
          right: box.w + pad * 2 + 12,
          top: Math.max(0, box.h / 2 - 15),
          transform: `translateX(${(1 - v) * -14}px)`,
        }
      : side === "bottom"
        ? {
            left: 0,
            top: box.h + pad * 2 + 10,
            transform: `translateY(${(1 - v) * -10}px)`,
          }
        : side === "right"
          ? {
              left: box.w + pad * 2 + 12,
              top: 0,
              transform: `translateX(${(1 - v) * 14}px)`,
            }
          : {
              left: 0,
              bottom: box.h + pad * 2 + 10,
              transform: `translateY(${(1 - v) * 10}px)`,
            };
  return (
    <div
      style={{
        position: "absolute",
        left: box.x - pad,
        top: box.y - pad,
        width: box.w + pad * 2,
        height: box.h + pad * 2,
        opacity: v,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: `2px solid ${colors.lime}`,
          borderRadius: 4,
          boxShadow: `0 0 0 4px rgba(204,255,0,0.12), 0 0 32px rgba(204,255,0,0.18)`,
          transform: `scale(${1.04 - 0.04 * v})`,
        }}
      />
      <div style={{ ...tag, ...tagPos }}>{label}</div>
    </div>
  );
};

const ChapterBand: React.FC<{ index: number; copy: Copy }> = ({
  index,
  copy,
}) => {
  const frame = useCurrentFrame();
  const { from, to } = CHAPTERS[index];
  const v = useEnvelope(f(from), f(to), 10, 8);
  if (v <= 0) return null;
  const chapter = copy.chapters[index];
  const activeFormat =
    index === 1
      ? FORMAT_TIMES.reduce((acc, t, i) => (frame >= f(t) ? i : acc), 0)
      : -1;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 212,
        opacity: v,
        background:
          "linear-gradient(to top, rgba(11,11,13,0.97) 0%, rgba(11,11,13,0.93) 62%, rgba(11,11,13,0) 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          bottom: 30,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: 32,
          transform: `translateY(${(1 - v) * 22}px)`,
        }}
      >
        <div style={{ maxWidth: 820 }}>
          <div
            style={{
              fontFamily: fonts.mono,
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: "0.14em",
              color: colors.lime,
              marginBottom: 10,
            }}
          >
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(CHAPTERS.length).padStart(2, "0")} · {copy.kicker}
          </div>
          <div
            style={{
              fontFamily: fonts.display,
              fontWeight: 900,
              fontSize: 58,
              lineHeight: 0.92,
              textTransform: "uppercase",
              color: colors.chalk,
              letterSpacing: "-0.005em",
            }}
          >
            {chapter.title}
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: fonts.mono,
              fontWeight: 500,
              fontSize: 15,
              lineHeight: 1.45,
              color: "rgba(244,244,240,0.74)",
            }}
          >
            {chapter.sub}
          </div>
        </div>
        {index === 1 && (
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            {copy.formats.map((label, i) => {
              const on = i === activeFormat;
              const done = i < activeFormat;
              return (
                <div
                  key={label}
                  style={{
                    padding: "8px 9px",
                    border: `1px solid ${on ? colors.lime : "rgba(244,244,240,0.22)"}`,
                    background: on ? colors.lime : "transparent",
                    color: on
                      ? colors.carbon
                      : done
                        ? "rgba(244,244,240,0.75)"
                        : "rgba(244,244,240,0.45)",
                    fontFamily: fonts.mono,
                    fontWeight: 700,
                    fontSize: 11,
                    letterSpacing: "0.06em",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const EndCard: React.FC<{ copy: Copy }> = ({ copy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bg = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <Img
        src={staticFile(LAST_FRAME_SRC)}
        style={{
          width: "100%",
          height: "100%",
          filter: `blur(${bg * 10}px) brightness(${1 - bg * 0.72})`,
          transform: `scale(${1 + bg * 0.03})`,
        }}
      />
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 96px" }}>
        <div
          style={{
            fontFamily: fonts.mono,
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: "0.16em",
            color: colors.lime,
            opacity: bg,
            marginBottom: 26,
          }}
        >
          BEYOND THE SCORE · {copy.kicker}
        </div>
        {copy.end.lines.map((line, i) => {
          const s = spring({
            frame: frame - 8 - i * 7,
            fps,
            config: { damping: 17, stiffness: 130 },
          });
          return (
            <div
              key={line}
              style={{
                fontFamily: fonts.display,
                fontWeight: 900,
                fontSize: 128,
                lineHeight: 0.88,
                textTransform: "uppercase",
                color: i === 2 ? colors.lime : colors.chalk,
                opacity: s,
                transform: `translateY(${(1 - s) * 36}px)`,
              }}
            >
              {line}
            </div>
          );
        })}
        <div
          style={{
            marginTop: 34,
            fontFamily: fonts.mono,
            fontWeight: 500,
            fontSize: 15,
            lineHeight: 1.8,
            letterSpacing: "0.06em",
            color: "rgba(244,244,240,0.72)",
            opacity: interpolate(frame, [30, 44], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {copy.end.credit}
          <br />
          {copy.end.source}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const StudioWalkthroughFilm: React.FC<StudioWalkthroughProps> = ({
  lang,
  voiceover,
}) => {
  const copy = COPY[lang];
  return (
    <AbsoluteFill style={{ backgroundColor: colors.carbon }}>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');`}
      </style>
      <Sequence durationInFrames={RECORDING_FRAMES} name="Studio recording">
        <OffthreadVideo src={staticFile(RAW_SRC)} muted />
      </Sequence>
      <Sequence
        from={RECORDING_FRAMES}
        durationInFrames={HOLD_FRAMES}
        name="Hold on render dialog"
      >
        <Img
          src={staticFile(LAST_FRAME_SRC)}
          style={{ width: "100%", height: "100%" }}
        />
      </Sequence>
      <Sequence
        durationInFrames={RECORDING_FRAMES + HOLD_FRAMES}
        name="Callouts"
      >
        <AbsoluteFill>
          {CALLOUTS.map((c) => (
            <Callout
              key={c.key}
              label={copy.callouts[c.key]}
              from={c.from}
              to={c.to}
              box={c.box}
              side={c.side}
            />
          ))}
          {CHAPTERS.map((_, i) => (
            <ChapterBand key={i} index={i} copy={copy} />
          ))}
        </AbsoluteFill>
      </Sequence>
      <Sequence
        from={RECORDING_FRAMES + HOLD_FRAMES}
        durationInFrames={END_CARD_FRAMES}
        name="End card"
      >
        <EndCard copy={copy} />
      </Sequence>
      {voiceover &&
        VOICEOVER[lang]?.lines.map((l) => (
          <Sequence
            key={l.line}
            from={Math.round(l.start * FPS)}
            durationInFrames={Math.ceil(l.duration * FPS) + 3}
            name={`VO ${l.line}`}
          >
            <Audio src={staticFile(l.src)} volume={VO_GAIN} />
          </Sequence>
        ))}
    </AbsoluteFill>
  );
};
