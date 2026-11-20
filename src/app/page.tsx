import { site } from "@/content/site";
import { Hero } from "@/components/sections/Hero";
import { Bio } from "@/components/sections/Bio";
import { PhotoScroll } from "@/components/sections/PhotoScroll";
import { Tagline } from "@/components/sections/Tagline";
import { Services } from "@/components/sections/Services";
import { RevealText } from "@/components/ui/RevealText";

// Sections 1–4 are real (Phase 3). Works and Contact are stubs until Phase 4.
const stubs = site.nav.links.filter((l) => ["/#work-section", "/#contact"].includes(l.href));

export default function Home() {
  return (
    <main>
      <PhotoScroll>
        <Hero />
        <Bio />
      </PhotoScroll>
      <Tagline />
      <Services />
      {stubs.map((link) => (
        <section key={link.href} id={link.href.split("#")[1]} className="mx-auto min-h-[70vh] max-w-site px-5 pt-[120px]">
          <RevealText text={link.label} className="text-[46px] leading-none font-semibold tracking-tight" />
        </section>
      ))}
    </main>
  );
}
