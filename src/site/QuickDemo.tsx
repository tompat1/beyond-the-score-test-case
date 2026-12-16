import { useEffect, useRef, useState, type ComponentType } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { ScoreTicker, IMPACT_FRAME } from "../components/ScoreTicker";
import { ScorePost } from "../compositions/ScorePost";
import { validateGoalEvent, type MatchData } from "../data/matchData";
import { colors } from "../design/tokens";
import type { Translation } from "../i18n/translations";

/** Frame shown before the goal: entrance animations have settled, impact is 6 frames away. */
export const PRE_FRAME = IMPACT_FRAME - 6;
/** Frame shown when motion is reduced: the goal state has fully settled. */
const SETTLED_FRAME = 110;
const DURATION = 150;

export const GoalUpdate: ComponentType<MatchData> = (props) => (
  <ScorePost {...props} event="goal" />
);

type Output = {
  id: "goal916" | "goal45" | "goal11";
  component: ComponentType<MatchData>;
  width: number;
  height: number;
};

const outputs: Output[] = [
  { id: "goal916", component: ScoreTicker, width: 1080, height: 1920 },
  { id: "goal45", component: GoalUpdate, width: 1080, height: 1350 },
  { id: "goal11", component: GoalUpdate, width: 1080, height: 1080 },
];

export const demoAccents = [
  { label: "ACID LIME", hex: colors.lime },
  { label: "ELECTRIC VIOLET", hex: colors.violet },
  { label: "STUDIO ORANGE", hex: colors.orange },
];

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
};

export function QuickDemo({
  data,
  dataIsValid,
  t,
  onAccent,
  onOpenEditor,
}: {
  /** Canonical match data (last valid version from the shared editor state). */
  data: MatchData;
  dataIsValid: boolean;
  t: Translation["demo"];
  onAccent: (hex: string) => void;
  onOpenEditor: () => void;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const playerRefs = useRef<Array<PlayerRef | null>>([]);
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<"pre" | "goal">("pre");
  const reducedMotion = usePrefersReducedMotion();

  // Mount the players only when the section approaches the viewport, and
  // pause them whenever it scrolls out of view.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true);
        else playerRefs.current.forEach((player) => player?.pause());
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const forEachPlayer = (fn: (player: PlayerRef) => void) =>
    playerRefs.current.forEach((player) => player && fn(player));

  const simulate = () => {
    setPhase("goal");
    if (reducedMotion) {
      forEachPlayer((player) => {
        player.pause();
        player.seekTo(SETTLED_FRAME);
      });
      return;
    }
    forEachPlayer((player) => {
      player.pause();
      player.seekTo(PRE_FRAME);
    });
    forEachPlayer((player) => player.play());
  };

  const reset = () => {
    forEachPlayer((player) => {
      player.pause();
      player.seekTo(PRE_FRAME);
    });
    setPhase("pre");
  };

  const [home, away] = [data.homeTeam, data.awayTeam];
  const before = `${data.scoreBefore[0]}–${data.scoreBefore[1]}`;
  const after = `${data.scoreAfter[0]}–${data.scoreAfter[1]}`;
  const status =
    phase === "pre"
      ? t.statusPre(home, away, before, data.minuteBefore ?? data.minute)
      : t.statusGoal(data.scorer, data.minute, home, away, after);
  const eventIssue = validateGoalEvent(data);

  return (
    <section
      className="section-wrap demo-section"
      id="demo"
      ref={rootRef}
      aria-labelledby="demo-title"
    >
      <div className="section-heading">
        <div className="eyebrow">
          <span>05</span> / {t.kicker}
        </div>
        <h2 id="demo-title">{t.title}</h2>
      </div>
      <p className="section-lede">{t.lede}</p>

      <div className="demo-panel">
        <div className="demo-bar">
          <div className="demo-scoreboard" aria-hidden="true">
            <span className="demo-minute">
              {phase === "pre" ? (data.minuteBefore ?? "—") : data.minute}
            </span>
            <strong>
              {home} <em>{phase === "pre" ? before : after}</em> {away}
            </strong>
          </div>
          <span className="simulated-badge">{t.simulated}</span>
        </div>

        <div className="demo-controls">
          <div className="demo-actions">
            <button
              type="button"
              className="button button-lime demo-trigger"
              onClick={simulate}
              disabled={!mounted}
            >
              {phase === "pre" ? t.simulate : t.replay} <span>▶</span>
            </button>
            <button
              type="button"
              className="button button-outline"
              onClick={reset}
              disabled={!mounted || phase === "pre"}
            >
              {t.reset} <span>↺</span>
            </button>
          </div>
          <div className="demo-accents" role="group" aria-label={t.accent}>
            <span>{t.accent}</span>
            {demoAccents.map((accent) => {
              const active =
                data.accentColor.toUpperCase() === accent.hex.toUpperCase();
              return (
                <button
                  key={accent.hex}
                  type="button"
                  aria-pressed={active}
                  className={active ? "active" : ""}
                  onClick={() => onAccent(accent.hex)}
                >
                  <i style={{ backgroundColor: accent.hex }} /> {accent.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            className="demo-editor-link"
            onClick={onOpenEditor}
          >
            {t.openEditor}
          </button>
        </div>

        <p className="demo-status" role="status" aria-live="polite">
          {status}
          {reducedMotion && phase === "goal" ? ` ${t.statusReduced}` : ""}
        </p>
        {!dataIsValid && <p className="demo-warning">{t.invalidNote}</p>}
        {dataIsValid && eventIssue && (
          <p className="demo-warning">{t.eventNote}</p>
        )}

        <div className="demo-outputs">
          {outputs.map((output, index) => (
            <figure key={output.id} className={`demo-output demo-${output.id}`}>
              <div
                className="demo-frame"
                style={{ aspectRatio: `${output.width} / ${output.height}` }}
              >
                {mounted ? (
                  <Player
                    ref={(player) => {
                      playerRefs.current[index] = player;
                    }}
                    component={output.component}
                    inputProps={data}
                    durationInFrames={DURATION}
                    compositionWidth={output.width}
                    compositionHeight={output.height}
                    fps={30}
                    initialFrame={PRE_FRAME}
                    clickToPlay={false}
                    doubleClickToFullscreen={false}
                    spaceKeyToPlayOrPause={false}
                    // Goal templates are silent; no shared audio tags needed.
                    numberOfSharedAudioTags={0}
                    // Hold the final goal frame instead of jumping back to frame 0.
                    moveToBeginningWhenEnded={false}
                    style={{ width: "100%", height: "100%" }}
                  />
                ) : (
                  <span className="demo-loading">{t.loading}</span>
                )}
              </div>
              <figcaption>
                <strong>{t.outputLabels[output.id]}</strong>
                <span>{t.outputNotes[output.id]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="demo-note">{t.honestNote}</p>
      </div>
    </section>
  );
}
