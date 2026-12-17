import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  Series,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Marker,
} from 'remotion';
import { useAudioData } from '@remotion/media-utils';
import { HeroFilmProps } from '../data/matchData';
import {
  detectOnsets,
  repaceEdit,
  ShotKind,
  snapCuts,
  snapWithTexture,
  strongOnsetsBetween,
} from '../utils/beatSync';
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
  /** Jump cuts inside the shot, in frames from its start (re-pace only). */
  jumpCuts?: number[];
}

/** How far each jump cut skips ahead in the footage, in frames. */
const JUMP_SKIP = 10;
/** Every other piece is framed this much tighter, so the jump reads. */
const JUMP_PUNCH_IN = 1.12;

const VideoClipSlot: React.FC<VideoClipSlotProps> = ({
  src,
  fallbackKeyframe,
  durationInFrames,
  label,
  accentColor,
  jumpCuts = [],
}) => {
  const frame = useCurrentFrame();

  if (hasStaticAsset(src) && jumpCuts.length > 0) {
    const starts = [0, ...jumpCuts];
    return (
      <AbsoluteFill>
        {starts.map((start, k) => (
          <Sequence
            key={start}
            from={start}
            durationInFrames={
              k < jumpCuts.length ? starts[k + 1] - start : undefined
            }
          >
            <OffthreadVideo
              src={staticFile(src)}
              trimBefore={start + k * JUMP_SKIP}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: `scale(${k % 2 === 1 ? JUMP_PUNCH_IN : 1})`,
              }}
            />
          </Sequence>
        ))}
      </AbsoluteFill>
    );
  }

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

