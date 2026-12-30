"use client";

import Image from "next/image";
import { useState } from "react";
import { site, type Entry } from "@/content/site";
import { Chip, LinkChip, SectionTitle } from "@/components/ui/Chip";

function Row({ item, first }: { item: Entry; first: boolean }) {
  const [open, setOpen] = useState(first);
  const pop = (n: number) => ({ "--n": n }) as React.CSSProperties;
  let n = 0;
  const expandable = item.bullets.length + item.groups.length + item.links.length > 0;

  return (
    <div className={`border-b border-line last:border-b-0 ${open ? "is-open" : ""}`}>
      <div className="flex items-start gap-3 px-[18px] py-4 md:gap-3.5 md:px-[26px] md:py-[18px]">
        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line-2 bg-surface text-[15px] font-medium">
          {item.logo ? <Image src={item.logo} alt="" width={40} height={40} className={`size-full object-cover ${item.logoInset ? "bg-white p-1" : ""}`} /> : item.company.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-3">
            <b className="text-[16px] font-medium">{item.company}</b>
            {item.period && <span className="font-mono text-[11.5px] whitespace-nowrap text-mut">{item.period}</span>}
          </div>
          <div className="text-[13.5px] text-mut">
            {[item.role, item.location].filter(Boolean).join(" · ")}
          </div>
          {item.summary && <p className="mt-2 text-[14px] text-mut-2">{item.summary}</p>}
        </div>
        {expandable && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${item.company}`}
            className={`flex size-[30px] shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
              open ? "border-ink bg-ink text-surface" : "border-line-2 bg-surface text-mut-5 hover:bg-surface-3 hover:text-ink"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`size-3.5 transition-transform duration-450 ease-out-soft ${open ? "rotate-180" : ""}`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        )}
      </div>

      {expandable && (
        <div
          inert={!open}
          className={`grid transition-[grid-template-rows] duration-500 ease-out-soft motion-reduce:transition-none ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div
              className={`px-[18px] pb-[18px] transition-[opacity,transform] duration-500 ease-out-soft motion-reduce:transition-none md:pr-[26px] md:pb-5 md:pl-[80px] ${
                open ? "translate-y-0 opacity-100 delay-75" : "-translate-y-1.5 opacity-0"
              }`}
            >
              {item.bullets.length > 0 && (
                <ul className="mb-3 list-disc pl-[18px] text-[13.5px] text-mut-3">
                  {item.bullets.map((b) => (
                    <li key={b} className="mb-[3px]">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {item.groups.map((g) => (
                <div key={g.label}>
                  <div className="mono-label mt-3 mb-1.5">{g.label}</div>
                  {g.items.map((t) => (
                    <Chip key={t} label={t} style={pop(n++)} className="exp-pop" />
                  ))}
                </div>
              ))}
              {item.links.length > 0 && (
                <>
                  <div className="mono-label mt-3 mb-1.5">{site.experience.linksLabel}</div>
                  {item.links.map((l) => (
                    <LinkChip key={l.label} label={l.label} href={l.href} />
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Entries({ id, heading, items, openFirst = false }: { id: string; heading: string; items: Entry[]; openFirst?: boolean }) {
  return (
    <section id={id}>
      <SectionTitle>{heading}</SectionTitle>
      {items.map((item, i) => (
        <Row key={item.company} item={item} first={openFirst && i === 0} />
      ))}
    </section>
  );
}

export function Experience() {
  return <Entries id="experience" {...site.experience} openFirst />;
}

export function Volunteering() {
  return <Entries id="volunteering" {...site.volunteering} openFirst />;
}
