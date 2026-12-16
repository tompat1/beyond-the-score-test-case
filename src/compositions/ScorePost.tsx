import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MatchData, scoringSide } from "../data/matchData";
import { IMPACT_FRAME } from "../components/ScoreTicker";
import { colors, fonts, inkOn } from "../design/tokens";
import { fitFontSize } from "../utils/fitText";

export type ScorePostProps = MatchData & {
  /**
   * 'fulltime' (default): the final result card.
   * 'goal': a goal update that flips scoreBefore → scoreAfter at the same
   * impact frame as GoalTicker, so 9:16, 4:5 and 1:1 stay in sync.
   */
  event?: "fulltime" | "goal";
};

export const ScorePost: React.FC<ScorePostProps> = ({
  campaignTag,
  homeTeam,
  awayTeam,
  scoreBefore,
  scoreAfter,
  scorer,
  minute,
  minuteBefore,
  accentColor,
  event = "fulltime",
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const isGoalMode = event === "goal";
  const scored = !isGoalMode || frame >= IMPACT_FRAME;
  const side = scoringSide({ scoreBefore, scoreAfter });
  const score = scored ? scoreAfter : scoreBefore;
  const accentInk = inkOn(accentColor);

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170 },
  });
  const impact = spring({
    frame: frame - IMPACT_FRAME,
    fps,
    config: { damping: 11, stiffness: 220 },
  });
  const flash = isGoalMode
    ? interpolate(
        frame,
        [IMPACT_FRAME, IMPACT_FRAME + 3, IMPACT_FRAME + 14],
        [0, 0.35, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      )
    : 0;

  const pad = 64;
  const scoreSize = height > width ? 168 : 140;
  const nameSize = Math.min(
    fitFontSize(homeTeam, 88, width - pad * 2 - scoreSize - 40),
    fitFontSize(awayTeam, 88, width - pad * 2 - scoreSize - 40),
  );

  const badge = isGoalMode
    ? scored
      ? `GOAL · ${minute}`
      : `LIVE${minuteBefore ? ` · ${minuteBefore}` : ""}`
    : "FULL TIME";

  const row = (team: string, value: number, index: 0 | 1) => {
    const isScorer = scored && index === side;
    const flip = isGoalMode && isScorer;
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 40,
          ...(index === 0
            ? {
                borderBottom: "2px solid rgba(244,244,240,0.16)",
                paddingBottom: 24,
                marginBottom: 24,
              }
            : {}),
        }}
      >
        <span
          style={{
            fontSize: nameSize,
            fontWeight: 900,
            lineHeight: 0.95,
            minWidth: 0,
            overflowWrap: "anywhere",
          }}
        >
          {team}
        </span>
        <span
          style={{
            fontSize: scoreSize,
            fontWeight: 900,
            lineHeight: 0.85,
            color: isScorer ? accentColor : colors.chalk,
            display: "inline-block",
            transform: flip
              ? `scale(${interpolate(impact, [0, 1], [1.35, 1])})`
              : undefined,
          }}
        >
          {value}
        </span>
      </div>
    );
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.carbon,
        color: colors.chalk,
        fontFamily: fonts.display,
        padding: pad,
        justifyContent: "space-between",
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');`}
      </style>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: fonts.mono,
          fontSize: 20,
          letterSpacing: "0.12em",
        }}
      >
        <span
          style={{
            backgroundColor: scored ? accentColor : "rgba(244,244,240,0.1)",
            color: scored ? accentInk : colors.chalk,
            padding: "6px 16px",
            fontWeight: 700,
          }}
        >
          {badge}
        </span>
        <span style={{ color: "rgba(244,244,240,0.65)" }}>{campaignTag}</span>
      </div>

      <div
        style={{
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: pop,
        }}
      >
        {row(homeTeam, score[0], 0)}
        {row(awayTeam, score[1], 1)}
      </div>

      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 20,
          letterSpacing: "0.12em",
          color: "rgba(244,244,240,0.75)",
          display: "flex",
          justifyContent: "space-between",
          gap: 24,
          minHeight: 30,
          opacity: isGoalMode ? impact : 1,
        }}
      >
        {scored && (
          <>
            <span>
              {isGoalMode ? "GOAL" : "DECISIVE GOAL"}: {scorer}
            </span>
            <span style={{ color: accentColor }}>{minute}</span>
          </>
        )}
      </div>

      <AbsoluteFill
        style={{
          backgroundColor: accentColor,
          opacity: flash,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
