import React from "react";
import { Composition } from "remotion";
import { z } from "zod";
import { MatchDataSchema, defaultMatchData } from "./data/matchData";
import { colors } from "./design/tokens";
import { CasePresentation } from "./compositions/CasePresentation";
import { HeroFilm40s } from "./compositions/HeroFilm40s";
import { MatchdayCard } from "./compositions/MatchdayCard";
import { ScorePost } from "./compositions/ScorePost";
import { PlayerStory } from "./compositions/PlayerStory";
import { ScoreTicker } from "./components/ScoreTicker";

const ScorePostSchema = MatchDataSchema.extend({
  event: z.enum(["fulltime", "goal"]).optional(),
});

/**
 * Every composition starts from the same canonical match data. Overrides are
 * intentional and kept next to the composition they belong to.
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
        schema={MatchDataSchema}
        defaultProps={defaultMatchData}
      />
      <Composition
        id="GoalTicker-9x16"
        component={ScoreTicker}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        schema={MatchDataSchema}
        defaultProps={defaultMatchData}
      />
      <Composition
        id="PlayerOfTheMatch-9x16"
        component={PlayerStory}
        durationInFrames={90}
        fps={30}
        width={1080}
        height={1920}
        schema={MatchDataSchema}
        defaultProps={defaultMatchData}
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
          ...defaultMatchData,
          // Fixture card uses the violet profile portrait.
          playerImage: "assets/portraits/player-2.png",
          accentColor: colors.violet,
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
        defaultProps={{ ...defaultMatchData, event: "fulltime" as const }}
      />
      <Composition
        id="GoalUpdate-4x5"
        component={ScorePost}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1350}
        schema={ScorePostSchema}
        defaultProps={{ ...defaultMatchData, event: "goal" as const }}
      />
      <Composition
        id="CasePresentation-16x9"
        component={CasePresentation}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        schema={MatchDataSchema}
        defaultProps={defaultMatchData}
      />
    </>
  );
};
