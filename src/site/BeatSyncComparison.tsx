/* eslint-disable @remotion/warn-native-media-tag -- Public website: pre-rendered MP4s play in native video elements. */
import { useCallback, useEffect, useRef, useState } from "react";
import data from "../data/beatSyncEdits.json";
import type { Translation } from "../i18n/translations";

/** Rendered by `npm run render:beatsync`, one file per beat-sync mode. */
const MODES = ["off", "snap", "repace", "snap-repace"] as const;
type Mode = (typeof MODES)[number];
const file = (mode: Mode, ext: "mp4" | "jpg") =>
  `/assets/renders/beat-sync/${mode}.${ext}`;

const pct = (frame: number) => `${(frame / data.totalFrames) * 100}%`;

/** A cut "lands on a hit" when a hit of at least this strength sits on its frame. */
const hitFrames = new Set(
  data.onsets.filter(([, s]) => s >= 0.15).map(([f]) => f),
);

const statsOf = (mode: Mode) => {
  const shots = data.edits[mode];
  const cuts = shots.slice(1).map((s) => s.start);
  const changes = cuts.length + shots.reduce((n, s) => n + s.jumps.length, 0);
  return {
    changes,
    onBeat: cuts.filter((f) => hitFrames.has(f)).length,
    cuts: cuts.length,
    average: (data.filmEnd / (changes + 1) / data.fps).toFixed(1),
  };
};

type FullscreenVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

/**
 * The hero film in its four beat-sync modes, playing in step. The version
 * being heard leads; the others follow by nudging their playback speed, so
 * nothing seeks the audible video and its sound stays clean.
 */
