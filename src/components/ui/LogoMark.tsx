/** The logo symbol as a vector. Colour comes from the text colour. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 182 178"
      fill="none"
      stroke="currentColor"
      strokeWidth="14"
      aria-hidden
      className={className}
    >
      <path d="M155.7 7H7V178" />
      <path d="M26.3 34.3H175V171H33.3V89H129.3" />
      <path d="M52.7 61.7H148.7V143.7H59.7V116.3H129.3" />
    </svg>
  );
}