/** A short flash and punch-in on each hit, for graphics that cannot be cut. */
const HitAccent: React.FC<{ hits: number[]; children: React.ReactNode }> = ({
  hits,
  children,
}) => {
  const frame = useCurrentFrame();
  const last = hits.filter((h) => h <= frame).at(-1);
  const since = last === undefined ? -1 : frame - last;
  const scale = interpolate(since, [0, 2, 9], [1, 1.035, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flash = interpolate(since, [0, 1, 5], [0.3, 0.12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  if (hits.length === 0) return <>{children}</>;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        {children}
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundColor: '#F4F4F0',
          opacity: since < 0 ? 0 : flash,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};

const SOUNDTRACK_PATH = 'assets/audio/soundtrack-40s.mp3';
const MATCHDAY_PORTRAIT = 'assets/portraits/player-2.png';

/** Shot lengths of the hand-made cut, in frames, in timeline order. */
const ORIGINAL_CUTS = [75, 75, 75, 75, 99, 60, 137, 45, 122, 125, 238] as const;

/** Hand-picked bass hits for the logo bounce, relative to the brand reveal. */
const ORIGINAL_BOUNCES = [
  66, 76, 87, 97, 111, 122, 132, 142, 153, 166, 177, 187, 198, 208,
];

/** Where the logo bounces, in film frames (the markers below). */
const BOUNCE_FROM = 952;
const BOUNCE_TO = 1115;
/** Quieter hits than this do not bounce the logo (0–1). */
const BOUNCE_MIN_STRENGTH = 0.15;

/** What each shot is, in timeline order: decides how re-pacing may change it. */
const SHOT_KINDS: readonly ShotKind[] = [
  'footage',
  'footage',
  'footage',
  'footage',
  'graphic',
  'footage',
  'footage',
  'footage',
  'graphic',
  'graphic',
  'reveal',
];

const DEFAULT_SNAP_FRAMES = 8;
const DEFAULT_REPACE_REACH = 24;

const NO_EXTRAS: number[][] = ORIGINAL_CUTS.map(() => []);

/**
 * The hero film. beatSync in Studio's props panel picks the edit:
 * "off" is the hand-made cut, "snap" moves its cuts onto nearby hits in the
 * soundtrack, "repace" plans a new edit from the music (cuts on the big hits,
 * jump cuts where the music is busy, hit accents on graphics), and
 * "snap-repace" keeps the snapped cuts and adds re-pace's jump cuts and
 * accents. In both synced
 * modes the logo bounces on the detected bass hits.
 */
export const HeroFilm40s: React.FC<HeroFilmProps> = (props) => {
  const mode = props.beatSync ?? 'off';
  if (mode !== 'off' && hasStaticAsset(SOUNDTRACK_PATH)) {
    return <BeatSyncedHeroFilm {...props} mode={mode} />;
  }
  return <OriginalCut {...props} />;
};

const OriginalCut: React.FC<HeroFilmProps> = (props) => (
  <HeroFilmCut
    {...props}
    cuts={ORIGINAL_CUTS}
    bounceFrames={ORIGINAL_BOUNCES}
    jumpCuts={NO_EXTRAS}
    hits={NO_EXTRAS}
  />
);

const BeatSyncedHeroFilm: React.FC<
  HeroFilmProps & { mode: 'snap' | 'repace' | 'snap-repace' }
> = ({ mode, ...props }) => {
  const { fps } = useVideoConfig();
  // Waits for the decoded track before a frame is rendered.
  const audio = useAudioData(staticFile(SOUNDTRACK_PATH));
  const onsets = useMemo(
    () =>
      audio
        ? detectOnsets(audio.channelWaveforms, audio.sampleRate, fps)
        : null,
    [audio, fps],
  );
  const snapWindow = props.beatSnapFrames ?? DEFAULT_SNAP_FRAMES;
  const reach = props.repaceReachFrames ?? DEFAULT_REPACE_REACH;

  const edit = useMemo(() => {
    if (!onsets) return null;
    const planned =
      mode === 'repace'
        ? repaceEdit(ORIGINAL_CUTS, SHOT_KINDS, onsets, { reach })
        : mode === 'snap-repace'
          ? snapWithTexture(ORIGINAL_CUTS, SHOT_KINDS, onsets, {
              window: snapWindow,
            })
          : {
              cuts: snapCuts(ORIGINAL_CUTS, onsets, { window: snapWindow }),
              jumpCuts: NO_EXTRAS,
              hits: NO_EXTRAS,
            };
    const revealStart = planned.cuts.slice(0, -1).reduce((a, b) => a + b, 0);
    const bounceFrames = strongOnsetsBetween(
      onsets,
      BOUNCE_FROM,
      BOUNCE_TO,
      BOUNCE_MIN_STRENGTH,
    ).map((f) => f - revealStart);
    return { ...planned, bounceFrames };
  }, [onsets, mode, snapWindow, reach]);

  if (!edit) return <OriginalCut {...props} />;

  const markers: React.ReactNode[] = [];
  let original = 0;
  let start = 0;
  edit.cuts.forEach((length, i) => {
    edit.jumpCuts[i].forEach((f) =>
      markers.push(
        <Marker key={`j${i}-${f}`} from={start + f} color="#FF8A00">
          jump cut
        </Marker>,
      ),
    );
    edit.hits[i].forEach((f) =>
      markers.push(
        <Marker key={`h${i}-${f}`} from={start + f} color="#FF3D7F">
          hit accent
        </Marker>,
      ),
    );
    original += ORIGINAL_CUTS[i];
    start += length;
    if (i === edit.cuts.length - 1) return;
    const shift = start - original;
    markers.push(
      <Marker key={`c${i}`} from={start} color="#CCFF00">
        {`beat cut ${i + 1} (${shift === 0 ? 'unchanged' : `${shift > 0 ? '+' : ''}${shift} f`})`}
      </Marker>,
    );
  });

  return (
    <>
      <HeroFilmCut {...props} {...edit} />
      {markers}
    </>
  );
};

interface HeroFilmCutProps extends HeroFilmProps {
  cuts: readonly number[];
  bounceFrames: number[];
  /** Per shot: jump cuts inside footage, from the shot's start. */
  jumpCuts: number[][];
  /** Per shot: hit accents inside graphics, from the shot's start. */
  hits: number[][];
}

const HeroFilmCut: React.FC<HeroFilmCutProps> = ({
  cuts,
  bounceFrames,
  jumpCuts,
  hits,
  ...props
}) => {
  const hasSoundtrack = hasStaticAsset(SOUNDTRACK_PATH);
  const matchdayImage =
    props.playerImage === 'assets/portraits/player-1.png' &&
    hasStaticAsset(MATCHDAY_PORTRAIT)
      ? MATCHDAY_PORTRAIT
      : props.playerImage;

  return (
    <>
      <AbsoluteFill
        style={{ backgroundColor: '#0B0B0D' }}
        durationInFrames={1187}
      >
        {hasSoundtrack && <Audio src={staticFile(SOUNDTRACK_PATH)} />}

        <Series>
          {/* 00–05s (150 frames): IT STARTS HERE. */}
          <Series.Sequence durationInFrames={cuts[0]}>
            <VideoClipSlot
              jumpCuts={jumpCuts[0]}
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
          <Series.Sequence durationInFrames={cuts[1]}>
            <VideoClipSlot
              jumpCuts={jumpCuts[1]}
              src="assets/video/clip-1b.mp4"
              fallbackKeyframe="assets/keyframes/key-1b.png"
              durationInFrames={75}
              label="SCENE 1B · HANDS & BREATH"
              accentColor={props.accentColor}
            />
          </Series.Sequence>

          {/* 05–10s (150 frames): Match intensity */}
          <Series.Sequence durationInFrames={cuts[2]}>
            <VideoClipSlot
              jumpCuts={jumpCuts[2]}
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
          <Series.Sequence durationInFrames={cuts[3]}>
            <VideoClipSlot
              jumpCuts={jumpCuts[3]}
              src="assets/video/clip-2b.mp4"
              fallbackKeyframe="assets/keyframes/key-2b.png"
              durationInFrames={75}
              label="SCENE 2B · SHOULDER COLLISION"
              accentColor={props.accentColor}
            />
          </Series.Sequence>

          {/* 10–15s (150 frames): Reactive goal graphic 1-1 -> 2-1 */}
          <Series.Sequence durationInFrames={cuts[4]}>
            <HitAccent hits={hits[4]}>
              <ScoreTicker {...props} />
            </HitAccent>
          </Series.Sequence>

          {/* 15–20s (150 frames): FEEL EVERY SECOND. */}
          <Series.Sequence durationInFrames={cuts[5]}>
            <VideoClipSlot
              jumpCuts={jumpCuts[5]}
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
          <Series.Sequence durationInFrames={cuts[6]}>
            <VideoClipSlot
              jumpCuts={jumpCuts[6]}
              src="assets/video/clip-3b.mp4"
              fallbackKeyframe="assets/keyframes/key-3b.png"
              durationInFrames={45}
              label="SCENE 3B · FRUSTRATION"
              accentColor={props.accentColor}
            />
          </Series.Sequence>
          <Series.Sequence durationInFrames={cuts[7]}>
            <VideoClipSlot
              jumpCuts={jumpCuts[7]}
              src="assets/video/clip-3c.mp4"
              fallbackKeyframe="assets/keyframes/key-3c.png"
              durationInFrames={45}
              label="SCENE 3C · CROWD ERUPTION"
              accentColor={props.accentColor}
            />
          </Series.Sequence>

          {/* 20–34s (420 frames): Data-driven templates in action */}
          <Series.Sequence durationInFrames={cuts[8]}>
            <HitAccent hits={hits[8]}>
              <PlayerStory {...props} />
            </HitAccent>
          </Series.Sequence>
          <Series.Sequence durationInFrames={cuts[9]}>
            <HitAccent hits={hits[9]}>
              <MatchdayCard {...props} playerImage={matchdayImage} />
            </HitAccent>
          </Series.Sequence>

          {/* 29.6–40s: Brand reveal and final bass hits */}
          <Series.Sequence durationInFrames={cuts[10]}>
            <KineticText
              text="BEYOND THE SCORE"
              subtext="EVERY MOMENT. EVERY EMOTION. EVERY GAME."
              accent={props.accentColor}
              accentBeatFrames={bounceFrames}
              solidBackground
            />
          </Series.Sequence>
        </Series>
      </AbsoluteFill>
      <Marker from={950}>
        start bouncing of the SCORE text to the sound of the bass here
      </Marker>
      <Marker from={1115}>
        end bouncing of the SCORE text to the sound of the bass here
      </Marker>
    </>
  );
};
