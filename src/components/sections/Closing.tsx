import { site } from "@/content/site";
import { BookButton } from "@/components/ui/Booking";

export function Closing() {
  return (
    <>
      <section className="rounded-xl border border-line bg-surface-2 px-6 py-10 text-center">
        <h2 className="mb-5 text-[22px] tracking-[-0.02em] text-mut">
          {site.cta.lead} <b className="font-medium text-ink">{site.cta.strong}</b>
        </h2>
        <BookButton label={site.cta.button} />
      </section>
      <footer className="flex flex-col gap-1 border-t border-line py-6 text-[13px] text-mut sm:flex-row sm:justify-between">
        <span>
          {site.footer.credit} <span className="font-medium text-ink">{site.name}</span>
        </span>
        <span>{site.footer.line}</span>
      </footer>
    </>
  );
}
