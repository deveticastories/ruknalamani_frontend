type ContactHeadingProps = { id: string; label: string; title: string };

/** Small red label with a large heading, as used on the contact page. */
export function ContactHeading({ id, label, title }: ContactHeadingProps) {
  return (
    <>
      <p className="font-ui text-base leading-[19px] tracking-[-0.04em] text-eyebrow">
        {label}
      </p>
      <h2
        id={id}
        className="mt-0.5 font-display text-[clamp(2rem,5vw,48px)] leading-[1.18] font-semibold tracking-[-0.04em] text-black"
      >
        {title}
      </h2>
    </>
  );
}
