import type { CSSProperties, ReactNode } from "react";

/** Light bordered tag with lift + shine on hover. */
export function Chip({ label, icon, style, className = "" }: { label: string; icon?: ReactNode; style?: CSSProperties; className?: string }) {
  return (
    <span
      style={style}
      className={`chip-hover inline-flex items-center gap-[7px] rounded-lg border border-line-2 bg-surface py-[5px] pr-[11px] pl-[9px] text-[13px] text-mut-2 shadow-[0_1px_1px_rgb(0_0_0/0.03)] ${className}`}
    >
      {icon ?? <span aria-hidden className="size-1.5 rounded-full bg-mut-4" />}
      {label}
    </span>
  );
}

/** Small bordered link with an arrow. */
export function LinkChip({ label, href, style }: { label: string; href: string; style?: CSSProperties }) {
  return (
    <a
      href={href}
      target={/^https?:/.test(href) ? "_blank" : undefined}
      rel="noreferrer"
      style={style}
      className="chip-hover group inline-flex items-center gap-1 rounded-lg border border-line-3 bg-surface px-2.5 py-1 text-[13px] font-medium text-ink hover:bg-surface-3"
    >
      {label}
      <span aria-hidden className="inline-block transition-transform duration-400 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {"\u2197\uFE0E"}
      </span>
    </a>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return <h2 className="mb-5 text-[22px] leading-snug font-medium tracking-[-0.02em]">{children}</h2>;
}
