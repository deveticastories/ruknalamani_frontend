import { BrandMarquee } from "./BrandMarquee";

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

      <BrandMarquee />
    </section>
  );
}
