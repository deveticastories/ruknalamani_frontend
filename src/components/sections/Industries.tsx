import { CircleCheck } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { industries, industryPhotos } from "@/data/industries";

export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="relative overflow-hidden bg-[#060f29] py-20 text-white lg:pt-24 lg:pb-[70px]"
    >
      {/* The middle stroke of the logo symbol, rotated as in the design. */}
      <svg
        viewBox="26.3 27.3 155.7 150.7"
        fill="none"
        stroke="#ea002a"
        strokeWidth="14"
        aria-hidden
        className="absolute top-[308px] left-[calc(50%+165px)] w-[1085.57px] origin-top-left -rotate-[25.76deg] opacity-16"
      >
        <path d="M26.3 34.3H175V171H33.3V89H129.3" />
      </svg>

      <Container className="relative">
        <div className="grid gap-x-[26px] gap-y-14 lg:grid-cols-2 xl:grid-cols-[606px_573px] min-[1400px]:pl-[18px]">
          <div>
            <SectionEyebrow className="font-medium after:bg-[#a5969f]!">
              Industries We Serve
            </SectionEyebrow>
            <h2
              id="industries-title"
              className="mt-[36.5px] font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.357] font-semibold lg:max-xl:text-4xl"
            >
              Supporting the Backbone{" "}
              <br className="hidden sm:inline lg:hidden xl:inline" />
              of Regional Commerce
            </h2>
            <p className="mt-[17.5px] max-w-[508px] text-lg leading-6 text-[#e7e7e7]">
              We supply vital spares to businesses in the GCC, broader Middle
              East, and East/West African countries, maintaining the efficiency
              of key economic domains.
            </p>
            <ul className="mt-[45px] grid gap-x-[26px] gap-y-3 sm:grid-cols-2 lg:max-xl:gap-x-3 xl:grid-cols-[233px_233px]">
              {industries.map((name) => (
                <li
                  key={name}
                  className="flex h-[41px] items-center gap-2 rounded-[8.58px] border-[0.72px] border-white/10 bg-white/5 px-3 font-ui text-[15px] font-medium whitespace-nowrap"
                >
                  <CircleCheck
                    aria-hidden
                    className="size-[14.3px] shrink-0 text-red-500"
                  />
                  {name}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-[320fr_230fr] gap-x-[4%] gap-y-6 self-start lg:mt-[30px]">
            {industryPhotos.map(({ image, alt, className, imageClassName }) => (
              <div key={alt} className={`relative ${className}`}>
                <Image
                  src={image}
                  alt={alt}
                  sizes="(min-width: 1024px) 375px, 65vw"
                  className={`h-auto max-w-none ${imageClassName ?? "w-full rounded"}`}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
