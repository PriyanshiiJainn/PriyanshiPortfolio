import { site } from "@/content/site";
import { BookButton } from "@/components/ui/Booking";

export function Closing() {
  return (
    <>
      <section className="border-t border-line px-6 pt-11 pb-[38px] text-center">
        <h2 className="mb-5 text-[22px] tracking-[-0.015em] text-mut-2">
          {site.cta.lead} <b className="font-medium text-ink">{site.cta.strong}</b>
        </h2>
        <BookButton label={site.cta.button} big />
      </section>
      <footer className="border-t border-line px-6 py-[18px] text-center text-[13px] leading-[1.7] text-mut-2">
        {site.footer.credit} <u className="font-medium text-ink">{site.name}</u>
        <br />
        {site.footer.line}
      </footer>
    </>
  );
}
