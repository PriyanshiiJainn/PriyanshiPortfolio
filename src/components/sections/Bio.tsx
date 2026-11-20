import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";

/**
 * "Hey!" intro. On desktop the photo comes from PhotoScroll (pinned, centred);
 * below lg it is shown inline between the intro and the paragraphs.
 */
export function Bio() {
  const { bio } = site;

  return (
    <section id="bio-section" className="relative lg:h-svh">
      <div className="mx-auto flex h-full max-w-site flex-col gap-10 px-5 pt-[120px] lg:flex-row lg:items-end lg:justify-between lg:pt-0 lg:pb-5">
        <div className="flex flex-col gap-6 lg:w-[300px] lg:gap-[260px]">
          <RevealText text={bio.greeting} className="text-[46px] leading-none font-semibold tracking-tight" />
          <Reveal>
            <p className="text-[22px] leading-[1.4] font-semibold">{bio.intro}</p>
          </Reveal>
        </div>

        <Reveal className="relative aspect-[400/456] w-full max-w-[400px] overflow-hidden rounded-2xl lg:hidden">
          <Photo sizes="(max-width: 440px) 100vw, 400px" />
        </Reveal>

        <div className="flex flex-col gap-5 lg:w-[360px]">
          {bio.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-lg leading-[1.4]">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <Button href={bio.cta.href} label={bio.cta.label} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
