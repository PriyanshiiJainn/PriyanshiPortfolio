import Link from "next/link";
import { RollingText } from "./RollingText";

type Props = {
  href: string;
  label: string;
  variant?: "primary" | "ghost";
  className?: string;
};

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Dark pill with rolling label + arrow chip ("Get Started", "View All Work"). */
export function Button({ href, label, variant = "primary", className = "" }: Props) {
  const base = "group inline-flex items-center gap-2 rounded-lg text-base font-medium tracking-tight";
  const styles =
    variant === "primary"
      ? "bg-ink py-1 pr-1 pl-4 text-on-dark"
      : "py-0.5 pr-0.5 pl-0 text-ink";
  const chip =
    variant === "primary"
      ? "bg-on-dark text-ink"
      : "bg-ink text-on-dark";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      <RollingText text={label} />
      <span
        className={`grid size-7 place-items-center rounded-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-45 motion-reduce:transition-none ${chip}`}
      >
        <Arrow />
      </span>
    </Link>
  );
}
