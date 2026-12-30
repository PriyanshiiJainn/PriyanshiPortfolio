import { site } from "@/content/site";
import { Chip, SectionTitle } from "@/components/ui/Chip";
import { skillIcon } from "@/components/ui/skillIcon";

export function Skills() {
  return (
    <section id="skills">
      <SectionTitle>{site.skills.heading}</SectionTitle>
      {site.skills.groups.map((g) => (
        <div
          key={g.label}
          className="grid grid-cols-1 items-start border-b border-line px-[18px] py-3.5 last:border-b-0 md:grid-cols-[150px_1fr] md:px-[26px] md:py-[15px]"
        >
          <span className="pb-1 font-mono text-[11px] tracking-[0.07em] text-mut uppercase md:pt-[9px] md:pb-0">{g.label}</span>
          <div className="flex flex-wrap">
            {g.items.map((s) => (
              <Chip key={s} label={s} icon={skillIcon(s)} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
