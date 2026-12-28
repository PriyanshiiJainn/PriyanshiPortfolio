import type { ReactNode } from "react";

/** Small line icons used by the hero card and topic chips. */
const paths = {
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  spark: <path d="M12 3c.8 5.4 3.6 8.2 9 9-5.4.8-8.2 3.6-9 9-.8-5.4-3.6-8.2-9-9 5.4-.8 8.2-3.6 9-9Z" />,
  bolt: <path d="M13 3 5 13.5h6L10 21l8.5-11H12.500L13 3Z" />,
  gamepad: (
    <>
      <path d="M7.500 7h9a5 5 0 0 1 4.900 4l.6 3.500a2.600 2.600 0 0 1-4.600 2L15.500 15h-7l-1.900 1.500a2.600 2.600 0 0 1-4.600-2l.6-3.500a5 5 0 0 1 4.900-4Z" />
      <path d="M8.500 9.500v3M7 11h3M15 11h.01M17.500 11h.01" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type LineIconName = keyof typeof paths;

export function LineIcon({ name, className = "" }: { name: LineIconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {paths[name]}
    </svg>
  );
}
