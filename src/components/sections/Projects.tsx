import Image from "next/image";
import { site, type Stat } from "@/content/site";
import { Pill } from "@/components/ui/Pill";
import { DotField } from "@/components/ui/DotField";
import { SectionTitle } from "@/components/ui/Chip";

/** Shown in the project window when there is no screenshot: numbers, with bars when `share` is set. */
function Stats({ stats }: { stats: Stat[] }) {
  return (
    <div className="flex size-full flex-col justify-center gap-4 px-5">
      {stats.map((s) => (
        <div key={s.label}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[12px] text-mut">{s.label}</span>
            <span className="text-[17px] font-medium tracking-[-0.02em]">{s.value}</span>
          </div>
          {s.share !== undefined && (
            <div className="mt-1.5 h-2 rounded-full bg-surface-3">
              <div className="h-full rounded-full bg-ink" style={{ width: `${s.share * 100}%` }} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function Projects() {
  const { items, statusLabels, liveLabel, seeAll } = site.projects;
  return (
    <section id="projects">
      <SectionTitle>{site.projects.heading}</SectionTitle>
      {items.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <article
            key={p.name}
            className={`grid grid-cols-1 border-b border-line last:border-b-0 ${flip ? "md:grid-cols-[1.15fr_1fr]" : "md:grid-cols-[1fr_1.15fr]"}`}
          >
            <div className={`px-4 pt-4 md:p-[22px] ${flip ? "md:order-2" : ""}`}>
              <div className="group relative h-[214px] overflow-hidden rounded-xl border border-line bg-shot">
                <DotField color="10 10 30" baseAlpha={0.12} peakAlpha={0.55} className="dark:invert" />
                <div
                  className={`absolute overflow-hidden ${
                    p.imageRatio
                      ? "inset-x-[5%] top-1/2 -translate-y-1/2 rounded-[9px]"
                      : "inset-x-[15%] top-[34px] -bottom-px rounded-t-[9px]"
                  } bg-surface shadow-[0_14px_30px_-10px_rgb(10_10_30/0.45),0_0_0_1px_rgb(10_10_30/0.12)] transition-transform duration-400 ease-out-soft group-hover:scale-105 motion-reduce:transition-none`}
                  style={p.imageRatio ? { aspectRatio: p.imageRatio } : undefined}
                >
                  {p.image ? (
                    <Image src={p.image} alt={`${p.name} screenshot`} fill sizes="(min-width: 721px) 300px, 90vw" className={`object-cover ${p.imageAlign === "left" ? "object-left-top" : "object-top"}`} />
                  ) : (
                    <Stats stats={p.stats ?? []} />
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center px-[18px] pt-4 pb-[22px] md:px-[26px] md:py-[22px]">
              <div className="flex items-center gap-2.5">
                <h3 className="text-[20px] font-medium tracking-[-0.02em]">{p.name}</h3>
                {p.status && (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.05em] text-mut">
                    <i
                      className={`inline-block size-[7px] rounded-full ${p.status === "live" ? "bg-live" : "border-[1.5px] border-mut"}`}
                    />
                    {statusLabels[p.status]}
                  </span>
                )}
              </div>
              <p className="mt-2 mb-3 text-[13.5px] leading-[1.55] text-mut">{p.description}</p>
              {p.bullets && (
                <ul className="mb-3 list-disc pl-[18px] text-[13px] leading-[1.55] text-mut-3">
                  {p.bullets.map((b) => (
                    <li key={b} className="mb-[3px]">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              <div>
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="my-0.5 mr-1 inline-flex items-center rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[11px] text-mut"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.href && (
                <div className="mt-3.5 flex gap-1.5">
                  <Pill label={p.linkLabel ?? liveLabel} icon="arrow" href={p.href} />
                </div>
              )}
            </div>
          </article>
        );
      })}
      {seeAll && (
        <a href={seeAll.href} className="block p-3.5 text-center text-mut hover:text-ink">
          {seeAll.label}
        </a>
      )}
    </section>
  );
}
