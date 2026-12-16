/* eslint-disable @remotion/warn-native-media-tag -- Public website: pre-rendered MP4s play in native video elements. */
import manifest from "../data/renderManifest.json";
import type { Translation } from "../i18n/translations";

type Item = (typeof manifest.items)[number];

const ratioOf = (item: Item) => {
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const d = gcd(item.width, item.height);
  return `${item.width / d}:${item.height / d}`;
};

const sizeLabel = (bytes: number) =>
  bytes >= 1e6
    ? `${(bytes / 1e6).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1e3))} KB`;

/** Hero film first in the source order, shown last: it already plays at the top of the page. */
const order = [
  "GoalTicker-9x16",
  "GoalUpdate-4x5",
  "PlayerOfTheMatch-9x16",
  "MatchdayPoster-4x5",
  "ScoreGraphic-1x1",
  "CasePresentation-16x9",
  "HeroFilm-9x16",
];

export function OutputGallery({
  t,
  sectionNumber,
}: {
  t: Translation["outputs"];
  sectionNumber: string;
}) {
  const items = order
    .map((id) => manifest.items.find((item) => item.id === id))
    .filter((item): item is Item => Boolean(item));

  return (
    <section
      className="section-wrap outputs-section"
      id="outputs"
      aria-labelledby="outputs-title"
    >
      <div className="section-heading">
        <div className="eyebrow">
          <span>{sectionNumber}</span> / {t.kicker}
        </div>
        <h2 id="outputs-title">{t.title}</h2>
      </div>
      <p className="section-lede">{t.lede}</p>

      <div className="output-grid">
        {items.map((item) => {
          const copy = t.items[item.id];
          const ratio = ratioOf(item);
          const isHero = item.id === "HeroFilm-9x16";
          const shape =
            item.width > item.height
              ? "wide"
              : item.width === item.height
                ? "square"
                : item.height / item.width > 1.5
                  ? "tall"
                  : "portrait";
          return (
            <article key={item.id} className={`output-card output-${shape}`}>
              <div className="output-media">
                {isHero ? (
                  <a
                    href="#top"
                    className="output-hero-link"
                    aria-label={`${copy.title} — ${t.watchAbove}`}
                  >
                    <img src={`/${item.poster}`} alt="" loading="lazy" />
                    <span>{t.watchAbove}</span>
                  </a>
                ) : (
                  <video
                    src={`/${item.file}`}
                    poster={`/${item.poster}`}
                    controls
                    playsInline
                    preload="none"
                    aria-label={`${copy.title}, ${ratio}, ${item.durationSec} s`}
                  />
                )}
              </div>
              <div className="output-meta">
                <div className="output-specs">
                  <span className="output-ratio">{ratio}</span>
                  <span>
                    {item.width}×{item.height} · {item.durationSec}s ·{" "}
                    {item.audio ? t.withAudio : t.noAudio}
                  </span>
                </div>
                <h3>{copy.title}</h3>
                <p>{copy.body}</p>
                <p className="output-channel">
                  <span>{t.designedFor}</span> {copy.channel}
                </p>
                <a className="output-download" href={`/${item.file}`} download>
                  {t.download} · {sizeLabel(item.bytes)} ↓
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <p className="outputs-note">{t.renderNote}</p>

      <div className="post-copy">
        <h3>{t.postsTitle}</h3>
        <p className="post-copy-note">{t.postsNote}</p>
        <div className="post-copy-grid">
          {t.posts.map((post) => (
            <blockquote
              key={`${post.channel}-${post.lang}`}
              lang={post.lang.toLowerCase()}
            >
              <span>
                {post.channel} · {post.lang}
              </span>
              <p>{post.text}</p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
