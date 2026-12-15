import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface KineticTextProps {
  text: string;
  subtext?: string;
  accent?: string;
  align?: 'center' | 'bottom';
  solidBackground?: boolean;
  accentBeatFrames?: number[];
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  subtext,
  accent = '#CCFF00',
  align = 'center',
  solidBackground = false,
  accentBeatFrames = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const subEntrance = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const words = text.split(' ');

  return (
    <AbsoluteFill
      style={{
        backgroundColor: solidBackground ? '#0B0B0D' : 'transparent',
        justifyContent: align === 'bottom' ? 'flex-end' : 'center',
        alignItems: 'center',
        padding: align === 'bottom' ? '0 56px 140px' : '0 56px',
        fontFamily: "'Barlow Condensed', Impact, sans-serif",
        pointerEvents: 'none',
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');`}
      </style>

      {!solidBackground && align === 'bottom' && (
        <AbsoluteFill
          style={{
            background:
              'linear-gradient(to top, rgba(11,11,13,0.92) 0%, rgba(11,11,13,0.4) 35%, transparent 65%)',
          }}
        />
      )}

      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0 22px',
          }}
        >
          {words.map((word, index) => {
            const wordSpring = spring({
              frame: frame - index * 4,
              fps,
              config: { damping: 15, stiffness: 200 },
            });
            const isLast = index === words.length - 1 && words.length > 1;
            const lastBeat = isLast
              ? accentBeatFrames.filter((beat) => beat <= frame).at(-1)
              : undefined;
            const beatFrame = lastBeat === undefined ? -1 : frame - lastBeat;
            const bounceScale = interpolate(
              beatFrame,
              [0, 2, 5, 8, 10],
              [1, 1.14, 0.97, 1.02, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            const bounceY = interpolate(
              beatFrame,
              [0, 2, 5, 8, 10],
              [0, -18, 3, -2, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            return (
              <span
                key={`${word}-${index}`}
                style={{
                  fontSize: solidBackground ? 148 : 118,
                  fontWeight: 900,
                  lineHeight: 0.9,
                  letterSpacing: '0.01em',
                  color: isLast ? accent : '#F4F4F0',
                  textShadow: solidBackground
                    ? 'none'
                    : '0 8px 32px rgba(0,0,0,0.75)',
                  transform: `translateY(${interpolate(
                    wordSpring,
                    [0, 1],
                    [48, 0]
                  ) + bounceY}px) scale(${
                    interpolate(wordSpring, [0, 1], [0.92, 1]) * bounceScale
                  })`,
                  opacity: wordSpring,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* Accent bar */}
        <div
          style={{
            marginTop: 24,
            height: 4,
            width: interpolate(entrance, [0, 1], [0, 180]),
            backgroundColor: accent,
          }}
        />

        {subtext && (
          <div
            style={{
              marginTop: 24,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: 'rgba(244,244,240,0.8)',
              opacity: subEntrance,
              transform: `translateY(${interpolate(
                subEntrance,
                [0, 1],
                [20, 0]
              )}px)`,
            }}
          >
            {subtext}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
