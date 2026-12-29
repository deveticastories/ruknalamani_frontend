import Image, { type StaticImageData } from "next/image";

type PageHeroProps = {
  /** Exported from Figma with the dark overlay already on it. */
  image: StaticImageData;
  eyebrow?: string;
  title: string;
  description: string;
  /** Sets how far down the text starts on desktop. */
  className: string;
};

/** Full-width photo with centred text, at the top of the inner pages. */
export function PageHero({
  image,
  eyebrow,
  title,
  description,
  className,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex min-h-[620px] flex-col items-center justify-center bg-neutral-900 px-6 pt-28 pb-14 text-center text-white lg:min-h-[937px] lg:justify-start ${className}`}
    >
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Keeps the text readable where it covers bright parts of the photo. */}
      <div className="absolute inset-0 bg-black/45 xl:hidden" />

      {eyebrow && (
        <p className="relative flex h-[51px] w-44 items-center justify-center rounded-[5px] bg-[#0a2667] text-xs font-bold tracking-[1.2px] uppercase">
          {eyebrow}
        </p>
      )}
      <h1 className="relative mt-3 font-heading text-[clamp(2rem,6.2vw,57.5px)] leading-[1.183] font-semibold tracking-[-0.026em] lg:mt-[7.5px]">
        {title}
      </h1>
      <p className="relative mt-3 max-w-[690px] text-lg leading-[27px] lg:mt-2.5">
        {description}
      </p>
    </section>
  );
}
