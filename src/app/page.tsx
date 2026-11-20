import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";

// Phase 2 placeholder: one stub section per nav link to test the menu anchors,
// reveals, buttons and footer. Real sections replace these in Phases 3–4.
export default function Home() {
  const [, ...rest] = site.nav.links;
  return (
    <main className="mx-auto max-w-site px-5">
      <section id="hero-section" className="flex h-svh items-center justify-center">
        <RevealText
          as="h1"
          text={site.role.join(" ")}
          className="text-center text-[46px] leading-[0.9] font-extrabold tracking-tight uppercase md:text-[110px] lg:text-[170px]"
        />
      </section>
      {rest.map((link) => (
        <section key={link.href} id={link.href.split("#")[1]} className="flex min-h-[70vh] flex-col gap-10 pt-[120px]">
          <RevealText text={link.label} className="text-[46px] leading-none font-semibold tracking-tight" />
          <Reveal className="flex gap-6">
            <Button href={link.href} label={link.label} />
            <Button href={link.href} label={link.label} variant="ghost" />
          </Reveal>
        </section>
      ))}
    </main>
  );
}
