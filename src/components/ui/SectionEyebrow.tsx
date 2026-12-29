type SectionEyebrowProps = { children: React.ReactNode; className?: string };

/** Small red uppercase label with a short line under it. */
export function SectionEyebrow({
  children,
  className = "",
}: SectionEyebrowProps) {
  return (
    <p
      className={`relative w-fit pb-2.5 text-base leading-4 tracking-[0.08em] text-eyebrow uppercase after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-[133px] after:bg-red-100 ${className}`}
    >
      {children}
    </p>
  );
}
