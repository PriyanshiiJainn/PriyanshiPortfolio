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
            className={`grid grid-cols-1 gap-[18px] border-b border-line p-[18px] last:border-b-0 md:items-center md:gap-[26px] md:p-[26px] ${flip ? "md:grid-cols-[1fr_1.3fr]" : "md:grid-cols-[1.3fr_1fr]"}`}
          >
            <div className={`min-w-0 ${flip ? "md:order-2" : ""}`}>
              {/* The frame is the screenshot plus the same padding on every side, so nothing is cropped. */}
              <div className="group relative overflow-hidden rounded-xl border border-line bg-shot p-3 md:p-4">
                <DotField color="10 10 30" baseAlpha={0.12} peakAlpha={0.55} className="dark:invert" />
                <div
                  className="relative overflow-hidden rounded-lg bg-surface shadow-[0_14px_30px_-10px_rgb(10_10_30/0.45),0_0_0_1px_rgb(10_10_30/0.12)] transition-transform duration-400 ease-out-soft group-hover:scale-[1.02] motion-reduce:transition-none"
                  style={{ aspectRatio: p.imageRatio ?? 16 / 10 }}
                >
                  {p.image ? (
                    <Image src={p.image} alt={`${p.name} screenshot`} fill sizes="(min-width: 721px) 410px, 90vw" className="object-cover" />
                  ) : (
                    <Stats stats={p.stats ?? []} />
                  )}
                </div>
              </div>
            </div>
            <div className="min-w-0">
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
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center rounded-md border border-line bg-surface-2 px-2 py-0.5 text-[11px] text-mut"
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
