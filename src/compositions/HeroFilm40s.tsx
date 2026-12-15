import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  OffthreadVideo,
  Series,
  staticFile,
  useCurrentFrame,
  Marker,
} from 'remotion';
import { MatchData } from '../data/matchData';
import { KineticText } from '../components/KineticText';
import { ScoreTicker } from '../components/ScoreTicker';
import { PlayerStory } from './PlayerStory';
import { MatchdayCard } from './MatchdayCard';
import { hasStaticAsset } from '../utils/staticAsset';

interface VideoClipSlotProps {
  src: string;
  fallbackKeyframe: string;
  durationInFrames: number;
  label: string;
  accentColor: string;
}

const VideoClipSlot: React.FC<VideoClipSlotProps> = ({
  src,
  fallbackKeyframe,
  durationInFrames,
  label,
  accentColor,
}) => {
  const frame = useCurrentFrame();

  if (hasStaticAsset(src)) {
    return (
      <OffthreadVideo
        src={staticFile(src)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }

  if (hasStaticAsset(fallbackKeyframe)) {
    const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#0B0B0D', overflow: 'hidden' }}>
        <Img
          src={staticFile(fallbackKeyframe)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
          }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0B0B0D',
        backgroundImage: `
          radial-gradient(circle at 50% 42%, ${accentColor}1F 0%, transparent 60%),
          linear-gradient(to right, rgba(244,244,240,0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(244,244,240,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 90px 90px, 90px 90px',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'JetBrains Mono', monospace",
        color: '#F4F4F0',
      }}
    >
      <div
        style={{
          border: `1px solid ${accentColor}55`,
          backgroundColor: 'rgba(11,11,13,0.75)',
          padding: '28px 40px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          letterSpacing: '0.12em',
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 700, color: accentColor }}>
          {label}
        </span>
        <span style={{ fontSize: 16, color: 'rgba(244,244,240,0.55)' }}>
          PLACEHOLDER · {src}
        </span>
      </div>
    </AbsoluteFill>
  );
};

const SOUNDTRACK_PATH = 'assets/audio/soundtrack-40s.mp3';
const MATCHDAY_PORTRAIT = 'assets/portraits/player-2.png';

export const HeroFilm40s: React.FC<MatchData> = (props) => {
  const hasSoundtrack = hasStaticAsset(SOUNDTRACK_PATH);
  const matchdayImage =
    props.playerImage === 'assets/portraits/player-1.png' &&
    hasStaticAsset(MATCHDAY_PORTRAIT)
      ? MATCHDAY_PORTRAIT
      : props.playerImage;

  return (
    <>
      <AbsoluteFill style={{ backgroundColor: '#0B0B0D' }} durationInFrames={1187}>
        {hasSoundtrack && <Audio src={staticFile(SOUNDTRACK_PATH)} />}

        <Series>
          {/* 00–05s (150 frames): IT STARTS HERE. */}
          <Series.Sequence durationInFrames={75}>
            <VideoClipSlot
              src="assets/video/clip-1a.mp4"
              fallbackKeyframe="assets/keyframes/key-1a.png"
              durationInFrames={75}
              label="SCENE 1A · TUNNEL FOCUS"
              accentColor={props.accentColor}
            />
            <KineticText
              text="IT STARTS HERE."
              align="bottom"
              accent={props.accentColor}
            />
          </Series.Sequence>
          <Series.Sequence durationInFrames={75}>
            <VideoClipSlot
              src="assets/video/clip-1b.mp4"
              fallbackKeyframe="assets/keyframes/key-1b.png"
              durationInFrames={75}
              label="SCENE 1B · HANDS & BREATH"
              accentColor={props.accentColor}
            />
          </Series.Sequence>

          {/* 05–10s (150 frames): Match intensity */}
          <Series.Sequence durationInFrames={75}>
            <VideoClipSlot
              src="assets/video/clip-2a.mp4"
              fallbackKeyframe="assets/keyframes/key-2a.png"
              durationInFrames={75}
              label="SCENE 2A · EXPLOSIVE SPRINT"
              accentColor={props.accentColor}
            />
            <KineticText
              text="EVERY SPRINT."
              align="bottom"
              accent={props.accentColor}
            />
          </Series.Sequence>
          <Series.Sequence durationInFrames={75}>
            <VideoClipSlot
              src="assets/video/clip-2b.mp4"
              fallbackKeyframe="assets/keyframes/key-2b.png"
              durationInFrames={75}
              label="SCENE 2B · SHOULDER COLLISION"
              accentColor={props.accentColor}
            />
          </Series.Sequence>

          {/* 10–15s (150 frames): Reactive goal graphic 1-1 -> 2-1 */}
          <Series.Sequence durationInFrames={99}>
            <ScoreTicker {...props} />
          </Series.Sequence>

          {/* 15–20s (150 frames): FEEL EVERY SECOND. */}
          <Series.Sequence durationInFrames={60}>
            <VideoClipSlot
              src="assets/video/clip-3a.mp4"
              fallbackKeyframe="assets/keyframes/key-3a.png"
              durationInFrames={60}
              label="SCENE 3A · EUPHORIA"
              accentColor={props.accentColor}
            />
            <KineticText
              text="FEEL EVERY SECOND."
              align="bottom"
              accent={props.accentColor}
            />
          </Series.Sequence>
          <Series.Sequence durationInFrames={137}>
            <VideoClipSlot
              src="assets/video/clip-3b.mp4"
              fallbackKeyframe="assets/keyframes/key-3b.png"
              durationInFrames={45}
              label="SCENE 3B · FRUSTRATION"
              accentColor={props.accentColor}
            />
          </Series.Sequence>
          <Series.Sequence durationInFrames={45}>
            <VideoClipSlot
              src="assets/video/clip-3c.mp4"
              fallbackKeyframe="assets/keyframes/key-3c.png"
              durationInFrames={45}
              label="SCENE 3C · CROWD ERUPTION"
              accentColor={props.accentColor}
            />
          </Series.Sequence>

          {/* 20–34s (420 frames): Data-driven templates in action */}
          <Series.Sequence durationInFrames={122}>
            <PlayerStory {...props} />
          </Series.Sequence>
          <Series.Sequence durationInFrames={125}>
            <MatchdayCard {...props} playerImage={matchdayImage} />
          </Series.Sequence>

          {/* 29.6–40s: Brand reveal and final bass hits */}
          <Series.Sequence durationInFrames={238}>
            <KineticText
              text="BEYOND THE SCORE"
              subtext="EVERY MOMENT. EVERY EMOTION. EVERY GAME."
              accent={props.accentColor}
              accentBeatFrames={[
                66, 76, 87, 97, 111, 122, 132, 142, 153, 166, 177, 187, 198, 208,
              ]}
              solidBackground
            />
          </Series.Sequence>
        </Series>
      </AbsoluteFill>
      <Marker from={950}>start bouncing of the SCORE text to the sound of the bass here</Marker>
      <Marker from={1115}>end bouncing of the SCORE text to the sound of the bass here</Marker>
    </>
  );
};
