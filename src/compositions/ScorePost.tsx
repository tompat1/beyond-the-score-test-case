import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MatchData } from '../data/matchData';

export const ScorePost: React.FC<MatchData> = ({
  campaignTag,
  homeTeam,
  awayTeam,
  scoreAfter,
  scorer,
  minute,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0B0D',
        color: '#F4F4F0',
        fontFamily: "'Barlow Condensed', Impact, sans-serif",
        padding: 64,
        justifyContent: 'space-between',
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');`}
      </style>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 20,
          letterSpacing: '0.12em',
        }}
      >
        <span
          style={{
            backgroundColor: accentColor,
            color: '#0B0B0D',
            padding: '6px 16px',
            fontWeight: 700,
          }}
        >
          FULL TIME
        </span>
        <span style={{ color: 'rgba(244,244,240,0.65)' }}>{campaignTag}</span>
      </div>

      <div
        style={{
          transform: `scale(${interpolate(pop, [0, 1], [0.94, 1])})`,
          opacity: pop,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid rgba(244,244,240,0.16)',
            paddingBottom: 24,
            marginBottom: 24,
          }}
        >
          <span style={{ fontSize: 88, fontWeight: 900 }}>{homeTeam}</span>
          <span
            style={{
              fontSize: 140,
              fontWeight: 900,
              lineHeight: 0.85,
              color: accentColor,
            }}
          >
            {scoreAfter[0]}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: 88, fontWeight: 900 }}>{awayTeam}</span>
          <span
            style={{
              fontSize: 140,
              fontWeight: 900,
              lineHeight: 0.85,
              color: '#F4F4F0',
            }}
          >
            {scoreAfter[1]}
          </span>
        </div>
      </div>

      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 20,
          letterSpacing: '0.12em',
          color: 'rgba(244,244,240,0.75)',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <span>DECISIVE GOAL: {scorer}</span>
        <span style={{ color: accentColor }}>{minute}</span>
      </div>
    </AbsoluteFill>
  );
};
