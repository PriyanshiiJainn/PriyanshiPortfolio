/**
 * Hover effect from the reference: each letter slides up and a copy rolls in from below.
 * The parent element must have the `group` class.
 */
export function RollingText({ text, className = "" }: { text: string; className?: string }) {
  const letters = [...text];
  const roll =
    "inline-block whitespace-pre transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex">
        {letters.map((l, i) => (
          <span key={i} className={`${roll} group-hover:-translate-y-full`} style={{ transitionDelay: `${i * 15}ms` }}>
            {l}
          </span>
        ))}
      </span>
      <span aria-hidden className="absolute inset-0 inline-flex">
        {letters.map((l, i) => (
          <span key={i} className={`${roll} translate-y-full group-hover:translate-y-0`} style={{ transitionDelay: `${i * 15}ms` }}>
            {l}
          </span>
        ))}
      </span>
    </span>
  );
}
