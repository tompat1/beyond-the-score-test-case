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
import { inkOn } from '../design/tokens';

export const MatchdayCard: React.FC<MatchData> = ({
  campaignTag,
  homeTeam,
  awayTeam,
  matchDate,
  kickoff,
  venue,
  playerImage,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const hasPortrait = hasStaticAsset(playerImage);
  const teamSize = Math.min(
    fitFontSize(homeTeam, 124, 968),
    fitFontSize(awayTeam, 124, 968)
  );

  const slideIn = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0B0D',
        color: '#F4F4F0',
        fontFamily: "'Barlow Condensed', Impact, sans-serif",
        overflow: 'hidden',
        padding: 56,
        justifyContent: 'space-between',
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=JetBrains+Mono:wght@500;700&display=swap');`}
      </style>

      {/* Background portrait or clean dark fallback */}
      {hasPortrait ? (
        <AbsoluteFill style={{ opacity: 0.55 }}>
          <Img
            src={staticFile(playerImage)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              mixBlendMode: 'lighten',
            }}
          />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 70% 25%, ${accentColor}22 0%, transparent 58%)`,
            backgroundImage: `
              radial-gradient(circle at 70% 25%, ${accentColor}22 0%, transparent 58%),
              linear-gradient(to right, rgba(244,244,240,0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(244,244,240,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 84px 84px, 84px 84px',
          }}
        />
      )}

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,13,0.85) 0%, rgba(11,11,13,0.35) 45%, #0B0B0D 92%)',
        }}
      />

      {/* Top header */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 20,
          letterSpacing: '0.12em',
        }}
      >
        <span style={{ color: accentColor, fontWeight: 700 }}>MATCHDAY</span>
        <span style={{ color: 'rgba(244,244,240,0.7)' }}>{campaignTag}</span>
      </div>

      {/* Matchup block */}
      <div
        style={{
          position: 'relative',
          transform: `translateY(${interpolate(slideIn, [0, 1], [50, 0])}px)`,
          opacity: slideIn,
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
            padding: '8px 18px',
            marginBottom: 24,
            letterSpacing: '0.1em',
          }}
        >
          {matchDate} · {kickoff}
        </div>

        <div
          style={{
            fontSize: teamSize,
            fontWeight: 900,
            lineHeight: 0.88,
            textTransform: 'uppercase',
            overflowWrap: 'anywhere',
          }}
        >
          {homeTeam}
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            color: accentColor,
            margin: '8px 0',
          }}
        >
          VS
        </div>
        <div
          style={{
            fontSize: teamSize,
            fontWeight: 900,
            lineHeight: 0.88,
            textTransform: 'uppercase',
            overflowWrap: 'anywhere',
          }}
        >
          {awayTeam}
        </div>

        <div
          style={{
            marginTop: 32,
            paddingTop: 20,
            borderTop: '1px solid rgba(244,244,240,0.2)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 20,
            letterSpacing: '0.1em',
            color: 'rgba(244,244,240,0.75)',
          }}
        >
          {venue}
        </div>
      </div>
    </AbsoluteFill>
  );
};
