import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MatchData } from '../data/matchData';
import { hasStaticAsset } from '../utils/staticAsset';
import { fitFontSize } from '../utils/fitText';
import { inkOn } from '../design/tokens';

export const PlayerStory: React.FC<MatchData> = ({
  campaignTag,
  homeTeam,
  awayTeam,
  scoreAfter,
  minute,
  scorer,
  playerImage,
  accentColor,
  stats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hasPortrait = hasStaticAsset(playerImage);

  const imageScale = interpolate(frame, [0, 240], [1.0, 1.07], {
    extrapolateRight: 'clamp',
  });

  const titleSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0B0D',
        color: '#F4F4F0',
        fontFamily: "'Barlow Condensed', Impact, sans-serif",
        overflow: 'hidden',
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');`}
      </style>

      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 38%, ${accentColor}26 0%, transparent 62%)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 170,
          left: 48,
          right: 48,
          fontSize: 220,
          fontWeight: 900,
          lineHeight: 0.84,
          color: 'rgba(244,244,240,0.06)',
          letterSpacing: '-0.01em',
          userSelect: 'none',
        }}
      >
        PLAYER
        <br />
        OF THE
        <br />
        MATCH
      </div>

      {hasPortrait ? (
        <AbsoluteFill
          style={{
            justifyContent: 'flex-start',
            alignItems: 'center',
            transform: `scale(${imageScale})`,
          }}
        >
          <Img
            src={staticFile(playerImage)}
            style={{
              width: '100%',
              height: '82%',
              objectFit: 'cover',
              objectPosition: 'top center',
              opacity: interpolate(frame, [51, 81], [0, 1], {
                easing: [Easing.bezier(0.33333333333333337, 1, 0.6666666666666667, 1)],
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp'
              }),
              translate: '211.6px 175.1px',
              scale: 1.259
            }}
            durationInFrames={522}
            from={51}
            trimBefore={78}
          />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingBottom: 280,
          }}
        >
          <div
            style={{
              width: 520,
              height: 680,
              border: `1px solid ${accentColor}40`,
              background: `linear-gradient(160deg, rgba(244,244,240,0.04) 0%, ${accentColor}12 100%)`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 12,
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: '0.12em',
              color: 'rgba(244,244,240,0.45)',
            }}
          >
            <span style={{ fontSize: 18, color: accentColor }}>
              PORTRAIT PLACEHOLDER
            </span>
            <span style={{ fontSize: 15 }}>{playerImage}</span>
          </div>
        </AbsoluteFill>
      )}

      <AbsoluteFill
        style={{
          background: 'linear-gradient(to top, #0B0B0D 22%, rgba(11,11,13,0.88) 42%, transparent 68%)',
          scale: 1.008,
          translate: '0px 408px'
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 84,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 20,
          letterSpacing: '0.1em',
        }}
      >
        <span style={{ color: 'rgba(244,244,240,0.75)' }}>{campaignTag}</span>
        <span
          style={{
            border: `1px solid ${accentColor}`,
            color: accentColor,
            padding: '6px 16px',
            fontWeight: 700,
          }}
        >
          {homeTeam.split(' ')[0]} {scoreAfter[0]}–{scoreAfter[1]}{' '}
          {awayTeam.split(' ')[0]}
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 96,
          left: 60,
          right: 60,
          transform: `translateY(${interpolate(titleSpring, [0, 1], [60, 0])}px)`,
          opacity: titleSpring,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: accentColor,
            color: inkOn(accentColor),
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.12em',
            padding: '8px 18px',
            marginBottom: 20,
          }}
        >
          MATCH WINNER · {minute}
        </div>

        <div
          style={{
            fontSize: fitFontSize(scorer, 136, 960),
            fontWeight: 900,
            lineHeight: 0.88,
            letterSpacing: '0.01em',
            marginBottom: 36,
            textTransform: 'uppercase',
          }}
        >
          {scorer}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${stats.length}, 1fr)`,
            gap: 20,
            borderTop: '2px solid rgba(244,244,240,0.2)',
            paddingTop: 28,
          }}
        >
          {stats.map((stat, idx) => {
            const itemDelay = 18 + idx * 8;
            const itemProgress = spring({
              frame: frame - itemDelay,
              fps,
              config: { damping: 18, stiffness: 150 },
            });

            return (
              <div
                key={stat.label}
                style={{
                  opacity: itemProgress,
                  transform: `translateY(${interpolate(
                    itemProgress,
                    [0, 1],
                    [24, 0]
                  )}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 19,
                    color: 'rgba(244,244,240,0.6)',
                    letterSpacing: '0.08em',
                    marginBottom: 8,
                  }}
                >
                  {stat.label}
                </div>
                <div
                  style={{
                    fontSize: 54,
                    fontWeight: 800,
                    lineHeight: 1,
                    color: idx === 0 ? accentColor : '#F4F4F0',
                  }}
                >
                  {stat.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          inset: 32,
          border: '1px solid rgba(244,244,240,0.14)',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
