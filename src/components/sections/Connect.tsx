import { site } from "@/content/site";
import { Pill } from "@/components/ui/Pill";
import { SectionTitle } from "@/components/ui/Chip";

export function Connect() {
  return (
    <section id="connect">
      <SectionTitle>{site.connect.heading}</SectionTitle>
      <div className="flex flex-wrap gap-2 px-[18px] py-3.5 md:px-[26px] md:py-4">
        {site.connect.links.map((l) => (
          <Pill key={l.label} label={l.label} href={l.href} icon="link" />
        ))}
      </div>
    </section>
  );
}
