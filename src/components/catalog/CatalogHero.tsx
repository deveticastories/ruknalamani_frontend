import Image from "next/image";
import heroImage from "../../../public/images/hydraulic.png";

export function CatalogHero() {
  return (
    <section className="relative flex min-h-[620px] flex-col items-center justify-center bg-neutral-900 px-6 pt-28 pb-14 text-center text-white lg:min-h-[937px] lg:justify-start lg:pt-[430px]">
      {/* The export already includes the dark overlay. */}
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      {/* Keeps the text readable where it covers the bright grab arm. */}
      <div className="absolute inset-0 bg-black/45 xl:hidden" />

      <p className="relative flex h-[51px] w-44 items-center justify-center rounded-[5px] bg-[#0a2667] text-xs font-bold tracking-[1.2px] uppercase">
        Procurement Desk
      </p>
      <h1 className="relative mt-3 font-heading text-[clamp(2rem,6.2vw,57.5px)] leading-[1.183] font-semibold tracking-[-0.026em] lg:mt-[7.5px]">
        Spare Parts Catalog
      </h1>
      <p className="relative mt-3 text-lg leading-[27px] lg:mt-2.5">
        Explore our complete catalog of industrial, marine, and commercial
        automotive spare parts
      </p>
    </section>
  );
}
