/**
 * Beat sync for edits: find the hits in a soundtrack, then move shot cuts
 * onto them.
 *
 * Pure functions with no Remotion imports, so they run in Studio, in a
 * render and in Node (see scripts/check-beat-sync.ts).
 */

export interface Onset {
  /** Video frame the hit lands on. */
  frame: number;
  /** 0–1, relative to the loudest hit in the track. */
  strength: number;
}

/** Two cascaded one-pole low-pass filters: keeps kick and bass. */
const lowPass = (input: Float32Array, sampleRate: number, cutoffHz: number) => {
  const alpha = 1 - Math.exp((-2 * Math.PI * cutoffHz) / sampleRate);
  const out = new Float32Array(input.length);
  let a = 0;
  let b = 0;
  for (let i = 0; i < input.length; i++) {
    a += alpha * (input[i] - a);
    b += alpha * (a - b);
    out[i] = b;
  }
  return out;
};

/** Log energy per video frame. */
const frameEnergy = (signal: Float32Array, hop: number, frames: number) => {
  const out = new Float32Array(frames);
  for (let f = 0; f < frames; f++) {
    const start = Math.floor(f * hop);
    const end = Math.min(signal.length, Math.floor((f + 1) * hop));
    let sum = 0;
    for (let i = start; i < end; i++) sum += signal[i] * signal[i];
    out[f] = Math.log1p(1000 * Math.sqrt(sum / Math.max(1, end - start)));
  }
  return out;
};

/** Rise in energy against the louder of the two frames before. */
const flux = (energy: Float32Array) => {
  const out = new Float32Array(energy.length);
  for (let f = 2; f < energy.length; f++) {
    out[f] = Math.max(0, energy[f] - Math.max(energy[f - 1], energy[f - 2]));
  }
  return out;
};

const normalize = (values: Float32Array) => {
  let max = 0;
  for (const v of values) max = Math.max(max, v);
  if (max > 0) for (let i = 0; i < values.length; i++) values[i] /= max;
  return values;
};

/**
 * Finds the hits in a track, one per video frame at most. Bass is weighted
 * over the full band, since cuts and bounces in this film follow the kick and
 * the bass.
 */
export const detectOnsets = (
  channels: Float32Array[],
  sampleRate: number,
  fps: number,
): Onset[] => {
  const length = channels[0]?.length ?? 0;
  if (length === 0) return [];

  const mono = new Float32Array(length);
  for (const channel of channels) {
    for (let i = 0; i < length; i++) mono[i] += channel[i] / channels.length;
  }

  const hop = sampleRate / fps;
  const frames = Math.floor(length / hop);
  const bass = normalize(
    flux(frameEnergy(lowPass(mono, sampleRate, 150), hop, frames)),
  );
  const full = normalize(flux(frameEnergy(mono, hop, frames)));
  const novelty = new Float32Array(frames);
  for (let f = 0; f < frames; f++) novelty[f] = 0.7 * bass[f] + 0.3 * full[f];
  normalize(novelty);

  const onsets: Onset[] = [];
  const PEAK_RADIUS = 3;
  const MEAN_RADIUS = 15;
  const MIN_GAP = 4;
  for (let f = 0; f < frames; f++) {
    const v = novelty[f];
    if (v < 0.08) continue;

    let isPeak = true;
    for (let d = -PEAK_RADIUS; d <= PEAK_RADIUS && isPeak; d++) {
      const g = f + d;
      if (g >= 0 && g < frames && novelty[g] > v) isPeak = false;
    }
    if (!isPeak) continue;

    let sum = 0;
    let n = 0;
    for (
      let g = Math.max(0, f - MEAN_RADIUS);
      g <= Math.min(frames - 1, f + MEAN_RADIUS);
      g++
    ) {
      sum += novelty[g];
      n++;
    }
    if (v < sum / n + 0.06) continue;

    const last = onsets.at(-1);
    if (last && f - last.frame < MIN_GAP) {
      if (v > last.strength)
        onsets[onsets.length - 1] = { frame: f, strength: v };
      continue;
    }
    onsets.push({ frame: f, strength: v });
  }
  return onsets;
};

