import React from 'react';
import { Composition } from 'remotion';
import { MatchDataSchema, defaultMatchData } from './data/matchData';
import { HeroFilm40s } from './compositions/HeroFilm40s';
import { MatchdayCard } from './compositions/MatchdayCard';
import { ScorePost } from './compositions/ScorePost';
import { PlayerStory } from './compositions/PlayerStory';
import { ScoreTicker } from './components/ScoreTicker';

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
        durationInFrames={240}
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
        defaultProps={defaultMatchData}
      />
      <Composition
        id="ScoreGraphic-1x1"
        component={ScorePost}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1080}
        schema={MatchDataSchema}
        defaultProps={defaultMatchData}
      />
    </>
  );
};
