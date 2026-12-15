# BEYOND THE SCORE — Projektöversikt, AI-promptar & Remotion-kodpaket

> **Instruktion för Antigravity / AI-agent:**
>
> Skapa filstrukturen under sektion **3. Remotion-kodbas** i projektets rotmapp (`beyond-the-score-test-case/`). Säkerställ att katalogerna `public/assets/video`, `public/assets/portraits` och `public/assets/audio` finns skapade.

## 1. Koncept & Art Direction

**Projektnamn:** `BEYOND THE SCORE`

**Tagline:** *Every moment. Every emotion. Every game.*

**Format:** 40-sekunders Hero-film (`9:16`) kombinerat med ett datadrivet innehållssystem i Remotion (`9:16`, `4:5`, `1:1`, `16:9`).

### Visuella tokens

* **Färgpalett:**

  * Carbon Black: `#0B0B0D`

  * Chalk White: `#F4F4F0`

  * Acid Lime: `#CCFF00` (Primär accent)

  * Electric Violet: `#7B2CBF` (Sekundär accent)

* **Typografi:**

  * Rubriker & Siffror: `Barlow Condensed` (700, 800, 900)

  * Metadata & Statistik: `JetBrains Mono` (500, 700)

### Storyboard (40s / 1200 frames @ 30fps)

| Tid | Frames | Scen | Källa | 
| ----- | ----- | ----- | ----- | 
| `00–05s` | `0–150` | **IT STARTS HERE.** Närbilder på ögon, händer och andning i mörker. | Google Flow (`clip-1a`, `clip-1b`) + Remotion | 
| `05–10s` | `150–300` | **EVERY SPRINT.** Matchintensitet, grässprut och närkamp. | Google Flow (`clip-2a`, `clip-2b`) + Remotion | 
| `10–15s` | `300–450` | **GOAL! (1–1 → 2–1).** Reaktiv målgrafik och kinetisk typografi. | Remotion (`ScoreTicker.tsx`) | 
| `15–20s` | `450–600` | **FEEL EVERY SECOND.** Eufori, frustration och publikens extas. | Google Flow (`clip-3a`–`3c`) + Remotion | 
| `20–34s` | `600–1020` | **Innehållssystem i drift.** Player of the Match & Matchday-kort. | Remotion (`PlayerStory`, `MatchdayCard`) | 
| `34–40s` | `1020–1200` | **BEYOND THE SCORE.** Brand reveal & portfolio-signatur. | Remotion (`KineticText`) | 

## 2. AI-produktion (Nano Banana Pro / 3 & Google Flow)

### Gemensam stilnyckel (`[STYLE LOCK]`)

Lägg till i slutet av alla keyframe-promptar för konsekvent 35mm-kornighet och ljussättning:

```
Shot on 35mm Kodak Vision3 500T film, heavy natural film grain, anamorphic lens, deep carbon black shadows (#0B0B0D), raw editorial sports photography, high contrast chiaroscuro stadium lighting, subtle acid-lime and electric-violet LED rim light reflections, hyper-realistic skin texture, vertical 9:16 framing.

```

### Scen 1 (00–05s): *IT STARTS HERE.*

* **Klipp 1A — Keyframe (Style Anchor):**

  `Extreme macro close-up of a focused football player's eyes in a pitch-black stadium tunnel, glistening sweat droplets on brow, intense determination, single sharp beam of cold chalk-white spotlight cutting across the iris, deep shadow obscuring the rest of the face, [STYLE LOCK]`

* **Klipp 1A — Rörelse (Image-to-Video):**

  `Slow subtle push-in macro camera movement, micro-tremor in the eyelid, a single bead of sweat slowly rolling down the temple, subtle flicker of distant stadium lights reflecting in the pupil, 24fps cinematic slow motion.`

* **Klipp 1B — Keyframe:**

  `Tight close-up of an athlete's taped hands clenching tightly at waist level in darkness, visible white vapor of heavy breathing exhaled into cold night air in the background, dramatic rim lighting outlining knuckles and jersey fabric, [STYLE LOCK]`

* **Klipp 1B — Rörelse (Image-to-Video):**

  `Hands clench tighter with sudden tension as a plume of cold breath drifts upward through a shaft of light, subtle handheld camera breathing, moody atmospheric motion.`

### Scen 2 (05–10s): Matchintensitet

* **Klipp 2A — Keyframe:**

  `Ultra-low-angle action shot of football cleats tearing violently into wet dark turf during an explosive sprint, blades of grass, mud, and water droplets frozen mid-air, blazing stadium floodlights creating dramatic backlight flare through mist, [STYLE LOCK]`

* **Klipp 2A — Rörelse (Image-to-Video):**

  `High-speed tracking shot skimming just above the wet grass, speed-ramp from ultra-slow motion as cleats strike the turf into a sudden violent burst forward, flying water droplets and motion blur.`

