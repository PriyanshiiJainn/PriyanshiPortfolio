import { site } from "@/content/site";
import { RevealText } from "@/components/ui/RevealText";
import { Reveal } from "@/components/ui/Reveal";
import { Bolt, Sparkle } from "./HeroIcons";

const title = "block text-[clamp(44px,13vw,190px)] leading-[0.9] font-extrabold tracking-tight uppercase";

/** Full-screen hero: giant two-line role, floating icons, year + "creating since" along the bottom. */
export function Hero() {
  const [line1, line2] = site.role;

  return (
    <section id="hero-section" className="relative h-svh">
      <div className="mx-auto flex h-full max-w-site flex-col px-5">
        <div className="relative flex flex-1 items-center justify-center">
          <h1 className="text-center" aria-label={site.role.join(" ")}>
            <RevealText as="span" text={line1} className={title} />
            <RevealText as="span" text={line2} className={title} delay={0.15} />
          </h1>

          <Sparkle className="animate-float absolute top-[22%] left-[2%] w-12 drop-shadow-[0_12px_18px_rgb(0_0_0/0.25)] md:w-20 lg:left-[4%]" />
          <Bolt
            className="animate-float absolute right-[3%] bottom-[24%] w-9 drop-shadow-[0_12px_18px_rgb(0_0_0/0.25)] [--r:12deg] [animation-delay:-3s] md:w-14 lg:right-[5%]"
          />
        </div>

        <Reveal delay={0.4} className="flex items-end justify-between pb-5">
          <p className="text-[32px] leading-none font-semibold tracking-tight md:text-[46px]">{site.hero.year}</p>
          <p className="text-base uppercase md:text-lg">{site.hero.creatingSince}</p>
        </Reveal>
      </div>
    </section>
  );
}
