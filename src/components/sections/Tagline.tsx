"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { site } from "@/content/site";

const text = "mx-auto max-w-[840px] text-center text-[28px] leading-[1.2] tracking-tight md:text-[40px]";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }}>{word}</motion.span>;
}

/**
 * One long sentence pinned in the middle of the screen; each word fades from
 * faint to full as you scroll through the section.
 */
export function Tagline() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.4", "end end"] });
  const words = site.tagline.split(" ");

  return (
    <section ref={ref} className="relative h-[200svh]">
      <div className="sticky top-0 flex h-svh items-center px-5">
        {reduce ? (
          <p className={text}>{site.tagline}</p>
        ) : (
          <p className={text} aria-label={site.tagline}>
            {words.map((w, i) => {
              // Spread the words over 10%–90% of the scroll so it starts and ends cleanly.
              const start = 0.1 + (i / words.length) * 0.8;
              const end = start + 0.8 / words.length;
              return (
                <span key={i} aria-hidden>
                  <Word word={w} progress={scrollYProgress} range={[start, end]} />
                  {i < words.length - 1 && " "}
                </span>
              );
            })}
          </p>
        )}
      </div>
    </section>
  );
}
