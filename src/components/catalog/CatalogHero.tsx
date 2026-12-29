import Image from "next/image";
import heroImage from "../../../public/images/catalog/hero.jpg";

export function CatalogHero() {
  return (
    <section className="relative flex min-h-[620px] flex-col items-center justify-center bg-neutral-900 px-6 pt-28 pb-14 text-center text-white lg:min-h-[937px] lg:justify-start lg:pt-[430px]">
      {/* TODO: cut out of the design screenshot; replace with the original. */}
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

      <p className="relative flex h-[51px] items-center rounded bg-[#0a2667] px-5 text-xs font-bold tracking-[0.1em] uppercase">
        Procurement Desk
      </p>
      <h1 className="relative mt-3 font-heading text-[clamp(2rem,6.2vw,57px)] leading-[1.2] font-semibold tracking-[-0.022em] lg:mt-[6px]">
        Spare Parts Catalog
      </h1>
      <p className="relative mt-3 text-lg leading-[27px] lg:mt-[11px]">
        Explore our complete catalog of industrial, marine, and commercial
        automotive spare parts
      </p>
    </section>
  );
}
