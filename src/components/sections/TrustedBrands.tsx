import Image from "next/image";
import { brands } from "@/data/brands";

export function TrustedBrands() {
  return (
    <section
      aria-labelledby="trusted-brands-title"
      className="relative overflow-hidden bg-white py-16 lg:pt-[85px] lg:pb-[90px]"
    >
      {/* Soft shadow that falls from the hero onto this section. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-24 bg-[radial-gradient(33%_100%_at_30%_0,rgb(0_0_0/0.09),transparent)]"
      />

      <div className="relative px-6 text-center">
        <p className="text-base leading-5 tracking-[-0.04em] text-eyebrow">
          Trusted Spare Parts Coverage
        </p>
        <h2
          id="trusted-brands-title"
          className="mt-[11px] font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.2] font-semibold tracking-[-0.037em]"
        >
          Powering World-Class Machinery
        </h2>
        <p className="mt-[9px] text-lg leading-[27px] tracking-[-0.04em] text-gray-900">
          Direct sourcing and delivery of genuine &amp; OEM components for
          industry leaders
        </p>
      </div>

      {/* Two identical copies slide left by one copy, so the loop has no seam. */}
      <div className="relative mt-10 flex w-max animate-marquee lg:mt-[52px]">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
            {brands.map(({ name, logo, highlighted }) => (
              <li
                key={name}
                className="mr-4 flex aspect-[276/260] w-[44vw] max-w-[276px] shrink-0 items-center justify-center bg-[#e2e2e2] md:mr-[min(4.79vw,69px)] md:w-[19.17vw]"
              >
                <Image
                  src={logo}
                  alt={name}
                  sizes="109px"
                  className={`h-auto ${highlighted ? "w-[38%]" : "w-[39.5%] opacity-60"}`}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
