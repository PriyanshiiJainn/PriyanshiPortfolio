import Image from "next/image";
import { site, type Rich } from "@/content/site";
import { SectionTitle } from "@/components/ui/Chip";

function Part({ part }: { part: Rich[number] }) {
  if (typeof part === "string") return part;
  if ("u" in part) return <b className="font-medium text-ink">{part.u}</b>;
  return (
    <span className="group relative inline-block">
      <a
        href={part.href}
        {...(/^https?:/.test(part.href) ? { target: "_blank", rel: "noreferrer" } : {})}
        className="font-medium text-ink underline decoration-line-hover decoration-1 underline-offset-4 hover:decoration-ink"
      >
        {part.label}
      </a>
      {/* Hover preview card, desktop only. */}
      {part.image && (
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 z-30 hidden w-60 -translate-x-1/2 translate-y-1.5 scale-96 rounded-2xl border border-line bg-surface-2 p-2 opacity-0 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.3)] transition-[opacity,transform] duration-250 ease-out-soft group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none md:block"
        >
          <span className="relative block aspect-[16/10] overflow-hidden rounded-[9px] bg-surface">
            <Image src={part.image} alt="" fill sizes="240px" className="object-cover object-top" />
          </span>
        </span>
      )}
      {part.note && <span className="text-mut"> {part.note}</span>}
    </span>
  );
}

function Line({ line }: { line: Rich }) {
  return line.map((p, i) => <Part key={i} part={p} />);
}

/** Headline and short bio, directly under the hero. */
export function About() {
  return (
    <section id="about" className="mt-7">
      <h2 className="max-w-[500px] text-[22px] leading-normal font-medium tracking-[-0.02em] text-balance md:text-[24px]">{site.hero.headline}</h2>
      <div className="mt-6 flex flex-col gap-5 text-[16px] leading-[1.7] text-mut-3">
        {site.about.facts.map((line, i) => (
          <p key={i}>
            <Line line={line} />
          </p>
        ))}
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements">
      <SectionTitle>{site.achievements.heading}</SectionTitle>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-[16px] text-mut-3 marker:text-mut-4">
        {site.achievements.facts.map((line, i) => (
          <li key={i}>
            <Line line={line} />
          </li>
        ))}
      </ul>
    </section>
  );
}
