import Image from "next/image";
import { site } from "@/content/site";
import { Pill } from "@/components/ui/Pill";
import { SectionTitle } from "@/components/ui/Chip";

export function Projects() {
  const { items, statusLabels, liveLabel, seeAll } = site.projects;
  return (
    <section id="projects">
      <SectionTitle>{site.projects.heading}</SectionTitle>
      <div className="grid gap-3 md:grid-cols-2">
        {items.map((p) => (
          <article
            key={p.name}
            className={`group flex flex-col overflow-hidden rounded-xl border border-line bg-surface-2 ${p.featured ? "md:col-span-2" : ""}`}
          >
            {p.image && (
              <div className="relative overflow-hidden border-b border-line bg-surface" style={{ aspectRatio: p.imageRatio ?? 16 / 9 }}>
                <Image
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  fill
                  sizes={p.featured ? "(min-width: 721px) 680px, 90vw" : "(min-width: 721px) 340px, 90vw"}
                  className={`object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.03] motion-reduce:transition-none ${
                    p.imageAlign === "left" ? "object-left-top" : "object-top"
                  }`}
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[18px] font-medium tracking-[-0.02em]">{p.name}</h3>
                {p.status && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] text-mut">
                    <i className={`size-[7px] rounded-full ${p.status === "live" ? "bg-live" : "border-[1.5px] border-mut"}`} />
                    {statusLabels[p.status]}
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-[14px] text-mut-3">{p.description}</p>
              {p.bullets && (
                <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-[18px] text-[14px] text-mut-3 marker:text-mut-4">
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              <p className="mt-3 text-[13px] text-mut">{p.tags.join(" · ")}</p>
              {p.href && (
                <div className="mt-auto pt-4">
                  <Pill label={p.linkLabel ?? liveLabel} href={p.href} outline small arrow />
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      {seeAll && (
        <a href={seeAll.href} target="_blank" rel="noreferrer" className="mt-5 inline-block text-mut hover:text-ink">
          {seeAll.label}
        </a>
      )}
    </section>
  );
}
