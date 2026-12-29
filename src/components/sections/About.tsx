import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/LogoMark";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import aboutImage from "../../../public/images/about.png";
import { SourcingBadge } from "./SourcingBadge";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-white pt-16 pb-24 lg:pt-[91px]"
    >
      <Container className="grid gap-x-[52px] gap-y-24 lg:grid-cols-[512px_1fr]">
        <div className="relative w-full max-w-[512px]">
          <Image
            src={aboutImage}
            alt="Delivery van packed with parcels ready to ship"
            sizes="(min-width: 560px) 512px, 100vw"
            className="aspect-[512/376] w-full rounded object-cover"
          />
          <SourcingBadge className="absolute right-0 -bottom-[53px] sm:-right-[13.5px]" />
        </div>

        <div className="relative">
          <LogoMark className="absolute right-0 -bottom-10 w-[140px] text-[#ea002a]/6 lg:top-[235px] lg:bottom-auto lg:w-[182px] xl:right-auto xl:left-[399px]" />
          <div className="relative">
            <SectionEyebrow>Company Profile</SectionEyebrow>
            <h2
              id="about-title"
              className="mt-[27px] font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.07] font-semibold"
            >
              About Rukn Al Amani{" "}
              <br className="hidden sm:inline lg:hidden xl:inline" />
              General Trading LLC
            </h2>
            <p className="mt-[26px] max-w-[560px] text-lg leading-[29.25px] text-gray-600">
              Supplier of Marine, Truck &amp; Trailer, Light Vehicle, Engine,
              Excavator, Crane and Industrial spare parts with global sourcing
              and fast delivery. Established in Sharjah, UAE, we have positioned
              ourselves as a premium partner for industrial sectors requiring
              reliable component sourcing.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
