import { Fragment } from "react";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";

/** Four full-width rows: service on the left, three sub-items separated by dots on the right. */
export function Services() {
  const { services } = site;

  return (
    <section id="services" className="pt-[120px]">
      <div className="mx-auto flex max-w-site flex-col gap-[60px] px-5">
        <RevealText text={services.heading} className="text-[46px] leading-none font-semibold tracking-tight" />

        <ul className="border-b border-line">
          {services.items.map((s, i) => (
            <li key={i} className="border-t border-line">
              <Reveal
                delay={i * 0.08}
                className="group flex flex-col gap-3 py-7 md:min-h-[120px] md:flex-row md:items-center md:justify-between md:gap-8 md:py-0"
              >
                <h3 className="text-[24px] leading-[1.2] font-medium tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 motion-reduce:transition-none md:text-[28px]">
                  {s.title}
                </h3>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-ink-muted md:text-ink">
                  {s.items.map((item, j) => (
                    <Fragment key={j}>
                      {j > 0 && <span aria-hidden className="size-1 rounded-full bg-ink" />}
                      <span>{item}</span>
                    </Fragment>
                  ))}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
