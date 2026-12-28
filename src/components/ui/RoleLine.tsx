"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Typewriter } from "./Typewriter";

/** Typed-out roles with a pause button at the right edge of the hero card. */
export function RoleLine() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex h-8 items-center justify-between gap-3">
      <p className="text-[15px] whitespace-nowrap text-mut-3">
        <Typewriter words={site.roles} paused={paused} />
      </p>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? site.hero.playLabel : site.hero.pauseLabel}
        className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-mut transition-colors hover:border-ink hover:text-ink motion-reduce:hidden"
      >
        <svg aria-hidden viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" className="size-3">
          {paused ? <path d="m4 2.500 5 3.500-5 3.500Z" /> : <path d="M4.200 2.500v7M7.800 2.500v7" />}
        </svg>
      </button>
    </div>
  );
}
