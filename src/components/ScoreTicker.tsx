import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MatchData, scoringSide } from '../data/matchData';
import { inkOn } from '../design/tokens';

/** Frame at which every goal template flips to the new score. */
export const IMPACT_FRAME = 30;

export const ScoreTicker: React.FC<MatchData> = ({
  campaignTag,
  homeTeam,
  awayTeam,
  scoreBefore,
  scoreAfter,
  minute,
  scorer,
  accentColor,
  minuteBefore,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isGoal = frame >= IMPACT_FRAME;
  const side = scoringSide({ scoreBefore, scoreAfter });
  const accentInk = inkOn(accentColor);
  const roll = (index: 0 | 1) => (
    <div
      style={{
        height: 360,
        width: 340,
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          fontSize: 380,
          fontWeight: 900,
          lineHeight: 0.92,
          transform: `translateY(${interpolate(scoreRoll, [0, 1], [0, -380])}px)`,
        }}
      >
        {scoreBefore[index]}
      </div>
      <div
        style={{
          position: 'absolute',
          fontSize: 380,
          fontWeight: 900,
          lineHeight: 0.92,
          color: accentColor,
          transform: `translateY(${interpolate(scoreRoll, [0, 1], [380, 0])}px)`,
        }}
      >
        {scoreAfter[index]}
      </div>
    </div>
  );
  const still = (index: 0 | 1) => (
    <div
      style={{
        height: 360,
        width: 340,
        display: 'flex',
        justifyContent: 'center',
        fontSize: 380,
        fontWeight: 900,
        lineHeight: 0.92,
        color: '#F4F4F0',
      }}
    >
      {isGoal ? scoreAfter[index] : scoreBefore[index]}
    </div>
  );

  const flashOpacity = interpolate(
    frame,
    [IMPACT_FRAME, IMPACT_FRAME + 3, IMPACT_FRAME + 16],
    [0, 0.85, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const scoreRoll = spring({
    frame: frame - IMPACT_FRAME,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.8 },
  });

  const goalPop = spring({
    frame: frame - IMPACT_FRAME,
    fps,
    config: { damping: 12, stiffness: 220 },
  });

  const shakeDecay = interpolate(
    frame,
    [IMPACT_FRAME, IMPACT_FRAME + 12],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const shakeX = isGoal ? Math.sin(frame * 2.7) * 14 * shakeDecay : 0;
  const shakeY = isGoal ? Math.cos(frame * 3.1) * 10 * shakeDecay : 0;

  const marqueeShift = interpolate(frame, [0, 150], [0, -320]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0B0D',
        color: '#F4F4F0',
        fontFamily: "'Barlow Condensed', Impact, sans-serif",
        overflow: 'hidden',
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');`}
      </style>

      <AbsoluteFill
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(244,244,240,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(244,244,240,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
        }}
      />

      {isGoal && (
        <AbsoluteFill
          style={{
            justifyContent: 'space-between',
            padding: '120px 0',
            opacity: 0.14,
            pointerEvents: 'none',
          }}
        >
          {[0, 1, 2, 3].map((row) => (
            <div
              key={row}
              style={{
                fontSize: 230,
                fontWeight: 900,
                lineHeight: 0.85,
                whiteSpace: 'nowrap',
                color: row % 2 === 0 ? accentColor : '#F4F4F0',
                transform: `translateX(${
                  row % 2 === 0 ? marqueeShift : -marqueeShift - 200
                }px)`,
              }}
            >
              GOAL! GOAL! GOAL! GOAL! GOAL!
            </div>
          ))}
        </AbsoluteFill>
      )}

      <div
        style={{
          position: 'absolute',
          top: 90,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 22,
          letterSpacing: '0.12em',
        }}
      >
        <span style={{ color: 'rgba(244,244,240,0.65)' }}>{campaignTag}</span>
        <span
          style={{
            padding: '8px 18px',
            backgroundColor: isGoal ? accentColor : 'rgba(244,244,240,0.1)',
            color: isGoal ? accentInk : '#F4F4F0',
            fontWeight: 700,
          }}
        >
          {isGoal
            ? `LIVE · ${minute}`
            : `LIVE${minuteBefore ? ` · ${minuteBefore}` : ''}`}
        </span>
      </div>

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 56px',
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '0.08em',
            marginBottom: 24,
            color: 'rgba(244,244,240,0.85)',
          }}
        >
          <span>{homeTeam}</span>
          <span>{awayTeam}</span>
        </div>

        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `2px solid ${isGoal ? accentColor : 'rgba(244,244,240,0.2)'}`,
            borderBottom: `2px solid ${isGoal ? accentColor : 'rgba(244,244,240,0.2)'}`,
            padding: '32px 0',
          }}
        >
          {side === 0 ? roll(0) : still(0)}
          <div
            style={{
              fontSize: 180,
              fontWeight: 800,
              color: 'rgba(244,244,240,0.35)',
            }}
          >
            —
          </div>

          {side === 1 ? roll(1) : still(1)}
        </div>

        <div
          style={{
            marginTop: 48,
            height: 180,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isGoal && (
            <>
              <div
                style={{
                  backgroundColor: accentColor,
                  color: accentInk,
                  fontSize: 112,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  padding: '12px 44px',
                  letterSpacing: '0.04em',
                  transform: `scale(${interpolate(goalPop, [0, 1], [1.6, 1])})`,
                }}
              >
                GOAL!
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: '#F4F4F0',
                }}
              >
                {minute} · {scorer}
              </div>
            </>
          )}
        </div>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          backgroundColor: accentColor,
          opacity: flashOpacity,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
