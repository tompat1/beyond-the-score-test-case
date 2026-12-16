import React from 'react';
import {
  AbsoluteFill,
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

export const CasePresentation: React.FC<MatchData> = ({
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
  const titleIn = spring({ frame, fps, config: { damping: 18, stiffness: 120 } });
  const resultIn = spring({ frame: frame - 9, fps, config: { damping: 18, stiffness: 120 } });
  const portraitIn = spring({ frame: frame - 5, fps, config: { damping: 20, stiffness: 110 } });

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

      <div
        style={{
          position: 'absolute',
          inset: 32,
          border: '1px solid rgba(244,244,240,0.12)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 96,
          left: 96,
          width: 48,
          height: 6,
          backgroundColor: accentColor,
        }}
      />

      <div style={{ position: 'absolute', top: 158, left: 96, width: 930 }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: '0.16em',
            color: accentColor,
            marginBottom: 22,
          }}
        >
          CAMPAIGN PRESENTATION / 01
        </div>
        <div
          style={{
            fontSize: 136,
            fontWeight: 900,
            lineHeight: 0.88,
            letterSpacing: '-0.015em',
            textTransform: 'uppercase',
            maxWidth: 900,
            opacity: titleIn,
            translate: `0px ${interpolate(titleIn, [0, 1], [46, 0])}px`,
          }}
        >
          {campaignTag}
        </div>

        <div
          style={{
            marginTop: 62,
            paddingTop: 25,
            borderTop: '2px solid rgba(244,244,240,0.25)',
            opacity: resultIn,
            translate: `0px ${interpolate(resultIn, [0, 1], [30, 0])}px`,
          }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 21,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: accentColor,
              marginBottom: 16,
            }}
          >
            MATCH RESULT
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              fontSize: 50,
              fontWeight: 800,
              lineHeight: 1,
            }}
          >
            <span style={{ flex: 1, minWidth: 0 }}>{homeTeam}</span>
            <span style={{ color: accentColor, fontSize: 88, fontWeight: 900, whiteSpace: 'nowrap' }}>
              {scoreAfter[0]}–{scoreAfter[1]}
            </span>
            <span style={{ flex: 1, minWidth: 0, textAlign: 'right' }}>{awayTeam}</span>
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 21,
              letterSpacing: '0.08em',
              marginTop: 20,
              color: 'rgba(244,244,240,0.7)',
            }}
          >
            {minute} GOAL / {scorer}
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 96,
          bottom: 96,
          width: 930,
        }}
      >
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 21,
            letterSpacing: '0.14em',
            color: 'rgba(244,244,240,0.58)',
            marginBottom: 20,
          }}
        >
          MATCH DATA
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(Math.max(stats.length, 1), 3)}, minmax(0, 1fr))`,
            gap: 16,
          }}
        >
          {stats.map((stat, index) => {
            const statIn = spring({
              frame: frame - 20 - index * 6,
              fps,
              config: { damping: 20, stiffness: 130 },
            });

            return (
              <div
                key={`${stat.label}-${index}`}
                style={{
                  minHeight: 138,
                  padding: '22px 24px',
                  border: '1px solid rgba(244,244,240,0.18)',
                  borderTop: `4px solid ${index === 0 ? accentColor : 'rgba(244,244,240,0.3)'}`,
                  backgroundColor: 'rgba(244,244,240,0.035)',
                  opacity: statIn,
                  translate: `0px ${interpolate(statIn, [0, 1], [24, 0])}px`,
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 17,
                    letterSpacing: '0.09em',
                    color: 'rgba(244,244,240,0.58)',
                    marginBottom: 10,
                  }}
                >
                  {stat.label}
                </div>
                <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1 }}>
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
          top: 96,
          right: 96,
          bottom: 96,
          width: 730,
          overflow: 'hidden',
          border: '1px solid rgba(244,244,240,0.19)',
          background: `radial-gradient(circle at 54% 37%, ${accentColor}24 0%, #111114 62%)`,
          opacity: portraitIn,
          translate: `${interpolate(portraitIn, [0, 1], [48, 0])}px 0px`,
        }}
      >
        {hasPortrait ? (
          <Img
            name="Player portrait"
            src={staticFile(playerImage)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 22%',
              mixBlendMode: playerImage.includes('player-2') ? 'lighten' : undefined,
              scale: interpolate(frame, [0, 180], [1.04, 1.0], {
                extrapolateRight: 'clamp',
              }),
            }}
          />
        ) : (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: accentColor,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 22,
              letterSpacing: '0.1em',
            }}
          >
            PLAYER PORTRAIT
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(11,11,13,0.52), transparent 28%, transparent 58%, #0B0B0D 100%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 30,
            left: 34,
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.13em',
            color: accentColor,
          }}
        >
          MATCH WINNER / {minute}
        </div>
        <div
          style={{
            position: 'absolute',
            left: 34,
            right: 34,
            bottom: 34,
            borderTop: `3px solid ${accentColor}`,
            paddingTop: 17,
            fontSize: fitFontSize(scorer, 70, 662, 0.5, 44),
            fontWeight: 900,
            lineHeight: 0.95,
            textTransform: 'uppercase',
          }}
        >
          {scorer}
        </div>
      </div>
    </AbsoluteFill>
  );
};
