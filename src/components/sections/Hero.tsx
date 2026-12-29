import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ShieldIcon } from "@/components/ui/ShieldIcon";
import heroImage from "../../../public/images/hero.png";

const buttonStyles =
  "flex h-[62px] items-center justify-center gap-1 rounded-full pt-0.5 font-heading text-[17px] font-semibold text-white transition-colors";

export function Hero() {
  return (
    <section className="relative flex min-h-[720px] items-end bg-neutral-900 lg:min-h-[937px]">
      {/* The export already includes Figma's 12% #120000 overlay. */}
      <Image
        src={heroImage}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-[60%_center]"
      />
      {/* Keeps the text readable where it covers the bright stripes. */}
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/45 to-transparent xl:hidden" />

      <Container className="relative pt-28 pb-14 text-white lg:pb-[142px]">
        <p className="flex w-fit items-center gap-2.5 rounded bg-[#0a2667] px-2.5 py-3 text-[11px] leading-4 font-bold tracking-[0.1em] uppercase sm:text-xs lg:-ml-2.5 lg:h-[51px] lg:w-[339px] lg:pt-3.5">
          <ShieldIcon className="h-[25px] w-[22px] shrink-0" />
          Trusted partner in Middle East &amp; Africa
        </p>

        <h1 className="mt-5 font-heading text-[clamp(2rem,6.2vw,57px)] leading-[1.2] font-semibold tracking-[-0.022em] lg:mt-[11px] lg:-ml-[3px]">
          Trusted Spare Parts Partner <br className="hidden sm:inline" />
          for the <span className="text-red-500">Middle East &amp; Africa</span>
        </h1>

        <p className="mt-4 max-w-[710px] text-lg leading-[27px] lg:ml-px">
          Genuine &amp; OEM spare parts for Marine, Truck, Trailer, Light
          Vehicle, and Heavy Machinery. Fast sourcing, global standards, and
          reliable logistics.
        </p>

        <div className="mt-[29px] flex flex-col gap-[15px] sm:flex-row lg:ml-[9px]">
          <Link
            href="/#quote"
            className={`${buttonStyles} bg-red-600 hover:bg-red-700 sm:w-[235px]`}
          >
            Request a Quote
            <ArrowRight aria-hidden className="size-5" />
          </Link>
          <Link
            href="/#contact"
            className={`${buttonStyles} border-[1.5px] border-white/65 bg-white/10 backdrop-blur-md hover:bg-white/15 sm:w-[238px]`}
          >
            Contact Us
          </Link>
        </div>
      </Container>
    </section>
  );
}
