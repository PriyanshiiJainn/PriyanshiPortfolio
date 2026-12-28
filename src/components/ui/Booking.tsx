"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import { Pill, type IconName } from "./Pill";

const BookingContext = createContext<() => void>(() => {});

/** Holds the "Book a call" bottom sheet. With no bookingUrl set, booking falls back to email. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const url = site.bookingUrl;

  const book = useCallback(() => {
    if (!url) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(site.bookingSubject)}`;
    else setOpen(true);
  }, [url]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <BookingContext.Provider value={book}>
      {children}
      {url && (
        <div
          className={`fixed inset-0 z-50 bg-[rgb(10_10_14/0.38)] transition-opacity duration-300 motion-reduce:transition-none ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          onClick={() => setOpen(false)}
          aria-hidden={!open}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={site.sheet.title}
            onClick={(e) => e.stopPropagation()}
            className={`absolute bottom-0 left-1/2 flex max-h-[94vh] w-full -translate-x-1/2 flex-col overflow-hidden rounded-t-[20px] bg-surface shadow-[0_-24px_70px_-20px_rgb(0_0_0/0.45)] transition-transform duration-600 ease-out-soft motion-reduce:transition-none md:w-[min(860px,100%-20px)] ${
              open ? "translate-y-0" : "translate-y-[104%]"
            }`}
          >
            <div className="mx-auto mt-[9px] h-1 w-[38px] shrink-0 rounded-full bg-[#d9d9de]" />
            <div className="flex shrink-0 items-center justify-between py-2.5 pr-[18px] pl-[22px]">
              <b className="text-[15px] font-medium">{site.sheet.title}</b>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={site.sheet.close}
                className="flex size-[30px] items-center justify-center rounded-full border border-line-2 text-mut-5 hover:bg-surface-3 hover:text-ink"
              >
                ✕
              </button>
            </div>
            <div className="relative h-[min(560px,66vh)] border-t border-[#ececee]">
              {!loaded && <div className="absolute inset-0 flex items-center justify-center text-[13px] text-mut-4">{site.sheet.loading}</div>}
              {open && <iframe src={url} title={site.sheet.title} onLoad={() => setLoaded(true)} className="absolute inset-0 size-full" />}
            </div>
            <div className="shrink-0 border-t border-[#ececee] px-[18px] py-2.5 text-center text-[12px]">
              <a href={url} target="_blank" rel="noreferrer" className="text-mut-5 hover:text-ink">
                {site.sheet.open}
              </a>
            </div>
          </div>
        </div>
      )}
    </BookingContext.Provider>
  );
}

export function BookButton({ label, big, icon = "calendar" }: { label: string; big?: boolean; icon?: IconName }) {
  const book = useContext(BookingContext);
  return <Pill label={label} icon={icon} onClick={book} big={big} />;
}
