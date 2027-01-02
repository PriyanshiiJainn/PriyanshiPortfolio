"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const { loops, title } = site.hero.kitten;

/**
 * Yuzen for phones and tablets: a short recording of the live scene, made by scripts/record-yuzen.mjs.
 * Real phones were too slow for the live scene, or could not draw it at all; any phone plays a small video smoothly.
 * Its first frame shows at once, so the kitten is there even before, or without, the video.
 */
export function KittenLoop({ dark }: { dark: boolean }) {
  return (
    <div role="img" aria-label={title} className="absolute inset-0">
      <Sky name="day" on={!dark} />
      <Sky name="night" on={dark} />
    </div>
  );
}

/** One time of day. The two dissolve into each other on a theme switch; the hidden one loads only once it is needed. */
function Sky({ name, on }: { name: "day" | "night"; on: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [needed, setNeeded] = useState(on);
  const [playing, setPlaying] = useState(false);
  if (on && !needed) setNeeded(true);

  // Plays only while in view. A phone saving battery may refuse until the first touch, so that tries again.
  useEffect(() => {
    const el = video.current;
    if (!el || !on || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const play = () => {
      if (seen && el.paused) el.play().catch(() => {});
    };
    const io = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) play();
      else el.pause();
    });
    io.observe(el);
    const again = ["touchend", "click", "pageshow", "visibilitychange"];
    again.forEach((n) => window.addEventListener(n, play, { passive: true }));
    return () => {
      io.disconnect();
      again.forEach((n) => window.removeEventListener(n, play));
      el.pause();
    };
  }, [on, needed]);

  if (!needed) return null;
  const file = (shape: string, type: string) => `${loops}-${shape}-${name}.${type}`;
  return (
    <div className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${on ? "" : "opacity-0"}`}>
      <picture>
        <source media={WIDE} srcSet={file("wide", "webp")} />
        <img src={file("phone", "webp")} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
      </picture>
      <video
        ref={video}
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="auto"
        tabIndex={-1}
        aria-hidden
        onPlaying={() => setPlaying(true)}
        className={`pointer-events-none absolute inset-0 size-full object-cover ${playing ? "" : "opacity-0"}`}
      >
        <source media={WIDE} src={file("wide", "mp4")} type="video/mp4" />
        <source src={file("phone", "mp4")} type="video/mp4" />
      </video>
    </div>
  );
}

const WIDE = "(min-width: 481px)";
