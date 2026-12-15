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
  accentColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a valid 6-digit hex color'),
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
