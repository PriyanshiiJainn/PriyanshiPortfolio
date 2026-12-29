"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const watchTheme = (changed: () => void) => {
  const seen = new MutationObserver(changed);
  seen.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => seen.disconnect();
};
const isDark = () => document.documentElement.dataset.theme === "dark";

const toggle = () => {
  const next = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage blocked: the theme still applies until the page is reloaded.
  }
};

/**
 * Sliding light/dark switch: sun on the left when off, moon on the right when dark mode is on.
 * The theme lives on <html data-theme>: the inline script in layout.tsx restores it before first paint,
 * and CSS places the knob and picks the icon, so nothing flashes on load.
 */
export function ThemeToggle() {
  const dark = useSyncExternalStore(watchTheme, isDark, () => false); // for screen readers only

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={toggle}
      aria-label={site.themeToggleLabel}
      title={site.themeToggleLabel}
      className="relative h-6 w-[42px] shrink-0 cursor-pointer rounded-full border border-line-3 bg-line-2 transition-colors duration-200 before:absolute before:-inset-2 before:content-[''] hover:border-line-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:h-7 md:w-[50px]"
    >
      <span className="absolute top-0.5 left-0.5 flex size-[18px] items-center justify-center rounded-full bg-white text-[#3d3d42] shadow-[0_1px_2px_rgb(0_0_0/0.18),0_0_0_0.5px_rgb(0_0_0/0.08)] transition-[translate,background-color,color] duration-300 ease-out-soft motion-reduce:transition-none md:size-[22px] dark:translate-x-[18px] dark:bg-[#46464d] dark:text-white md:dark:translate-x-[22px]">
        <svg {...icon} className={`${face} dark:opacity-0`}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.930 4.930l1.410 1.410M17.660 17.660l1.410 1.410M2 12h2M20 12h2M4.930 19.070l1.410-1.410M17.660 6.340l1.410-1.410" />
        </svg>
        <svg {...icon} className={`${face} opacity-0 dark:opacity-100`}>
          <path d="M20.500 14.200A8.500 8.500 0 1 1 9.800 3.500a7 7 0 0 0 10.700 10.700Z" />
        </svg>
      </span>
    </button>
  );
}

const face = "absolute size-3 transition-opacity duration-200 motion-reduce:transition-none md:size-3.5";
const icon = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;
