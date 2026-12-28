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
    <div className={`rounded-xl border border-line bg-surface-2 ${open ? "is-open" : ""}`}>
      <div className="flex items-start gap-3 p-4 md:gap-3.5 md:p-5">
        <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-[10px] border border-line-2 bg-surface text-[15px] font-medium">
          {item.logo ? <Image src={item.logo} alt="" width={40} height={40} className="size-full object-cover" /> : item.company.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-3">
            <b className="text-[16px] font-medium">{item.company}</b>
            {item.period && <span className="text-[13px] whitespace-nowrap text-mut">{item.period}</span>}
          </div>
          <div className="text-[14px] text-mut">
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
              open ? "border-ink bg-ink text-surface" : "border-line-2 bg-surface text-mut-5 hover:border-ink hover:text-ink"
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
              className={`px-4 pb-[18px] transition-[opacity,transform] duration-500 ease-out-soft motion-reduce:transition-none md:pr-5 md:pb-5 md:pl-[74px] ${
                open ? "translate-y-0 opacity-100 delay-75" : "-translate-y-1.5 opacity-0"
              }`}
            >
              {item.bullets.length > 0 && (
                <ul className="mb-3 list-disc pl-[18px] text-[14px] text-mut-3">
                  {item.bullets.map((b) => (
                    <li key={b} className="mb-1.5">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {item.groups.map((g) => (
                <div key={g.label}>
                  <div className="eyebrow mt-4 mb-2">{g.label}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((t) => (
                      <Chip key={t} label={t} style={pop(n++)} className="exp-pop" />
                    ))}
                  </div>
                </div>
              ))}
              {item.links.length > 0 && (
                <>
                  <div className="eyebrow mt-4 mb-2">{site.experience.linksLabel}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.links.map((l) => (
                      <LinkChip key={l.label} label={l.label} href={l.href} />
                    ))}
                  </div>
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
      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <Row key={item.company} item={item} first={openFirst && i === 0} />
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return <Entries id="experience" {...site.experience} openFirst />;
}

export function Volunteering() {
  return <Entries id="volunteering" {...site.volunteering} openFirst />;
}
