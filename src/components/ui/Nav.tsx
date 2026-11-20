"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { RollingText } from "./RollingText";
import { ease } from "./motion";

/** Floating dark pill: name on the left, "•••" button opening a dropdown of section links. */
export function Nav() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const dot = "absolute size-1 rounded-full bg-ink transition-all duration-300 motion-reduce:transition-none";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-5">
      <nav ref={ref} className="pointer-events-auto w-full max-w-[320px] rounded-xl bg-ink text-on-dark shadow-[0_8px_30px_rgb(0_0_0/0.12)]">
        <div className="flex h-12 items-center justify-between pr-2 pl-4">
          <Link href="/#hero-section" className="group text-base font-medium tracking-tight" onClick={() => setOpen(false)}>
            <RollingText text={site.shortName} />
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? site.nav.closeMenu : site.nav.openMenu}
            onClick={() => setOpen((o) => !o)}
            className="relative grid size-8 cursor-pointer place-items-center rounded-md bg-on-dark"
          >
            {/* three dots that fold into a dash when open */}
            <span className={`${dot} ${open ? "w-3.5 -translate-x-0" : "-translate-x-2"}`} />
            <span className={dot} />
            <span className={`${dot} ${open ? "w-3.5 translate-x-0" : "translate-x-2"}`} />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id="nav-menu"
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.4, ease }}
            >
              <ul className="border-t border-on-dark-line p-2">
                {site.nav.links.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.4, ease, delay: 0.08 + i * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex rounded-lg px-2 py-2 text-[22px] font-medium tracking-tight text-on-dark/60 transition-colors hover:bg-on-dark-line hover:text-on-dark"
                    >
                      <RollingText text={link.label} />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