* **Klipp 2B — Keyframe:**

  `Dynamic tight handheld action shot of two athletes colliding shoulder-to-shoulder mid-stride on a rain-slicked pitch at night, strained muscles, flying sweat, dramatic stadium rim light separating silhouettes from the pitch-black background, [STYLE LOCK]`

* **Klipp 2B — Rörelse (Image-to-Video):**

  `Whip-pan camera impact following the shoulder collision, intense kinetic motion blur, sweat spraying off jerseys in slow motion, raw documentary sports camera shake.`

### Scen 3 (15–20s): *FEEL EVERY SECOND.*

* **Klipp 3A — Keyframe (Eufori):**

  `Raw medium close-up of an exhausted athlete roaring in pure euphoria after scoring a winning goal, veins visible on neck, rain and sweat flying off hair, head tilted back, dramatic stadium floodlights and subtle acid-lime LED stadium board glow in the dark background, [STYLE LOCK]`

* **Klipp 3A — Rörelse (Image-to-Video):**

  `Handheld camera rushes toward the screaming athlete, subtle orbit motion, rain droplets suspended in backlighting, visceral emotional intensity, 60fps slowed to 24fps.`

* **Klipp 3B — Keyframe (Frustration):**

  `Poignant close-up of an opposing player standing alone in deep shadow with hands resting on top of head in disbelief and exhaustion, heavy chest breathing, drenched jersey, cool electric-violet ambient stadium haze behind, [STYLE LOCK]`

* **Klipp 3B — Rörelse (Image-to-Video):**

  `Slow steady camera drift sideways, athlete slowly lowers gaze toward the ground, chest heaving with heavy breath, atmospheric stadium mist drifting past.`

* **Klipp 3C — Keyframe (Publik):**

  `Over-the-shoulder wide-angle shot from inside a packed night stadium stand erupting in celebration, silhouettes of fans with arms raised against blazing floodlights, subtle flare and smoke, deep contrast, [STYLE LOCK]`

* **Klipp 3C — Rörelse (Image-to-Video):**

  `Energetic handheld camera shake as the crowd jumps in unison, flares of stadium light pulsing through haze, authentic documentary sports atmosphere.`

### Spelarporträtt till Remotion-mallar (Nano Banana Pro / 3)

* **Porträtt 1 (`public/assets/portraits/player-1.png`):**

  `Editorial studio sports portrait of a confident young athlete looking directly into the lens, arms crossed, wearing a sleek matte black jersey, dramatic split lighting with sharp chalk-white key light on one side and crisp acid-lime (#CCFF00) rim light on the other, isolated on a solid pure carbon black (#0B0B0D) background, sharp focus, 85mm portrait lens, subtle 35mm grain, vertical 9:16 framing.`

* **Porträtt 2 (`public/assets/portraits/player-2.png`):**

  `Dramatic profile portrait of an athlete looking upward toward stadium lights, sweat on jawline, dark minimalist sportswear, electric-violet (#7B2CBF) backlight highlighting the silhouette against a solid pure carbon black (#0B0B0D) background, high contrast editorial sports campaign aesthetic, 85mm lens, vertical 9:16 framing.`

### Ljudspår (40s / 130 BPM — Flow Music / ElevenLabs)

```
40-second cinematic modern sports trailer track, 130 BPM. 0-5s: minimalist sub-bass pulse and realistic tense human heartbeat with distant muffled stadium ambiance. 5-10s: sharp industrial percussion, ticking hi-hats, and rising analog synth tension. 10-15s: sudden percussive impact hit and rising riser sweep. 15-34s: heavy driving dark electronic bassline, punchy kick drum, distorted atmospheric synth stabs, and distant crowd roar texture. 34-40s: abrupt drop into a deep resonant sub-bass hit and echoing metallic tail.

```

## 3. Remotion-kodbas

### Filstruktur

```
beyond-the-score-test-case/
├── .gitignore
├── README.md
├── public/
│   └── assets/
│       ├── audio/
│       ├── portraits/
│       └── video/
└── src/
    ├── data/
    │   └── matchData.ts
    ├── components/
    │   ├── KineticText.tsx
    │   └── ScoreTicker.tsx
    ├── compositions/
    │   ├── HeroFilm40s.tsx
    │   ├── MatchdayCard.tsx
    │   ├── PlayerStory.tsx
    │   └── ScorePost.tsx
    └── Root.tsx

```

### `src/data/matchData.ts`

