import { site } from "@/content/site";
import { Chip, SectionTitle } from "@/components/ui/Chip";
import { skillIcon } from "@/components/ui/skillIcon";

export function Skills() {
  return (
    <section id="skills">
      <SectionTitle>{site.skills.heading}</SectionTitle>
      <div className="flex flex-col gap-5">
        {site.skills.groups.map((g) => (
          <div key={g.label} className="grid gap-2 md:grid-cols-[130px_1fr]">
            <h3 className="text-[14px] text-mut md:pt-1">{g.label}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <Chip key={s} label={s} icon={skillIcon(s)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
