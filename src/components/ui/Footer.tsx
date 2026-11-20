import { site } from "@/content/site";
import { RollingText } from "./RollingText";
import { RevealText } from "./RevealText";

const label = "text-[22px] leading-[1.2] font-medium tracking-normal";
const link = "group inline-flex text-lg text-on-dark/60 transition-colors hover:text-on-dark";

/**
 * Dark footer that sits underneath the page (sticky bottom, md+) so the content
 * scrolls away to reveal it. Ends with a giant name wordmark.
 */
export function Footer() {
  const { footer, nav, email, socials } = site;

  return (
    // Reveal-from-under only on md+: on phones the footer can be taller than the
    // screen, and a sticky element taller than the viewport hides its own top.
    <footer className="relative z-0 overflow-hidden bg-ink text-on-dark md:sticky md:bottom-0">
      <div className="mx-auto max-w-site px-5 pt-20 md:pt-[120px]">
        <div className="grid gap-12 md:grid-cols-[1fr_auto_auto] md:gap-20">
          <RevealText
            as="p"
            text={footer.tagline}
            className="max-w-[460px] text-[36px] leading-none font-semibold tracking-tight md:text-[48px]"
          />

          <div className="flex flex-col gap-4">
            <p className={label}>{footer.quickLinksLabel}</p>
            <ul className="flex flex-col gap-1">
              {nav.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    <RollingText text={l.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <p className={label}>{footer.contactLabel}</p>
            <ul className="flex flex-col gap-1">
              <li>
                <a href={`mailto:${email}`} className={link}>
                  <RollingText text={email} />
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer" className={link}>
                    <RollingText text={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-on-dark-line pt-5 text-base text-on-dark/50 md:mt-24">
          <span>{footer.copyright}</span>
          <a href="#hero-section" className="group inline-flex transition-colors hover:text-on-dark">
            <RollingText text={footer.backToTop} />
          </a>
        </div>
      </div>

      {/* Giant wordmark, sized in vw so it always spans the screen. */}
      <p
        aria-hidden
        className="mt-6 text-center text-[17.5vw] leading-[0.78] font-bold tracking-[-0.04em] whitespace-nowrap uppercase select-none md:mt-10"
      >
        {footer.wordmark}
      </p>
    </footer>
  );
}
