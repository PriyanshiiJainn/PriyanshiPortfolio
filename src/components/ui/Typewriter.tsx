"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 1600;

/**
 * Types each word, holds, deletes it, moves to the next, with a blinking cursor.
 * Screen readers get the full list once; reduced motion shows the first word still.
 */
export function Typewriter({ words, paused = false, className = "" }: { words: readonly string[]; paused?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const word = words[index % words.length];
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && text === word) delay = HOLD_MS;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce, paused]);

  return (
    <span className={className}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>
        {reduce ? words[0] : text}
        <span className="animate-blink ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] bg-current" />
      </span>
    </span>
  );
}