export interface SnapOptions {
  /** How far a cut may move, in frames, either way. */
  window: number;
  /** Shortest shot allowed after snapping, in frames. */
  minShot?: number;
  /** Frame the cut list starts at. */
  offset?: number;
}

/**
 * Moves every cut between shots onto the strongest nearby hit. The first
 * shot's start and the last shot's end stay put, so the film keeps its
 * length. A cut with no hit in range stays where it was.
 */
export const snapCuts = (
  durations: readonly number[],
  onsets: readonly Onset[],
  { window, minShot = 15, offset = 0 }: SnapOptions,
): number[] => {
  const original: number[] = [offset];
  for (const d of durations) original.push(original.at(-1)! + d);
  const snapped = [...original];

  for (let i = 1; i < original.length - 1; i++) {
    const target = original[i];
    const earliest = snapped[i - 1] + minShot;
    const latest = original[i + 1] - minShot;
    let best = Math.min(Math.max(target, earliest), latest);
    let bestScore = -Infinity;
    for (const onset of onsets) {
      const distance = Math.abs(onset.frame - target);
      if (distance > window || onset.frame < earliest || onset.frame > latest)
        continue;
      const score = onset.strength * (1 - (0.5 * distance) / (window + 1));
      if (score > bestScore) {
        bestScore = score;
        best = onset.frame;
      }
    }
    snapped[i] = best;
  }

  return snapped.slice(1).map((end, i) => end - snapped[i]);
};

/** Hits strong enough to bounce on, between two frames. */
export const strongOnsetsBetween = (
  onsets: readonly Onset[],
  from: number,
  to: number,
  minStrength = 0.25,
) =>
  onsets
    .filter(
      (o) => o.frame >= from && o.frame <= to && o.strength >= minStrength,
    )
    .map((o) => o.frame);

/** What a shot is, which decides how re-pacing may change it. */
export type ShotKind = 'footage' | 'graphic' | 'reveal';

export interface RepaceOptions {
  /** How far a cut between shots may move to reach a hit, in frames. */
  reach: number;
  /** Hits at least this strong (0–1) get a jump cut or a hit accent. */
  hitStrength?: number;
  /** Shortest piece of footage between two jump cuts, in frames. */
  minPiece?: number;
}

export interface RepacedEdit {
  /** Shot lengths, in frames. */
  cuts: number[];
  /** Per shot: jump cuts inside the footage, relative to the shot's start. */
  jumpCuts: number[][];
  /** Per shot: hit accents inside a graphic, relative to the shot's start. */
  hits: number[][];
}

/** How much each kind of shot may shrink or grow, as a share of its length. */
const LENGTH_RANGE: Record<ShotKind, [number, number]> = {
  footage: [0.6, 1.5],
  graphic: [0.85, 1.25],
  reveal: [0.9, 1.2],
};

/**
 * Plans a new edit from the music. Cuts between shots go onto the strongest
 * hits in reach (chosen together, so one move never forces a bad one next
 * door). Footage then gets jump cuts on strong hits, so busy music cuts
 * faster and quiet music lets shots breathe. Graphics, which cannot be cut,
 * get a hit accent instead. The film keeps its length.
 */