```tsx
import { z } from 'zod';

export const MatchDataSchema = z.object({
  campaignTag: z.string(),
  homeTeam: z.string(),
  awayTeam: z.string(),
  scoreBefore: z.tuple([z.number(), z.number()]),
  scoreAfter: z.tuple([z.number(), z.number()]),
  minute: z.string(),
  scorer: z.string(),
  matchDate: z.string(),
  kickoff: z.string(),
  venue: z.string(),
  playerImage: z.string(),
  accentColor: z.enum(['#CCFF00', '#7B2CBF']),
  stats: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
    })
  ),
});

export type MatchData = z.infer<typeof MatchDataSchema>;

export const defaultMatchData: MatchData = {
  campaignTag: 'BEYOND THE SCORE',
  homeTeam: 'STHLM ATHLETIC',
  awayTeam: 'NORDIC UNITED',
  scoreBefore: [1, 1],
  scoreAfter: [2, 1],
  minute: "89'",
  scorer: 'LINDQVIST #10',
  matchDate: 'SAT 19 DEC',
  kickoff: '20:45 CET',
  venue: 'ARENA NORD · STOCKHOLM',
  playerImage: 'assets/portraits/player-1.png',
  accentColor: '#CCFF00',
  stats: [
    { label: 'TOP SPEED', value: '34.8 KM/H' },
    { label: 'DISTANCE', value: '12.4 KM' },
    { label: 'HEART RATE PEAK', value: '194 BPM' },
  ],
};
```

### `src/components/KineticText.tsx`

```tsx
import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

interface KineticTextProps {
  text: string;
  subtext?: string;
  accent?: string;
  align?: 'center' | 'bottom';
  solidBackground?: boolean;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  subtext,
  accent = '#CCFF00',
  align = 'center',
  solidBackground = false,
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
                  )}px) scale(${interpolate(wordSpring, [0, 1], [0.92, 1])})`,
                  opacity: wordSpring,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* Accent-linje */}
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
```

### `src/components/ScoreTicker.tsx`

```tsx
import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { MatchData } from '../data/matchData';

const IMPACT_FRAME = 30;

export const ScoreTicker: React.FC<MatchData> = ({
  campaignTag,
  homeTeam,
  awayTeam,
  scoreBefore,
  scoreAfter,
  minute,
  scorer,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isGoal = frame >= IMPACT_FRAME;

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
            color: isGoal ? '#0B0B0D' : '#F4F4F0',
            fontWeight: 700,
          }}
        >
          {isGoal ? `LIVE · ${minute}` : "LIVE · 88'"}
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
              {scoreBefore[0]}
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
              {scoreAfter[0]}
            </div>
          </div>

          <div
            style={{
              fontSize: 180,
              fontWeight: 800,
              color: 'rgba(244,244,240,0.35)',
            }}
          >
            —
          </div>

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
            {isGoal ? scoreAfter[1] : scoreBefore[1]}
          </div>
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
                  color: '#0B0B0D',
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
```

### `src/compositions/PlayerStory.tsx`

```tsx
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
            mixBlendMode: 'lighten',
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(to top, #0B0B0D 22%, rgba(11,11,13,0.88) 42%, transparent 68%)',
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
            color: '#0B0B0D',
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
            fontSize: 136,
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
```

### `src/compositions/MatchdayCard.tsx`

```tsx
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

      {/* Bakgrundsporträtt */}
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

      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(11,11,13,0.85) 0%, rgba(11,11,13,0.35) 45%, #0B0B0D 92%)',
        }}
      />

      {/* Topp-header */}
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

      {/* Center / Nedre matchup-block */}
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
            color: '#0B0B0D',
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
            fontSize: 124,
            fontWeight: 900,
            lineHeight: 0.88,
            textTransform: 'uppercase',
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
            fontSize: 124,
            fontWeight: 900,
            lineHeight: 0.88,
            textTransform: 'uppercase',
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
```

### `src/compositions/ScorePost.tsx`

```tsx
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
```

### `src/compositions/HeroFilm40s.tsx`

```tsx
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Series,
  staticFile,
} from 'remotion';
import { MatchData } from '../data/matchData';
import { KineticText } from '../components/KineticText';
import { ScoreTicker } from '../components/ScoreTicker';
import { PlayerStory } from './PlayerStory';
import { MatchdayCard } from './MatchdayCard';

