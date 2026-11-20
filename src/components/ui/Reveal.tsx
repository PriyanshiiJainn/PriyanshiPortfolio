"use client";

import { motion, useReducedMotion } from "motion/react";
import { blurIn, ease } from "./motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** Fades a block in from a blur when it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={blurIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
