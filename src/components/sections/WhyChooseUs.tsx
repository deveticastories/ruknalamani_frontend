import { Container } from "@/components/ui/Container";
import { advantages } from "@/data/advantages";

export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="bg-white py-16 lg:py-20"
    >
      <Container>
        <h2
          id="why-choose-us-title"
          className="text-center font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.07] font-semibold"
        >
          Why Choose Rukn Al Amani
        </h2>

        {/* Desktop: four cards, then three wider ones. Tablet: pairs, with the last card full width. */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 xl:grid-cols-12">
          {advantages.map(({ icon: Icon, title, text }) => (
            // The item stays still while the card inside it rises, so the card
            // does not flicker when the cursor is on its bottom edge. Tailwind's
            // group-hover skips touch screens, so the card uses its own rule.
            <li
              key={title}
              className="sm:max-xl:last:col-span-2 xl:col-span-4 xl:nth-[-n+4]:col-span-3"
            >
              <div className="h-full bg-[#edf5fd] px-6 py-7 transition-[translate,box-shadow] duration-300 [li:is(:hover,:active)>&]:-translate-y-2 [li:is(:hover,:active)>&]:shadow-[0_20px_40px_-12px_#0000002e] motion-reduce:transition-none xl:min-h-[265px]">
                <span className="flex size-12 items-center justify-center rounded-[3px] bg-[#060f29] text-white">
                  <Icon aria-hidden className="size-6" />
                </span>
                <h3 className="mt-6 font-heading text-lg leading-[26px] font-semibold tracking-[-0.01em] xl:mt-[50px]">
                  {title}
                </h3>
                <p className="mt-2 max-w-[370px] text-base leading-[25px] text-gray-700">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
