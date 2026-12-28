import Image from "next/image";
import { site } from "@/content/site";
import { Pill } from "@/components/ui/Pill";
import { BookButton } from "@/components/ui/Booking";
import { LineIcon } from "@/components/ui/lineIcon";
import { RoleLine } from "@/components/ui/RoleLine";

export function Hero() {
  return (
    <section id="hero" className="pt-14 md:pt-20">
      <div className="relative rounded-xl border border-line bg-surface-2 px-5 py-8 md:px-7 md:py-9">
        {/* Paper corners */}
        <span className="absolute -top-4 left-4 -rotate-12 bg-page p-1.5">
          <LineIcon name="spark" className="size-6" />
        </span>
        <span className="absolute right-4 -bottom-4 rotate-12 bg-page p-1.5">
          <LineIcon name="gamepad" className="size-6" />
        </span>

        <div className="flex flex-col gap-5 md:flex-row md:gap-6">
          <Image
            src={site.photo.src}
            alt={site.photo.alt}
            width={184}
            height={184}
            priority
            className="size-[88px] shrink-0 rounded-[20px] border-4 border-surface object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="eyebrow">{site.hero.eyebrow}</p>
            <h1 className="mt-2 mb-1.5 text-[32px] leading-tight font-medium tracking-[-0.035em]">{site.name}</h1>
            <RoleLine />
            <div className="mt-4 flex flex-wrap gap-2.5">
              <BookButton label={site.hero.bookLabel} />
              <Pill label={site.hero.emailLabel} icon="mail" href={`mailto:${site.email}`} outline />
            </div>
          </div>
        </div>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2.5">
        {site.hero.topics.map((t) => (
          <li key={t.label} className="flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-[14px] font-medium">
            <LineIcon name={t.icon} className="size-4" />
            {t.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
