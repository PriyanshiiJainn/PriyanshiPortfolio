"use client";

import { motion, useReducedMotion } from "motion/react";
import { ease } from "./motion";

type Tag = "h1" | "h2" | "h3" | "p" | "span";

type Props = {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
};

const word = {
  hidden: { opacity: 0, filter: "blur(10px)", y: "30%" },
  visible: { opacity: 1, filter: "blur(0px)", y: "0%", transition: { duration: 0.6, ease } },
};

/** Reveals text word by word (blur + fade + rise) when it scrolls into view. */
export function RevealText({ text, as = "h2", className, delay = 0, stagger = 0.05 }: Props) {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={{ visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <motion.span className="inline-block" variants={word}>
            {w}
          </motion.span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
