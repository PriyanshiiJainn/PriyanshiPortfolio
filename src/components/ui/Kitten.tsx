"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { site } from "@/content/site";
import { KittenLoop } from "./KittenLoop";
import { isDark, useDark } from "./ThemeToggle";

const LOOK_MS = 1500; // how long the cat looks at a tab; much longer and it gets up to chase it

// Laid over the scene's own styles. Its speech bubble and buttons don't fit under the dock.
const FIT = `
  .scene { transition: none !important; touch-action: pan-y !important; }
  .speech, .controls { display: none !important; }
`;

const { src, title, stills } = site.hero.kitten;

// The scene reads its time of day from `?hour=` in its address: early afternoon in light mode, deep night in dark.
// Between the two its sky always passes through the evening.
const sceneUrl = (dark: boolean) => `${src}?hour=${dark ? 22 : 13}`;
const SKY_PACE = 1.4; // about 5 seconds from day to night; higher is faster (see scripts/tune-yuzen.mjs)

const SMALL = "(max-width: 720px), (pointer: coarse)";
const watchSmall = (changed: () => void) => {
  const query = matchMedia(SMALL);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

/**
 * Yuzen in the banner: live on computers, a recording on phones and tablets. Until either is ready, a still of the same
 * cat in the same place shows. It is a CSS background, so it needs no JavaScript and only the current theme's is loaded.
 */
export function Kitten() {
  const dark = useDark();
  const small = useSyncExternalStore<boolean | null>(watchSmall, () => matchMedia(SMALL).matches, () => null);
  return (
    <>
      <div
        aria-hidden
        style={{ "--day": `url(${stills.day})`, "--night": `url(${stills.night})` } as CSSProperties}
        className="absolute inset-0 bg-(image:--day) bg-cover bg-center dark:bg-(image:--night)"
      >
        <div className="blur-edges absolute inset-0" />
      </div>
      {dark !== null && small !== null && (small ? <KittenLoop dark={dark} /> : <LiveKitten dark={dark} />)}
    </>
  );
}

/**
 * Yuzen, the kitten in the meadow, filling the banner: a built copy of the cute-uzen project in public/yuzen.
 * It starts loading at once, without waiting for the page's pictures, and fades in over the still.
 * It is day in light mode and night in dark mode. It stops drawing while out of view, and looks up at dock tabs when
 * they are hovered, focused or clicked. Listens on the parent, like DotField, so the dock needs no wiring.
 */
function LiveKitten({ dark }: { dark: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const seen = useRef(true);
  const loaded = useRef(false);
  const resume = useRef<(() => void) | null>(null);
  const [url, setUrl] = useState<string | null>(null); // set once: changing it would reload the scene
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setUrl(sceneUrl(isDark())), 50); // one paint first
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
      if (entry.isIntersecting) resume.current?.();
    });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  // The scene follows the cursor, so looking at a tab is a cursor move to that tab, taken back a moment later.
  useEffect(() => {
    const host = box.current!.parentElement!;
    let timer = 0;
    const look = (e: Event) => {
      const tab = (e.target as Element).closest("nav a");
      const win = frame.current?.contentWindow;
      if (!tab || !win) return;
      const t = tab.getBoundingClientRect();
      const f = frame.current!.getBoundingClientRect();
      win.dispatchEvent(
        new PointerEvent("pointermove", { clientX: t.left + t.width / 2 - f.left, clientY: t.top + t.height / 2 - f.top }),
      );
      clearTimeout(timer);
      timer = window.setTimeout(() => win.document.documentElement.dispatchEvent(new PointerEvent("pointerleave")), LOOK_MS);
    };
    const events = ["pointerover", "focusin", "click"];
    events.forEach((n) => host.addEventListener(n, look));
    return () => {
      clearTimeout(timer);
      events.forEach((n) => host.removeEventListener(n, look));
    };
  }, []);

  // Switching the theme moves the scene's clock; the sky then changes on its own.
  const setHour = () => {
    const win = frame.current?.contentWindow;
    if (win && loaded.current) win.history.replaceState(null, "", sceneUrl(isDark()));
  };
  useEffect(setHour, [dark]);

  const onLoad = (el: HTMLIFrameElement) => {
    const win = el.contentWindow as (Window & typeof globalThis & { skyPace?: number }) | null;
    if (!win) return;
    win.skyPace = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1000 : SKY_PACE; // 1000: no transition
    loaded.current = true;
    setHour(); // the theme may have changed while it loaded
    const style = win.document.createElement("style");
    style.textContent = FIT;
    win.document.head.append(style);

    const draw = win.requestAnimationFrame.bind(win);
    let held: FrameRequestCallback[] = [];
    let ready = false;
    let n = 0;
    win.requestAnimationFrame = (cb) => {
      // Out of view: hold the next frames until it returns.
      if (!seen.current) return held.push(cb);
      if (ready) return draw(cb);
      if (win.document.querySelector(".scene.ready")) {
        ready = true;
        setShown(true);
        return draw(cb);
      }
      // Still painting its sky and hills, one small piece per frame: do several per frame, with regular breathers.
      return ++n % 6 ? win.setTimeout(() => cb(win.performance.now()), 0) : draw(cb);
    };
    resume.current = () => {
      const waiting = held;
      held = [];
      waiting.forEach((cb) => draw(cb));
    };
  };

  return (
    <div ref={box} className="absolute inset-0">
      {url && (
        <iframe
          ref={frame}
          src={url}
          title={title}
          onLoad={(e) => onLoad(e.currentTarget)}
          tabIndex={-1}
          className={`relative block size-full border-0 transition-opacity duration-500 ${shown ? "" : "opacity-0"}`}
        />
      )}
      {shown && <div aria-hidden className="blur-edges pointer-events-none absolute inset-0" />}
    </div>
  );
}
