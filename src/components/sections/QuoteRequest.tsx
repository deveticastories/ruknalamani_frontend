import Image from "next/image";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Container } from "@/components/ui/Container";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import harbourImage from "../../../public/images/RFQ portal.png";

export function QuoteRequest() {
  return (
    <section
      id="quote"
      aria-labelledby="quote-title"
      className="overflow-hidden bg-[#fff2f2] py-16 xl:pt-[87px] xl:pb-[111px]"
    >
      <Container className="grid gap-4 xl:grid-cols-[545fr_687fr]">
        <div className="relative min-h-[420px] sm:min-h-[520px] xl:min-h-0">
          <Image
            src={harbourImage}
            alt="Tugboats and cranes in an industrial harbour"
            fill
            sizes="(min-width: 1280px) 545px, 100vw"
            className="rounded object-cover object-top sm:object-[50%_30%]"
          />
          {/* Soft blue glow that keeps the text readable. */}
          <div
            aria-hidden
            className="absolute top-11 left-[37px] h-[203px] w-[384px] max-w-[80%] bg-[#0773c3]/80 blur-[58px]"
          />
          <div className="relative px-6 pt-[41px] text-white sm:px-[55px]">
            <SectionEyebrow className="font-medium text-[#dc0009]! after:bg-red-100/64!">
              RFQ Portal
            </SectionEyebrow>
            <p className="mt-[7.5px] font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.167] font-semibold">
              Get Your Spare <br />
              Parts Quote
            </p>
            <p className="mt-[15.5px] max-w-[360px] text-lg leading-[25px]">
              We supply genuine marine and industrial spare parts with global
              reach and competitive pricing
            </p>
          </div>
        </div>

        <div className="relative rounded border border-gray-100 bg-white px-5 pt-[30px] pb-[46px] sm:px-12 xl:pr-[44.5px]">
          <SectionEyebrow className="font-medium">RFQ Portal</SectionEyebrow>
          <h2
            id="quote-title"
            className="mt-[24.5px] font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.07] font-semibold text-gray-900 xl:-ml-0.5"
          >
            Request a Quote (RFQ)
          </h2>
          <p className="mt-[15.5px] max-w-[530px] text-lg leading-[25px] text-gray-500">
            Provide details about your spare parts inquiry. Upload drawing
            documents, lists, or invoices for a swift match and competitive
            pricing.
          </p>
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}
