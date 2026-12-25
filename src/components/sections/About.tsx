import Image from "next/image";
import { site, type Rich } from "@/content/site";
import { SectionTitle } from "@/components/ui/Chip";

function Part({ part }: { part: Rich[number] }) {
  if (typeof part === "string") return part;
  if ("u" in part) return <u className="decoration-1 underline-offset-[3px]">{part.u}</u>;
  return (
    <span className="group relative inline-block">
      <a
        href={part.href}
        {...(/^https?:/.test(part.href) ? { target: "_blank", rel: "noreferrer" } : {})}
        className="underline decoration-1 underline-offset-[3px]"
      >
        {part.label}
      </a>
      {/* Hover preview card, desktop only. */}
      {part.image && (
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-30 hidden w-60 -translate-x-1/2 translate-y-1.5 scale-96 rounded-2xl bg-shot p-2.5 opacity-0 shadow-[0_24px_48px_-16px_rgb(30_60_200/0.4),0_0_0_1px_rgb(60_90_200/0.12)] transition-[opacity,transform] duration-250 ease-out-soft group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none md:block"
        >
          <span className="dots relative block aspect-[16/10] overflow-hidden rounded-[9px] bg-surface">
            <Image src={part.image} alt="" fill sizes="240px" className="object-cover object-top" />
          </span>
        </span>
      )}
      {part.note && <span className="text-mut"> {part.note}</span>}
    </span>
  );
}

function FactList({ id, heading, facts }: { id: string; heading: string; facts: Rich[] }) {
  return (
    <section id={id}>
      <SectionTitle>{heading}</SectionTitle>
      <ul className="list-disc py-5 pr-5 pl-9 text-[14.5px] leading-[1.75] md:pt-[22px] md:pr-[26px] md:pb-6 md:pl-11">
        {facts.map((line, i) => (
          <li key={i} className="mb-3.5 last:mb-0">
            {line.map((p, j) => (
              <Part key={j} part={p} />
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function About() {
  return <FactList id="about" heading={site.about.heading} facts={site.about.facts} />;
}

export function Achievements() {
  return <FactList id="achievements" heading={site.achievements.heading} facts={site.achievements.facts} />;
}
