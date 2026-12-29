"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const LOOK_MS = 1500; // how long the cat looks at a tab; much longer and it gets up to chase it

// Laid over the scene's own styles. Its speech bubble and buttons don't fit under the dock.
const FIT = `
  html, body, #app { background: #222 !important; }
  .scene { touch-action: pan-y !important; }
  .speech, .controls { display: none !important; }
`;

/**
 * Yuzen, the kitten in the meadow, filling the banner: a built copy of the cute-uzen project in public/yuzen.
 * Loads once the page has settled, stops drawing while out of view, and looks up at dock tabs when they are
 * hovered, focused or clicked. Listens on the parent, like DotField, so the dock needs no wiring.
 */
export function Kitten() {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const seen = useRef(true);
  const resume = useRef<(() => void) | null>(null);
  const [load, setLoad] = useState(false);
  const [shown, setShown] = useState(false);

  // Start after everything else on the page.
  useEffect(() => {
    let timer = 0;
    const start = () => {
      timer = window.setTimeout(() => setLoad(true), 600);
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

    // Hold the scene's next frames while it is out of view, and hand them back when it returns.
    const draw = win.requestAnimationFrame.bind(win);
    let held: FrameRequestCallback[] = [];
    win.requestAnimationFrame = (cb) => (seen.current ? draw(cb) : held.push(cb));
    resume.current = () => {
      const waiting = held;
      held = [];
      waiting.forEach((cb) => draw(cb));
    };
    setShown(true);
  };

  return (
    <div ref={box} className="absolute inset-0">
      {load && (
        <iframe
          ref={frame}
          src={site.hero.kitten.src}
          title={site.hero.kitten.title}
          onLoad={(e) => onLoad(e.currentTarget)}
          tabIndex={-1}
          className={`block size-full border-0 ${shown ? "" : "invisible"}`}
        />
      )}
      <div aria-hidden className="blur-edges pointer-events-none absolute inset-0" />
    </div>
  );
}
