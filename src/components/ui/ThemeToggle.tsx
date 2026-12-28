"use client";

import { useState } from "react";
import { site } from "@/content/site";

/**
 * Light/dark switch. The theme lives on <html data-theme>, not in React state: the inline script in
 * layout.tsx restores it before first paint, and CSS picks the icon, so nothing flashes on load.
 */
export function ThemeToggle() {
  const [turns, setTurns] = useState(0);

  const toggle = () => {
    setTurns((t) => t + 1);
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the theme still applies until the page is reloaded.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={site.themeToggleLabel}
      title={site.themeToggleLabel}
      className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition-colors hover:border-line-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:size-10"
    >
      {/* One full spin per click; the moon and sun swap halfway through. */}
      <span
        className="relative size-[22px] transition-transform duration-700 ease-out-soft motion-reduce:transition-none"
        style={{ transform: `rotate(${turns * 360}deg)` }}
      >
        <svg {...icon} className={`${face} dark:scale-50 dark:opacity-0`}>
          <path d="M19.500 15.300A8.300 8.300 0 1 1 10.200 4.200a9 9 0 0 0 9.300 11.100Z" />
          <path d="M18.500 3.500v4M16.500 5.500h4" />
          <path d="M7.400 12.300h.01M10.800 13.500h.01M7.300 15.500c.8 1.200 2.200 1.700 3.500 1.200" />
        </svg>
        <svg {...icon} className={`${face} scale-50 opacity-0 dark:scale-100 dark:opacity-100`}>
          <circle cx="12" cy="12" r="5" />
          <path d="M12 2v1.800M12 20.200V22M4.900 4.900l1.300 1.300M17.800 17.800l1.300 1.300M2 12h1.800M20.200 12H22M4.900 19.100l1.300-1.300M17.800 6.200l1.300-1.300" />
          <path d="M10.300 11.200h.01M13.700 11.200h.01M10.200 13.300c1 1 2.600 1 3.600 0" />
        </svg>
      </span>
    </button>
  );
}

const face = "absolute inset-0 size-full transition-[opacity,scale] duration-300 motion-reduce:transition-none";
const icon = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
