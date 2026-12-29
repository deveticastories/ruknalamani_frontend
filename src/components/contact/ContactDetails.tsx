import { QuoteCard } from "@/components/forms/QuoteCard";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/LogoMark";
import { contactItems } from "@/data/contact";
import { ContactHeading } from "./ContactHeading";

export function ContactDetails() {
  return (
    <section
      aria-labelledby="get-in-touch-title"
      className="relative overflow-hidden bg-[radial-gradient(420px_95px_at_430px_0,#0000001a,transparent)] pt-14 pb-4 lg:pt-20"
    >
      <Container className="relative grid gap-12 xl:grid-cols-[545fr_687fr] xl:gap-4">
        <div className="relative xl:pt-[39px] xl:pl-0.5">
          {/* Pale logo symbol, turned on its corner as in the design. */}
          <LogoMark className="absolute top-[310px] left-[238px] hidden w-[462.5px] origin-top-left rotate-[41deg] text-[#ea002a]/2 xl:block" />

          <div className="relative">
            <ContactHeading
              id="get-in-touch-title"
              label="Contact Information"
              title="Get In Touch"
            />
            <dl className="mt-6 grid font-ui tracking-[-0.04em] sm:grid-cols-[237fr_247fr] xl:mt-[46px] xl:w-[484px]">
              {contactItems.map(({ label, text, href }) => (
                <div
                  key={label}
                  className="border-[#ededed] py-6 not-last:border-b sm:min-h-[143px] sm:odd:border-r sm:even:pl-[22px] sm:nth-[n+3]:min-h-[161px] sm:nth-[n+3]:border-b-0 sm:nth-[n+3]:pt-[28px]"
                >
                  <dt className="text-lg leading-[22px] font-medium text-black">
                    {label}
                  </dt>
                  <dd className="mt-3.5 max-w-[220px] text-base leading-6 text-[#231f20]">
                    {href ? (
                      <a
                        href={href}
                        className="transition-colors hover:text-brand"
                      >
                        {text}
                      </a>
                    ) : (
                      text
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <QuoteCard className="border-[#dfdfdf]" />
      </Container>
    </section>
  );
}
