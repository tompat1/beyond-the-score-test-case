import { z } from "zod";

/**
 * Shared limits. The templates are laid out for these lengths; longer values
 * are rejected by the schema instead of silently overflowing a frame.
 */
export const LIMITS = {
  campaignTag: 32,
  team: 24,
  scorer: 24,
  matchDate: 20,
  kickoff: 16,
  venue: 40,
  statLabel: 18,
  statValue: 12,
  maxStats: 3,
  maxScore: 99,
} as const;

/**
 * Match minute: 1'–130', optionally with stoppage time written as 90+3'.
 */
export const MINUTE_PATTERN = /^([1-9]\d?|1[0-2]\d|130)(\+([1-9]|1\d))?'$/;

const text = (max: number) =>
  z.string().trim().min(1, "Required").max(max, `Max ${max} characters`);

const score = z
  .number()
  .int("Whole numbers only")
  .min(0, "Cannot be negative")
  .max(LIMITS.maxScore, `Max ${LIMITS.maxScore}`);

const minute = z
  .string()
  .regex(MINUTE_PATTERN, "Use a match minute such as 89' or 90+3'");

export const MatchDataSchema = z.object({
  campaignTag: text(LIMITS.campaignTag),
  homeTeam: text(LIMITS.team),
  awayTeam: text(LIMITS.team),
  scoreBefore: z.tuple([score, score]),
  scoreAfter: z.tuple([score, score]),
  /** Minute shown before the event (e.g. the 88' "LIVE" bug in GoalTicker). */
  minuteBefore: minute.optional(),
  minute,
  scorer: text(LIMITS.scorer),
  matchDate: text(LIMITS.matchDate),
  kickoff: text(LIMITS.kickoff),
  venue: text(LIMITS.venue),
  playerImage: z
    .string()
    .regex(
      /^assets\/portraits\/[\w-]+\.(png|jpe?g|webp)$/,
      "Must be an image in assets/portraits/",
    ),
  accentColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, "Must be a valid 6-digit hex color"),
  stats: z
    .array(
      z.object({
        label: text(LIMITS.statLabel),
        value: text(LIMITS.statValue),
      }),
    )
    .min(1, "At least one stat")
    .max(LIMITS.maxStats, `At most ${LIMITS.maxStats} stats`),
});

export type MatchData = z.infer<typeof MatchDataSchema>;

/**
 * Hero film props: match data plus the beat-sync controls shown in Studio's
 * props panel. "off" is the hand-made cut; "snap" moves its cuts onto nearby
 * hits; "repace" plans a new edit from the music; "snap-repace" keeps the
 * snapped cuts and adds re-pace's jump cuts and hit accents.
 */
export const BEAT_SYNC_MODES = [
  "off",
  "snap",
  "repace",
  "snap-repace",
] as const;

export const HeroFilmSchema = MatchDataSchema.extend({
  beatSync: z
    .enum(BEAT_SYNC_MODES)
    .describe(
      "off: hand-made cut · snap: cuts onto nearby hits · repace: new edit from the music · snap-repace: snapped cuts plus jump cuts and accents",
    ),
  beatSnapFrames: z
    .number()
    .int("Whole frames only")
    .min(1, "At least 1 frame")
    .max(30, "At most 30 frames")
    .describe("Snap: how far a cut may move to reach a hit, in frames"),
  repaceReachFrames: z
    .number()
    .int("Whole frames only")
    .min(6, "At least 6 frames")
    .max(60, "At most 60 frames")
    .describe("Re-pace: how far a cut may move to reach a hit, in frames"),
});

type BeatSyncControls = Pick<
  z.infer<typeof HeroFilmSchema>,
  "beatSync" | "beatSnapFrames" | "repaceReachFrames"
>;

/** Optional here, so the website's player can pass plain match data. */
export type HeroFilmProps = MatchData & Partial<BeatSyncControls>;

/** Fictional fixture used by every composition and the website. */
export const defaultMatchData: MatchData = {
  campaignTag: "BEYOND THE SCORE",
  homeTeam: "STHLM ATHLETIC",
  awayTeam: "NORDIC UNITED",
  scoreBefore: [1, 1],
  scoreAfter: [2, 1],
  minuteBefore: "88'",
  minute: "89'",
  scorer: "LINDQVIST #10",
  matchDate: "SAT 19 DEC",
  kickoff: "20:45 CET",
  venue: "ARENA NORD · STOCKHOLM",
  playerImage: "assets/portraits/player-1.png",
  accentColor: "#CCFF00",
  stats: [
    { label: "TOP SPEED", value: "34.8 KM/H" },
    { label: "DISTANCE", value: "12.4 KM" },
    { label: "HEART RATE PEAK", value: "194 BPM" },
  ],
};

export type GoalEventIssue =
  | "no-change"
  | "more-than-one-goal"
  | "score-decreased";

/**
 * Event-specific check for goal templates only. General matchday / full-time
 * data is not required to describe a single goal, so this is deliberately not
 * part of MatchDataSchema.
 */
export const validateGoalEvent = (
  data: Pick<MatchData, "scoreBefore" | "scoreAfter">,
): GoalEventIssue | null => {
  const dh = data.scoreAfter[0] - data.scoreBefore[0];
  const da = data.scoreAfter[1] - data.scoreBefore[1];
  if (dh < 0 || da < 0) return "score-decreased";
  if (dh + da === 0) return "no-change";
  if (dh + da > 1) return "more-than-one-goal";
  return null;
};

/** Which side scored, for goal templates. Defaults to home. */
export const scoringSide = (
  data: Pick<MatchData, "scoreBefore" | "scoreAfter">,
): 0 | 1 =>
  data.scoreAfter[1] > data.scoreBefore[1] &&
  data.scoreAfter[0] === data.scoreBefore[0]
    ? 1
    : 0;
