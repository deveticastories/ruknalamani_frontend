import { Container } from "@/components/ui/Container";
import { FaqItem } from "@/components/ui/FaqItem";
import { faqColumns } from "@/data/faqs";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-white py-20 lg:pt-[123px] lg:pb-[114px]"
    >
      <Container>
        <h2
          id="faq-title"
          className="text-center font-display text-[clamp(1.75rem,5vw,48px)] leading-[1.18] font-semibold tracking-[-0.04em] text-black"
        >
          Frequently Asked Questions
        </h2>
        <p className="mx-auto mt-5 max-w-[450px] text-center text-lg leading-[25px] text-[#6a7282]">
          Find answers to common questions about our products, quotations, and
          business enquiries.
        </p>

        <div className="mx-auto mt-10 grid max-w-[1146px] items-start gap-5 lg:grid-cols-2 lg:gap-[30px]">
          {faqColumns.map(({ faqs, className }, column) => (
            <div key={column} className={`grid gap-5 ${className}`}>
              {faqs.map((faq, row) => (
                <FaqItem
                  key={faq.question}
                  {...faq}
                  defaultOpen={column === 0 && row === 0}
                />
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
