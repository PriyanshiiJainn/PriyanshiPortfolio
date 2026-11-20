"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Photo } from "@/components/ui/Photo";

const face = "absolute inset-0 overflow-hidden rounded-2xl [backface-visibility:hidden]";

/**
 * Signature effect (desktop only): the portrait sits at the bottom of the hero,
 * stays pinned while you scroll, rises into place and does a full 3D flip,
 * landing centred in the bio section. Children are the Hero and Bio sections.
 */
export function PhotoScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const y = useTransform(scrollYProgress, [0, 1], ["30%", "0%"]);

  return (
    <div ref={ref} className="relative">
      {children}
      <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
        <div className="sticky top-0 flex h-svh items-end justify-center pb-5 [perspective:1200px]">
          <motion.div
            style={reduce ? undefined : { rotateY, y }}
            className="relative aspect-[400/456] h-[min(456px,55svh)] [transform-style:preserve-3d]"
          >
            <div className={face}>
              <Photo eager />
            </div>
            <div className={`${face} [transform:rotateY(180deg)]`}>
              <Photo grayscale decorative eager />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
