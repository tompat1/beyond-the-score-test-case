/* eslint-disable @remotion/warn-native-media-tag -- Public website: a screen recording in a native video element. */
import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster: string;
  label: string;
};

/**
 * Muted screen recording of Remotion Studio. Nothing is downloaded until the
 * clip is near the viewport; it plays only while visible, and never starts on
 * its own when the visitor prefers reduced motion (the controls still work).
 */
export const StudioWalkthrough = ({ src, poster, label }: Props) => {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduce.matches) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className="studio-walkthrough-video"
      src={src}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      controls
      aria-label={label}
    />
  );
};
