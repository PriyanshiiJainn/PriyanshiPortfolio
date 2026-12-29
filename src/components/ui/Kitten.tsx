"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";

const LOOK_MS = 1500; // how long the cat looks at a tab; much longer and it gets up to chase it

// Laid over the scene's own styles. Its speech bubble and buttons don't fit under the dock.
const FIT = `
  .scene { transition: none !important; touch-action: pan-y !important; }
  .speech, .controls { display: none !important; }
`;

const never = () => () => {};
/** The still that matches the sky the scene will show: it follows the visitor's clock (cute-uzen's daylight.ts). */
const stillNow = () => {
  const d = new Date();
  const h = d.getHours() + d.getMinutes() / 60;
  const { day, dusk, night } = site.hero.kitten.stills;
  return h < 4.75 || h >= 19.25 ? night : h < 6 || h >= 17.5 ? dusk : day;
};

/**
 * Yuzen, the kitten in the meadow, filling the banner: a built copy of the cute-uzen project in public/yuzen.
 * A still of the empty meadow shows at once; the live scene loads after the page and fades in over it. It stops drawing while out of view, and looks up at dock tabs when they are
 * hovered, focused or clicked. Listens on the parent, like DotField, so the dock needs no wiring.
 */
export function Kitten() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const seen = useRef(true);
  const resume = useRef<(() => void) | null>(null);
  const [load, setLoad] = useState(false);
  const [shown, setShown] = useState(false);
  const still = useSyncExternalStore(never, stillNow, () => null);

  // Start after everything else on the page.
  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setLoad(true), 50); // one paint first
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

  const onLoad = (el: HTMLIFrameElement) => {
    const win = el.contentWindow;
    if (!win) return;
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
      {still && <Image src={still} alt="" fill priority sizes="860px" className="object-cover" />}
      {load && (
        <iframe
          ref={frame}
          src={site.hero.kitten.src}
          title={site.hero.kitten.title}
          onLoad={(e) => onLoad(e.currentTarget)}
          tabIndex={-1}
          className={`relative block size-full border-0 transition-opacity duration-500 ${shown ? "" : "opacity-0"}`}
        />
      )}
      <div aria-hidden className="blur-edges pointer-events-none absolute inset-0" />
    </div>
  );
}
