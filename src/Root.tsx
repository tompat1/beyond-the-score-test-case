import React from 'react';
import { Composition } from 'remotion';
import { MatchDataSchema } from './data/matchData';
import { CasePresentation } from './compositions/CasePresentation';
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
        defaultProps={{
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
          playerImage: 'assets/portraits/player-2.png',
          accentColor: '#7B2CBF',
          stats: [
            { label: 'TOP SPEED', value: '34.8 KM/H' },
            { label: 'DISTANCE', value: '12.4 KM' },
            { label: 'HEART RATE PEAK', value: '194 BPM' },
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
        schema={MatchDataSchema}
        defaultProps={{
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
        }}
      />
    </>
  );
};
