"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

/** Floating pill nav over the banner, with a glass lens that slides to the hovered link, else the section in view. */
export function Dock() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const lens = hovered ?? active;

  useEffect(() => {
    const ids = site.nav.map((l) => l.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(ids.indexOf(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-3.5 z-10 flex justify-center px-1 sm:px-2">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-line bg-surface p-1 sm:gap-2 sm:p-1.5 md:p-2 shadow-[0_12px_34px_-14px_rgb(0_0_0/0.35),0_2px_6px_rgb(0_0_0/0.05)]"
      >
        <span className="hidden size-10 shrink-0 rounded-full border border-line-3 bg-surface p-0.5 md:block">
          <Image src={site.photo.src} alt="" width={36} height={36} className="size-full rounded-full object-cover" />
        </span>
        <div onMouseLeave={() => setHovered(null)} className="relative flex [--w:min(60px,calc((100vw-76px)/5))] sm:[--w:88px] md:[--w:96px]">
          <span
            aria-hidden
            className="glass-lens pointer-events-none absolute top-1 left-0 h-7 w-(--w) sm:left-[6px] sm:w-[calc(var(--w)-12px)] rounded-full transition-transform duration-500 ease-out-soft motion-reduce:transition-none md:h-8"
            style={{ transform: `translateX(calc(var(--w) * ${lens}))` }}
          />
          {site.nav.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setActive(i)}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              aria-current={i === active ? "true" : undefined}
              className={`relative z-[2] flex h-9 w-(--w) items-center justify-center text-[10.5px] whitespace-nowrap transition-colors duration-200 sm:text-[13px] md:h-10 md:text-[14px] ${
                i === lens ? "text-ink" : "text-nav-off"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </div>
  );
}
