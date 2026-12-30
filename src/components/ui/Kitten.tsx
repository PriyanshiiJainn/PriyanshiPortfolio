"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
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
const sceneUrl = (dark: boolean, lite = false) => `${src}?hour=${dark ? 22 : 13}${lite ? "&lite" : ""}`;
const SKY_PACE = 1.4; // about 5 seconds from day to night; higher is faster (see scripts/tune-yuzen.mjs)

/**
 * Yuzen, the kitten in the meadow, filling the banner: a built copy of the cute-uzen project in public/yuzen.
 * A still of the empty meadow shows at once; the live scene loads after the page and fades in over it.
 * Phones and tablets get a lighter scene (see scripts/tune-yuzen.mjs), which also blurs its own edges.
 * It is day in light mode and night in dark mode. It stops drawing while out of view, and looks up at dock tabs when
 * they are hovered, focused or clicked. Listens on the parent, like DotField, so the dock needs no wiring.
 */
export function Kitten() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const seen = useRef(true);
  const loaded = useRef(false);
  const resume = useRef<(() => void) | null>(null);
  const [url, setUrl] = useState<string | null>(null); // set once: changing it would reload the scene
  const [shown, setShown] = useState(false);
  const [lite, setLite] = useState(false);
  const [faded, setFaded] = useState(false); // fully faded in over the still
  const dark = useDark();

  // Start after everything else on the page.
  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => {
        const light = matchMedia("(max-width: 720px), (pointer: coarse)").matches;
        setLite(light);
        setUrl(sceneUrl(isDark(), light));
      }, 50); // one paint first
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
      if (entry.isIntersecting) resume.current?.();
    });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  // On phones the scene draws half as often while the page scrolls, as it does by itself when its window loses focus.
  useEffect(() => {
    if (!lite) return;
    let timer = 0;
    const tell = (name: "blur" | "focus") => frame.current?.contentWindow?.dispatchEvent(new Event(name));
    const onScroll = () => {
      if (!timer) tell("blur");
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = 0;
        tell("focus");
      }, 150);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [lite]);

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
      // Phones keep to one, so the page stays smooth meanwhile.
      return !lite && ++n % 6 ? win.setTimeout(() => cb(win.performance.now()), 0) : draw(cb);
    };
    resume.current = () => {
      const waiting = held;
      held = [];
      waiting.forEach((cb) => draw(cb));
    };
  };

  return (
    <div ref={box} className="absolute inset-0">
      {dark !== null && <Image src={dark ? stills.night : stills.day} alt="" fill priority sizes="860px" className="object-cover" />}
      {url && (
        <iframe
          ref={frame}
          src={url}
          title={title}
          onLoad={(e) => onLoad(e.currentTarget)}
          onTransitionEnd={() => setFaded(true)}
          tabIndex={-1}
          className={`relative block size-full border-0 transition-opacity duration-500 ${shown ? "" : "opacity-0"}`}
        />
      )}
      {!(lite && faded) && <div aria-hidden className="blur-edges pointer-events-none absolute inset-0" />}
    </div>
  );
}
