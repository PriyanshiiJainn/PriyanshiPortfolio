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
    <div className="pointer-events-none absolute inset-x-0 top-[18px] z-10 flex justify-center px-2">
      <nav
        aria-label="Primary"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-line sm:gap-1.5 bg-surface px-1.5 py-1.5 shadow-[0_12px_34px_-14px_rgb(0_0_0/0.35),0_2px_6px_rgb(0_0_0/0.05)]"
      >
        <span className="hidden size-8 shrink-0 rounded-full border border-line-3 bg-surface p-0.5 md:block">
          <Image src={site.photo.src} alt="" width={28} height={28} className="size-full rounded-full object-cover" />
        </span>
        <div onMouseLeave={() => setHovered(null)} className="relative flex [--w:min(59px,calc((100vw-80px)/5))] sm:[--w:80px] md:[--w:96px]">
          <span
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 h-8 w-(--w) rounded-full bg-[linear-gradient(160deg,rgb(255_255_255/0.55),rgb(236_240_250/0.18)_45%,rgb(255_255_255/0.35))] shadow-[inset_0_1px_1.5px_rgb(255_255_255/0.95),inset_0_-5px_8px_-4px_rgb(255_255_255/0.75),inset_0_-1px_rgb(90_100_130/0.1),0_0_0_1px_rgb(60_70_100/0.09),0_8px_16px_-8px_rgb(40_50_80/0.28),0_2px_4px_rgb(40_50_80/0.06)] dark:bg-none dark:bg-white/10 dark:shadow-[inset_0_1px_1px_rgb(255_255_255/0.16),0_0_0_1px_rgb(255_255_255/0.08)] transition-transform duration-500 ease-out-soft motion-reduce:transition-none"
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
              className={`relative z-[2] flex h-8 w-(--w) items-center justify-center text-[10.5px] whitespace-nowrap transition-colors duration-200 sm:text-[12.5px] md:text-[15px] ${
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
