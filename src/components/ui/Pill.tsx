import type { ReactNode } from "react";
import { RollingText } from "./RollingText";

const icons: Record<string, ReactNode> = {
  calendar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  ),
  link: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </svg>
  ),
};

export type IconName = keyof typeof icons;

type Props = {
  label: string;
  icon?: IconName;
  href?: string;
  onClick?: () => void;
  big?: boolean;
  className?: string;
};

/** Dark pill button with rolling-letter hover (rakshity.me .rk-pill.rk-roll). */
export function Pill({ label, icon, href, onClick, big, className = "" }: Props) {
  const cls = `group inline-flex items-center gap-[7px] rounded-lg bg-ink font-medium text-surface transition-colors hover:bg-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 ${
    big ? "h-[42px] px-[18px] text-[13px]" : "h-[34px] px-[13px] text-[12px]"
  } ${className}`;
  const inner = (
    <>
      {icon && <span className="size-3.5 shrink-0">{icons[icon]}</span>}
      <RollingText text={label} />
    </>
  );
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