export const repaceEdit = (
  durations: readonly number[],
  kinds: readonly ShotKind[],
  onsets: readonly Onset[],
  { reach, hitStrength = 0.4, minPiece = 12 }: RepaceOptions,
): RepacedEdit => {
  const original: number[] = [0];
  for (const d of durations) original.push(original.at(-1)! + d);
  const end = original.at(-1)!;
  const n = durations.length;

  const fits = (shot: number, length: number) => {
    const [lo, hi] = LENGTH_RANGE[kinds[shot]];
    return (
      length >= Math.ceil(durations[shot] * lo) &&
      length <= Math.floor(durations[shot] * hi)
    );
  };

  // Candidates per cut: the original frame (score 0) and every hit in reach.
  const candidates: { frame: number; score: number }[][] = [];
  for (let i = 1; i < n; i++) {
    const list = [{ frame: original[i], score: 0 }];
    for (const o of onsets) {
      const d = Math.abs(o.frame - original[i]);
      if (d === 0 || d > reach || o.strength < 0.15) continue;
      list.push({
        frame: o.frame,
        score: o.strength * (1 - (0.3 * d) / (reach + 1)),
      });
    }
    const exact = onsets.find((o) => o.frame === original[i]);
    if (exact) list[0].score = exact.strength;
    candidates.push(list);
  }

  // Best chain of cuts, cut by cut, keeping every shot within its range.
  type Step = { total: number; prev: number };
  const table: Step[][] = candidates.map((list) =>
    list.map(() => ({ total: -Infinity, prev: -1 })),
  );
  candidates[0].forEach((c, j) => {
    if (fits(0, c.frame)) table[0][j] = { total: c.score, prev: -1 };
  });
  for (let i = 1; i < candidates.length; i++) {
    candidates[i].forEach((c, j) => {
      candidates[i - 1].forEach((p, k) => {
        const before = table[i - 1][k].total;
        if (before === -Infinity || !fits(i, c.frame - p.frame)) return;
        if (before + c.score > table[i][j].total)
          table[i][j] = { total: before + c.score, prev: k };
      });
    });
  }
  const last = candidates.length - 1;
  let pick = -1;
  candidates[last].forEach((c, j) => {
    const t = table[last][j].total;
    if (
      t > -Infinity &&
      fits(n - 1, end - c.frame) &&
      (pick < 0 || t > table[last][pick].total)
    )
      pick = j;
  });
  if (pick < 0) {
    return {
      cuts: [...durations],
      jumpCuts: durations.map(() => []),
      hits: durations.map(() => []),
    };
  }
  const bounds = new Array<number>(n + 1);
  bounds[0] = 0;
  bounds[n] = end;
  for (let i = last; i >= 0; i--) {
    bounds[i + 1] = candidates[i][pick].frame;
    pick = table[i][pick].prev;
  }

  return fillShots(bounds, kinds, onsets, { hitStrength, minPiece });
};

/**
 * Adds re-pace's texture to a fixed set of cuts: jump cuts on strong hits
 * inside footage, hit accents on graphics. bounds are the cut frames, from 0
 * to the film's end.
 */
const fillShots = (
  bounds: readonly number[],
  kinds: readonly ShotKind[],
  onsets: readonly Onset[],
  { hitStrength, minPiece }: { hitStrength: number; minPiece: number },
): RepacedEdit => {
  const n = bounds.length - 1;
  const cuts = bounds.slice(1).map((b, i) => b - bounds[i]);
  const jumpCuts: number[][] = [];
  const hits: number[][] = [];
  for (let i = 0; i < n; i++) {
    const strong = onsets.filter(
      (o) =>
        o.strength >= hitStrength &&
        o.frame > bounds[i] &&
        o.frame < bounds[i + 1],
    );
    const inside: number[] = [];
    if (kinds[i] === 'footage') {
      let lastCut = bounds[i];
      for (const o of strong) {
        if (
          o.frame - lastCut >= minPiece &&
          bounds[i + 1] - o.frame >= minPiece
        ) {
          inside.push(o.frame - bounds[i]);
          lastCut = o.frame;
        }
      }
      jumpCuts.push(inside);
      hits.push([]);
    } else {
      jumpCuts.push([]);
      hits.push(
        kinds[i] === 'graphic' ? strong.map((o) => o.frame - bounds[i]) : [],
      );
    }
  }
  return { cuts, jumpCuts, hits };
};

/**
 * Snap, then re-pace's texture: the hand-made cuts move only as far as snap
 * allows, and the shots between them get jump cuts and hit accents.
 */
export const snapWithTexture = (
  durations: readonly number[],
  kinds: readonly ShotKind[],
  onsets: readonly Onset[],
  {
    window,
    hitStrength = 0.4,
    minPiece = 12,
  }: { window: number; hitStrength?: number; minPiece?: number },
): RepacedEdit => {
  const cuts = snapCuts(durations, onsets, { window });
  const bounds: number[] = [0];
  for (const d of cuts) bounds.push(bounds.at(-1)! + d);
  return fillShots(bounds, kinds, onsets, { hitStrength, minPiece });
};
