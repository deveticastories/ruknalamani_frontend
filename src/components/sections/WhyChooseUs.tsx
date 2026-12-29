import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { advantages } from "@/data/advantages";

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="relative overflow-hidden bg-white py-20 lg:pt-[143px] lg:pb-[126px]"
    >
      {/* Pale logo stroke that shows between the cards. */}
      <svg
        viewBox="415 415 721 711"
        aria-hidden
        className="absolute top-[415px] left-[calc(50%-305px)] w-[721px] fill-[#ea002a]/3"
      >
        <path d="M806 415 1135 750 927 953 708 727 759 679 945 864 1056 750 796 490 542 733 840 1037 748 1125 416 776Z" />
      </svg>

      <Container className="relative">
        <SectionEyebrow className="mx-auto font-medium">
          Our Advantages
        </SectionEyebrow>
        <h2
          id="why-choose-us-title"
          className="mt-[17px] text-center font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.07] font-semibold"
        >
          Why Choose Rukn Al Amani
        </h2>

        <ul className="mx-auto mt-12 grid max-w-[1163px] gap-[23px] sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 xl:gap-x-[25px]">
          {advantages.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded bg-[#edf5fd] px-[27px] pt-[21px] pb-[23.5px] lg:max-xl:px-5"
            >
              <span className="flex h-11 w-[47px] items-center justify-center rounded-[3px] bg-[#060f29] text-white">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-6 font-heading text-xl leading-[26px] font-semibold lg:mt-[49.5px]">
                {title}
              </h3>
              <p className="mt-[9px] text-lg leading-[26px] text-gray-700 xl:max-w-[292px]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
