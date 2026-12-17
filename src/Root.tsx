import React from "react";
import { Composition } from "remotion";
import { z } from "zod";
import { HeroFilmSchema, MatchDataSchema } from "./data/matchData";
import { CasePresentation } from "./compositions/CasePresentation";
import { HeroFilm40s } from "./compositions/HeroFilm40s";
import { MatchdayCard } from "./compositions/MatchdayCard";
import { ScorePost } from "./compositions/ScorePost";
import { PlayerStory } from "./compositions/PlayerStory";
import { ScoreTicker } from "./components/ScoreTicker";
import {
  StudioWalkthroughFilm,
  StudioWalkthroughSchema,
  WALKTHROUGH_DURATION,
} from "./compositions/StudioWalkthroughFilm";

const ScorePostSchema = MatchDataSchema.extend({
  event: z.enum(["fulltime", "goal"]).optional(),
});

/**
 * defaultProps are written out inline on purpose: Remotion Studio can only
 * save edited props back to this file when they are plain object literals.
 * `npm run check:props` (part of `npm run lint`) fails if any of them drift
 * from defaultMatchData in src/data/matchData.ts, apart from the overrides
 * listed in scripts/check-root-props.mjs.
 */
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HeroFilm-9x16"
        component={HeroFilm40s}
        durationInFrames={1200}
        fps={30}
        width={1080}
        height={1920}
        schema={HeroFilmSchema}
        defaultProps={{
          campaignTag: "BEYOND THE SCORE",
          homeTeam: "STHLM ATHLETIC",
          awayTeam: "NORDIC UNITED",
          scoreBefore: [1, 1],
          scoreAfter: [2, 1],
          minuteBefore: "88'",
          minute: "89'",
          scorer: "LINDQVIST #10",
          matchDate: "SAT 19 DEC",
          kickoff: "20:45 CET",
          venue: "ARENA NORD · STOCKHOLM",
          playerImage: "assets/portraits/player-1.png",
          accentColor: "#CCFF00",
          stats: [
            { label: "TOP SPEED", value: "34.8 KM/H" },
            { label: "DISTANCE", value: "12.4 KM" },
            { label: "HEART RATE PEAK", value: "194 BPM" },
          ],
          beatSync: "off",
          beatSnapFrames: 8,
          repaceReachFrames: 24,
        }}
      />
      <Composition
        id="GoalTicker-9x16"
        component={ScoreTicker}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        schema={MatchDataSchema}
        defaultProps={{
          campaignTag: "BEYOND THE SCORE",
          homeTeam: "STHLM ATHLETIC",
          awayTeam: "NORDIC UNITED",
          scoreBefore: [1, 1],
          scoreAfter: [2, 1],
          minuteBefore: "88'",
          minute: "89'",
          scorer: "LINDQVIST #10",
          matchDate: "SAT 19 DEC",
          kickoff: "20:45 CET",
          venue: "ARENA NORD · STOCKHOLM",
          playerImage: "assets/portraits/player-1.png",
          accentColor: "#CCFF00",
          stats: [
            { label: "TOP SPEED", value: "34.8 KM/H" },
            { label: "DISTANCE", value: "12.4 KM" },
            { label: "HEART RATE PEAK", value: "194 BPM" },
          ],
        }}
      />
      <Composition
        id="PlayerOfTheMatch-9x16"
        component={PlayerStory}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
        schema={MatchDataSchema}
        defaultProps={{
          campaignTag: "BEYOND THE SCORE",
          homeTeam: "STHLM ATHLETIC",
          awayTeam: "NORDIC UNITED",
          scoreBefore: [1, 1],
          scoreAfter: [2, 1],
          minuteBefore: "88'",
          minute: "89'",
          scorer: "LINDQVIST #10",
          matchDate: "SAT 19 DEC",
          kickoff: "20:45 CET",
          venue: "ARENA NORD · STOCKHOLM",
          playerImage: "assets/portraits/player-1.png",
          accentColor: "#CCFF00",
          stats: [
            { label: "TOP SPEED", value: "34.8 KM/H" },
            { label: "DISTANCE", value: "12.4 KM" },
            { label: "HEART RATE PEAK", value: "194 BPM" },
          ],
        }}
      />
      <Composition
        id="MatchdayPoster-4x5"
        component={MatchdayCard}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1350}
        schema={MatchDataSchema}
        defaultProps={{
          campaignTag: "BEYOND THE SCORE",
          homeTeam: "STHLM ATHLETIC",
          awayTeam: "NORDIC UNITED",
          scoreBefore: [1, 1],
          scoreAfter: [2, 1],
          minuteBefore: "88'",
          minute: "89'",
          scorer: "LINDQVIST #10",
          matchDate: "SAT 19 DEC",
          kickoff: "20:45 CET",
          venue: "ARENA NORD · STOCKHOLM",
          // Override: the fixture card uses the profile portrait and violet accent.
          playerImage: "assets/portraits/player-2.png",
          accentColor: "#7B2CBF",
          stats: [
            { label: "TOP SPEED", value: "34.8 KM/H" },
            { label: "DISTANCE", value: "12.4 KM" },
            { label: "HEART RATE PEAK", value: "194 BPM" },
          ],
        }}
      />
      <Composition
        id="ScoreGraphic-1x1"
        component={ScorePost}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1080}
        schema={ScorePostSchema}
        defaultProps={{
          campaignTag: "BEYOND THE SCORE",
          homeTeam: "STHLM ATHLETIC",
          awayTeam: "NORDIC UNITED",
          scoreBefore: [1, 1],
          scoreAfter: [2, 1],
          minuteBefore: "88'",
          minute: "89'",
          scorer: "LINDQVIST #10",
          matchDate: "SAT 19 DEC",
          kickoff: "20:45 CET",
          venue: "ARENA NORD · STOCKHOLM",
          playerImage: "assets/portraits/player-1.png",
          accentColor: "#CCFF00",
          stats: [
            { label: "TOP SPEED", value: "34.8 KM/H" },
            { label: "DISTANCE", value: "12.4 KM" },
            { label: "HEART RATE PEAK", value: "194 BPM" },
          ],
          event: "fulltime",
        }}
      />
      <Composition
        id="GoalUpdate-4x5"
        component={ScorePost}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1350}
        schema={ScorePostSchema}
        defaultProps={{
          campaignTag: "BEYOND THE SCORE",
          homeTeam: "STHLM ATHLETIC",
          awayTeam: "NORDIC UNITED",
          scoreBefore: [1, 1],
          scoreAfter: [2, 1],
          minuteBefore: "88'",
          minute: "89'",
          scorer: "LINDQVIST #10",
          matchDate: "SAT 19 DEC",
          kickoff: "20:45 CET",
          venue: "ARENA NORD · STOCKHOLM",
          playerImage: "assets/portraits/player-1.png",
          accentColor: "#CCFF00",
          stats: [
            { label: "TOP SPEED", value: "34.8 KM/H" },
            { label: "DISTANCE", value: "12.4 KM" },
            { label: "HEART RATE PEAK", value: "194 BPM" },
          ],
          event: "goal",
        }}
      />
      <Composition
        id="CasePresentation-16x9"
        component={CasePresentation}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        schema={MatchDataSchema}
        defaultProps={{
          campaignTag: "BEYOND THE SCORE",
          homeTeam: "STHLM ATHLETIC",
          awayTeam: "NORDIC UNITED",
          scoreBefore: [1, 1],
          scoreAfter: [2, 1],
          minuteBefore: "88'",
          minute: "89'",
          scorer: "LINDQVIST #10",
          matchDate: "SAT 19 DEC",
          kickoff: "20:45 CET",
          venue: "ARENA NORD · STOCKHOLM",
          playerImage: "assets/portraits/player-1.png",
          accentColor: "#CCFF00",
          stats: [
            { label: "TOP SPEED", value: "34.8 KM/H" },
            { label: "DISTANCE", value: "12.4 KM" },
            { label: "HEART RATE PEAK", value: "194 BPM" },
          ],
        }}
      />
      <Composition
        id="StudioWalkthrough-16x10"
        component={StudioWalkthroughFilm}
        durationInFrames={WALKTHROUGH_DURATION}
        fps={30}
        width={1440}
        height={900}
        schema={StudioWalkthroughSchema}
        defaultProps={{ lang: "en" as const, voiceover: true }}
      />
    </>
  );
};