export function BeatSyncComparison({
  t,
  sectionNumber,
}: {
  t: Translation["beatSync"];
  sectionNumber: string;
}) {
  const videos = useRef<Record<Mode, HTMLVideoElement | null>>({
    off: null,
    snap: null,
    repace: null,
    "snap-repace": null,
  });
  const stages = useRef<Record<Mode, HTMLDivElement | null>>({
    off: null,
    snap: null,
    repace: null,
    "snap-repace": null,
  });
  const seekRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [heard, setHeard] = useState<Mode>("off");
  const [playing, setPlaying] = useState(false);
  const [fullscreen, setFullscreen] = useState<Mode | null>(null);
  const heardRef = useRef<Mode>("off");
  heardRef.current = heard;

  const all = () =>
    MODES.map((m) => videos.current[m]).filter(
      (v): v is HTMLVideoElement => v !== null,
    );
  const lead = () => videos.current[heardRef.current];

  const showTime = (time: number) => {
    if (seekRef.current) seekRef.current.value = String(time);
    if (timeRef.current) timeRef.current.textContent = `${time.toFixed(1)} s`;
    if (headRef.current) headRef.current.style.left = pct(time * data.fps);
  };

  const seekAll = (time: number) => {
    for (const v of all()) {
      v.currentTime = time;
      v.playbackRate = 1;
    }
    showTime(time);
  };

  const togglePlay = useCallback(() => {
    const leader = lead();
    if (!leader) return;
    if (leader.paused) {
      const time = leader.currentTime;
      for (const v of all()) {
        v.currentTime = time;
        v.play().catch(() => {});
      }
      setPlaying(true);
    } else {
      for (const v of all()) v.pause();
      setPlaying(false);
    }
  }, []);

  // Playhead, and the followers' catch-up by playback speed.
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      const leader = lead();
      if (leader && !leader.paused) showTime(leader.currentTime);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    const sync = window.setInterval(() => {
      const leader = lead();
      if (!leader || leader.paused || leader.seeking) return;
      for (const v of all()) {
        if (v === leader) {
          v.playbackRate = 1;
          continue;
        }
        const drift = v.currentTime - leader.currentTime;
        if (Math.abs(drift) > 0.35) {
          v.currentTime = leader.currentTime;
          v.playbackRate = 1;
        } else if (Math.abs(drift) > 0.04) {
          v.playbackRate = drift > 0 ? 0.95 : 1.05;
        } else {
          v.playbackRate = 1;
        }
      }
    }, 250);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(sync);
    };
  }, []);

  // Pause when the section leaves the screen.
  useEffect(() => {
    const leader = videos.current.off;
    if (!leader || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !document.fullscreenElement) {
          for (const v of all()) v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0 },
    );
    observer.observe(leader.closest("section") ?? leader);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => {
      const el = document.fullscreenElement;
      setFullscreen(
        el ? (MODES.find((m) => stages.current[m] === el) ?? null) : null,
      );
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const enterFullscreen = (mode: Mode) => {
    setHeard(mode);
    heardRef.current = mode;
    const stage = stages.current[mode];
    const video = videos.current[mode] as FullscreenVideo | null;
    if (stage?.requestFullscreen) {
      stage.requestFullscreen().catch(() => video?.webkitEnterFullscreen?.());
    } else {
      // iPhone: only the video element itself can go full screen.
      video?.webkitEnterFullscreen?.();
    }
  };

  return (
    <section
      className="section-wrap beat-sync-section"
      id="beat-sync"
      aria-labelledby="beat-sync-title"
    >
      <div className="section-heading">
        <div className="eyebrow">
          <span>{sectionNumber}</span> / {t.kicker}
        </div>
        <h2 id="beat-sync-title">{t.title}</h2>
      </div>
      <p className="section-lede">{t.lede}</p>

      <div className="bs-controls">
        <button
          type="button"
          className="button button-lime bs-play"
          onClick={togglePlay}
        >
          {playing ? t.pause : t.play}
        </button>
        <input
          ref={seekRef}
          id="beat-sync-seek"
          type="range"
          min={0}
          max={data.totalFrames / data.fps}
          step={1 / data.fps}
          defaultValue={0}
          aria-label={t.position}
          onInput={(e) => seekAll(Number(e.currentTarget.value))}
        />
        <span ref={timeRef} className="bs-time">
          0.0 s
        </span>
      </div>

      <div className="bs-grid">
        {MODES.map((mode) => {
          const copy = t.versions[mode];
          const stats = statsOf(mode);
          const isHeard = heard === mode;
          return (
            <article
              key={mode}
              className={`bs-card${isHeard ? " is-heard" : ""}`}
            >
              <div
                className="bs-stage"
                ref={(el) => {
                  stages.current[mode] = el;
                }}
              >
                <video
                  ref={(el) => {
                    videos.current[mode] = el;
                  }}
                  src={file(mode, "mp4")}
                  poster={file(mode, "jpg")}
                  preload="none"
                  playsInline
                  muted={!isHeard}
                  aria-label={copy.name}
                  onEnded={() => {
                    if (mode === heardRef.current) {
                      for (const v of all()) v.pause();
                      setPlaying(false);
                    }
                  }}
                />
                {fullscreen === mode ? (
                  <div className="bs-stage-bar">
                    <strong>{copy.name}</strong>
                    <button type="button" onClick={togglePlay}>
                      {playing ? t.pause : t.play}
                    </button>
                    <button
                      type="button"
                      onClick={() => document.exitFullscreen().catch(() => {})}
                    >
                      {t.exitFullscreen}
                    </button>
                  </div>
                ) : null}
              </div>
              <h3>{copy.name}</h3>
              <p>{copy.what}</p>
              <dl className="bs-stats">
                <div>
                  <dt>{t.changes}</dt>
                  <dd>{stats.changes}</dd>
                </div>
                <div>
                  <dt>{t.onBeat}</dt>
                  <dd>
                    {stats.onBeat}/{stats.cuts}
                  </dd>
                </div>
                <div>
                  <dt>{t.average}</dt>
                  <dd>{stats.average} s</dd>
                </div>
              </dl>
              <div className="bs-actions">
                <button
                  type="button"
                  className="bs-listen"
                  aria-pressed={isHeard}
                  onClick={() => setHeard(mode)}
                >
                  {isHeard ? t.listening : t.listen}
                </button>
                <button
                  type="button"
                  className="bs-full"
                  onClick={() => enterFullscreen(mode)}
                  aria-label={`${t.fullscreen}: ${copy.name}`}
                >
                  {t.fullscreen}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <h3 className="bs-timeline-title">{t.timelineTitle}</h3>
      <p className="bs-timeline-lede">{t.timelineLede}</p>
      <div
        className="bs-timeline"
        onClick={(e) => {
          const track = e.currentTarget.querySelector(".bs-track");
          if (!track) return;
          const box = track.getBoundingClientRect();
          const x = (e.clientX - box.left) / box.width;
          if (x >= 0 && x <= 1) seekAll((x * data.totalFrames) / data.fps);
        }}
      >
        <div className="bs-row bs-beats">
          <span>{t.music}</span>
          <div className="bs-track">
            {data.onsets.map(([frame, strength]) => (
              <i
                key={frame}
                className={strength >= 0.4 ? "is-strong" : undefined}
                style={{
                  left: pct(frame),
                  height: `${Math.max(10, strength * 100)}%`,
                }}
              />
            ))}
          </div>
        </div>
        {MODES.map((mode) => {
          const shots = data.edits[mode];
          return (
            <div className="bs-row" key={mode}>
              <span>{t.versions[mode].name}</span>
              <div className="bs-track">
                {shots.slice(1).map((s) => (
                  <i
                    key={`c${s.start}`}
                    className="bs-cut"
                    style={{ left: pct(s.start) }}
                  />
                ))}
                {shots.flatMap((s) =>
                  s.jumps.map((f) => (
                    <i
                      key={`j${f}`}
                      className="bs-jump"
                      style={{ left: pct(f) }}
                    />
                  )),
                )}
                {shots.flatMap((s) =>
                  s.hits.map((f) => (
                    <i
                      key={`h${f}`}
                      className="bs-hit"
                      style={{ left: pct(f) }}
                    />
                  )),
                )}
              </div>
            </div>
          );
        })}
        <div className="bs-row">
          <span />
          <div className="bs-ticks">
            {[0, 10, 20, 30, 40].map((s) => (
              <span key={s} style={{ left: pct(s * data.fps) }}>
                {s} s
              </span>
            ))}
          </div>
        </div>
        <div className="bs-row bs-head-row" aria-hidden="true">
          <span />
          <div>
            <div ref={headRef} className="bs-head" />
          </div>
        </div>
      </div>
      <ul className="bs-key">
        <li className="bs-key-cut">{t.keyCut}</li>
        <li className="bs-key-jump">{t.keyJump}</li>
        <li className="bs-key-hit">{t.keyHit}</li>
        <li className="bs-key-beat">{t.keyBeat}</li>
      </ul>
      <p className="bs-note">{t.note}</p>
    </section>
  );
}
