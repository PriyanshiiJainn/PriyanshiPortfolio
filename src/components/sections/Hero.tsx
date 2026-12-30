import Image from "next/image";
import { site } from "@/content/site";
import { Dock } from "@/components/ui/Dock";
import { Kitten } from "@/components/ui/Kitten";
import { Typewriter } from "@/components/ui/Typewriter";
import { Pill } from "@/components/ui/Pill";
import { BookButton } from "@/components/ui/Booking";

export function Hero() {
  return (
    <section id="hero">
      <div className="relative h-[230px] overflow-hidden bg-[#222]">
        {site.banner ? (
          <Image src={site.banner} alt="" fill priority sizes="860px" className="object-cover object-[50%_42%] grayscale contrast-[1.08]" />
        ) : (
          <Kitten />
        )}
        <Dock />
      </div>

      <div className="flex items-start gap-[18px] px-[18px] py-[18px] md:px-[26px] md:py-5">
        <div className="size-[92px] shrink-0 rounded-[14px] border border-line-3 bg-surface p-1">
          <Image
            src={site.photo.src}
            alt={site.photo.alt}
            width={168}
            height={168}
            priority
            className="size-full rounded-[10px] object-cover"
          />
        </div>
        <div className="min-w-0">
          <h1 className="text-[28px] leading-[1.15] font-medium tracking-[-0.02em]">{site.name}</h1>
          <p className="mt-[3px] mb-3 flex h-[26px] items-center text-[16px] whitespace-nowrap text-mut">
            <Typewriter words={site.roles} />
          </p>
          <div className="flex flex-wrap gap-2">
            <BookButton label={site.hero.bookLabel} />
            <Pill label={site.hero.emailLabel} icon="mail" href={`mailto:${site.email}`} />
          </div>
        </div>
      </div>
    </section>
  );
}
