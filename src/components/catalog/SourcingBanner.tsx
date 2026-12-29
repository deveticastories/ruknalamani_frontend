import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { whatsappUrl } from "@/data/contact";
import { quoteLink } from "@/data/navigation";

const buttonStyles =
  "flex h-[55px] items-center justify-center gap-2.5 rounded-full text-base font-bold transition-colors";

export function SourcingBanner() {
  return (
    <section
      aria-labelledby="sourcing-title"
      className="mx-auto mt-16 max-w-[1244px] px-6 font-ui lg:mt-[93px]"
    >
      <div className="rounded-[28px] bg-[#eb050c] px-6 py-12 text-center text-white shadow-[0_18px_35px_-12px_#eb050c1a] lg:pt-[46px] lg:pb-[47px]">
        <h2
          id="sourcing-title"
          className="text-[clamp(1.5rem,4vw,30px)] leading-10 font-bold tracking-[-0.6px]"
        >
          Sourcing Obsolete or Rare Spares?
        </h2>
        <p className="mx-auto mt-3 max-w-[670px] text-lg leading-[28.6px]">
          With our global sourcing network and technical verification desk, we
          secure hard-to-find components and deliver them directly to your
          destination port.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-[14px] sm:flex-row">
          <Link
            href={quoteLink.href}
            className={`${buttonStyles} bg-[#020816] hover:bg-gray-800 sm:w-[216px]`}
          >
            Open RFQ Portal
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonStyles} bg-white text-[#eb050c] hover:bg-red-50 sm:w-[258px]`}
          >
            WhatsApp Sourcing Desk
          </a>
        </div>
      </div>
    </section>
  );
}
