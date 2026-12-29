"use client";

import { useEffect, useRef } from "react";
import { usePrefersStill } from "@/hooks/usePrefersStill";
import { films, type FilmName } from "@/lib/media";

/**
 * Silent looping film that fills its parent. It rests while off screen or `paused`, and visitors who
 * prefer less movement see only its poster.
 */
export function AmbientVideo({
  name,
  paused = false,
  className = "",
}: {
  name: FilmName;
  paused?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const still = usePrefersStill();
  const { src, poster } = films[name];

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (paused) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      // Browsers may refuse to start a film, for example to save power. The poster stays on show.
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [paused, still]);

  const look = `absolute inset-0 h-full w-full bg-navy-deep object-cover ${className}`;
  if (still) {
    // The poster is already loaded and must match the film exactly, so it is used as it is.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt="" data-film={name} className={look} />;
  }
  return (
    <video
      ref={ref}
      aria-hidden
      data-film={name}
      autoPlay={!paused}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      src={src}
      className={look}
    />
  );
}
