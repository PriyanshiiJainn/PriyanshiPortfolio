"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

/** Floating pill nav over the banner, with a glass lens that slides to the hovered link, else the section in view. */
export function Dock() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const lens = hovered ?? active;
  const row = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLSpanElement>(null);

  // Links are as wide as their words, so the lens takes the size and place of the one it is on.
  useEffect(() => {
    const place = () => {
      const link = row.current!.querySelectorAll("a")[lens];
      const g = glass.current!;
      g.style.width = `${link.offsetWidth}px`;
      g.style.transform = `translateX(${link.offsetLeft}px)`;
      g.style.opacity = "1";
    };
    place();
    const ro = new ResizeObserver(place); // font loaded, or a new breakpoint
    ro.observe(row.current!);
    return () => ro.disconnect();
  }, [lens]);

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
        <span className="mr-3 hidden size-10 shrink-0 rounded-full border border-line-3 bg-surface p-0.5 md:block">
          <Image src={site.photo.src} alt="" width={36} height={36} className="size-full rounded-full object-cover" />
        </span>
        <div ref={row} onMouseLeave={() => setHovered(null)} className="relative flex">
          <span
            ref={glass}
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 py-1 opacity-0 transition-[transform,width] duration-500 ease-out-soft motion-reduce:transition-none sm:px-1 md:px-1.5"
          >
            <span className="glass-lens relative block size-full rounded-full" />
          </span>
          {site.nav.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setActive(i)}
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              aria-current={i === active ? "true" : undefined}
              className={`relative z-[2] flex h-9 items-center px-[clamp(3px,calc((100vw-285px)/10),10px)] text-[10.5px] whitespace-nowrap transition-colors duration-200 sm:px-4 sm:text-[13px] md:h-10 md:px-5 md:text-[14px] ${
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