export const HeroFilm40s: React.FC<MatchData> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B0B0D' }}>
      <Audio src={staticFile('assets/audio/soundtrack-40s.mp3')} />

      <Series>
        {/* 00–05s (150 frames): IT STARTS HERE. */}
        <Series.Sequence durationInFrames={75}>
          <OffthreadVideo src={staticFile('assets/video/clip-1a.mp4')} />
          <KineticText text="IT STARTS HERE." align="bottom" accent={props.accentColor} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={75}>
          <OffthreadVideo src={staticFile('assets/video/clip-1b.mp4')} />
        </Series.Sequence>

        {/* 05–10s (150 frames): Matchintensitet */}
        <Series.Sequence durationInFrames={75}>
          <OffthreadVideo src={staticFile('assets/video/clip-2a.mp4')} />
          <KineticText text="EVERY SPRINT." align="bottom" accent={props.accentColor} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={75}>
          <OffthreadVideo src={staticFile('assets/video/clip-2b.mp4')} />
        </Series.Sequence>

        {/* 10–15s (150 frames): Reaktiv målgrafik 1-1 -> 2-1 */}
        <Series.Sequence durationInFrames={150}>
          <ScoreTicker {...props} />
        </Series.Sequence>

        {/* 15–20s (150 frames): FEEL EVERY SECOND. */}
        <Series.Sequence durationInFrames={60}>
          <OffthreadVideo src={staticFile('assets/video/clip-3a.mp4')} />
          <KineticText text="FEEL EVERY SECOND." align="bottom" accent={props.accentColor} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={45}>
          <OffthreadVideo src={staticFile('assets/video/clip-3b.mp4')} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={45}>
          <OffthreadVideo src={staticFile('assets/video/clip-3c.mp4')} />
        </Series.Sequence>

        {/* 20–34s (420 frames): Datadrivna mallar in action */}
        <Series.Sequence durationInFrames={210}>
          <PlayerStory {...props} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={210}>
          <MatchdayCard {...props} />
        </Series.Sequence>

        {/* 34–40s (180 frames): Brand reveal */}
        <Series.Sequence durationInFrames={180}>
          <KineticText
            text="BEYOND THE SCORE"
            subtext="EVERY MOMENT. EVERY EMOTION. EVERY GAME."
            accent={props.accentColor}
            solidBackground
          />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
```

### `src/Root.tsx`

```tsx
import React from 'react';
import { Composition } from 'remotion';
import { MatchDataSchema, defaultMatchData } from './data/matchData';
import { HeroFilm40s } from './compositions/HeroFilm40s';
import { MatchdayCard } from './compositions/MatchdayCard';
import { ScorePost } from './compositions/ScorePost';
import { PlayerStory } from './compositions/PlayerStory';
import { ScoreTicker } from './components/ScoreTicker';

export const RemotionRoot: React.FC = () => {
  const shared = {
    schema: MatchDataSchema,
    defaultProps: defaultMatchData,
    fps: 30,
  };

  return (
    <>
      <Composition
        id="HeroFilm-9x16"
        component={HeroFilm40s}
        durationInFrames={1200}
        width={1080}
        height={1920}
        {...shared}
      />
      <Composition
        id="GoalTicker-9x16"
        component={ScoreTicker}
        durationInFrames={150}
        width={1080}
        height={1920}
        {...shared}
      />
      <Composition
        id="PlayerOfTheMatch-9x16"
        component={PlayerStory}
        durationInFrames={240}
        width={1080}
        height={1920}
        {...shared}
      />
      <Composition
        id="MatchdayPoster-4x5"
        component={MatchdayCard}
        durationInFrames={150}
        width={1080}
        height={1350}
        {...shared}
      />
      <Composition
        id="ScoreGraphic-1x1"
        component={ScorePost}
        durationInFrames={150}
        width={1080}
        height={1080}
        {...shared}
      />
    </>
  );
};
```

### `.gitignore` (Lägg till för att hålla repot lätt)

```gitignore
node_modules
out
.remotion
public/assets/video/*.mp4
public/assets/audio/*.wav
```

### `README.md` (För `github.com/tompat1/beyond-the-score-test-case`)

```markdown
# BEYOND THE SCORE — AI-Powered Sports Content System

> **Every moment. Every emotion. Every game.**  
> A self-initiated campaign concept and programmatic video engine built with **Remotion**, **Google Flow (Veo)**, and **Nano Banana Pro / 3**.

## Overview
Instead of a static showreel, **BEYOND THE SCORE** combines raw, emotional AI-generated sports cinematography with a type-safe, data-driven motion system. By updating a single JSON/Zod schema (`src/data/matchData.ts`), teams, scores, player stats, and accent colors (`#CCFF00` Acid Lime / `#7B2CBF` Electric Violet) propagate automatically across all campaign formats:

- `HeroFilm-9x16` (40s full campaign cut mixing AI video + reactive motion graphics)
- `GoalTicker-9x16` (Reactive score transition `1–1 → 2–1`)
- `PlayerOfTheMatch-9x16` (Dynamic portrait + telemetry stats)
- `MatchdayPoster-4x5` (Social feed fixture card)
- `ScoreGraphic-1x1` (Full-time result graphic)

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Add media assets:**
   - Place AI video clips (`clip-1a.mp4` – `clip-3c.mp4`) in `public/assets/video/`
   - Place player portraits (`player-1.png`) in `public/assets/portraits/`
   - Place the 40s audio track (`soundtrack-40s.mp3`) in `public/assets/audio/`
3. **Launch Remotion Studio:**
   ```bash
   npm run dev
   ```
```