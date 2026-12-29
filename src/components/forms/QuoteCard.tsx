import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { QuoteForm } from "./QuoteForm";

type QuoteCardProps = { titleId?: string; className?: string };

/** The white card with the quote form, used on the home and contact pages. */
export function QuoteCard({ titleId, className = "" }: QuoteCardProps) {
  return (
    <div
      className={`relative rounded border bg-white px-5 pt-[30px] pb-[46px] sm:px-12 xl:pr-[44.5px] ${className}`}
    >
      <SectionEyebrow className="font-medium">RFQ Portal</SectionEyebrow>
      <h2
        id={titleId}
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
  );
}
