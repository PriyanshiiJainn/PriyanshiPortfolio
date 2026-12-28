"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Pill } from "@/components/ui/Pill";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

/** Wordmark row, then a sticky tab nav that underlines the section in view. */
export function Header() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const tops = site.nav.map((l) => document.getElementById(l.href.slice(1))?.getBoundingClientRect().top ?? Infinity);
      setActive(atEnd ? tops.length - 1 : Math.max(0, tops.findLastIndex((t) => t <= 140)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="flex items-center justify-between pt-7">
        <a href="#hero" className="text-[26px] leading-none font-semibold tracking-[-0.045em]">
          {site.header.wordmark}
        </a>
        <Pill label={site.header.action.label} href={site.header.action.href} outline small arrow />
      </header>
      <nav aria-label="Primary" className="sticky top-0 z-20 mt-3 flex items-center justify-between border-b border-line bg-page py-4 sm:justify-start sm:gap-[26px]">
        {site.nav.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={i === active ? "true" : undefined}
            className={`border-b py-1 text-[13px] transition-colors sm:text-[15px] ${
              i === active ? "border-ink text-ink" : "border-transparent text-mut hover:text-ink"
            }`}
          >
            {l.label}
          </a>
        ))}
        <span className="sm:ml-auto">
          <ThemeToggle />
        </span>
      </nav>
    </>
  );
}
