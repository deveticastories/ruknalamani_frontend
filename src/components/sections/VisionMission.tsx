import { Globe, Zap, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import transportImage from "../../../public/images/transport.png";

type PanelProps = {
  icon: LucideIcon;
  title: string;
  text: string;
  className?: string;
};

function Panel({ icon: Icon, title, text, className = "" }: PanelProps) {
  return (
    <div
      className={`rounded border border-gray-100 bg-[#e1f0ff] px-[27px] pt-[27px] pb-10 lg:h-[350px] xl:mt-[99px] xl:h-[302px] xl:pb-0 ${className}`}
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-[#0c2851] text-white">
        <Icon aria-hidden className="size-5" />
      </span>
      <h2 className="mt-8 font-heading text-xl leading-7 font-semibold text-gray-900 lg:mt-[50px]">
        {title}
      </h2>
      <p className="mt-3 max-w-[371px] text-lg leading-[30px] text-gray-600">
        {text}
      </p>
    </div>
  );
}

export function VisionMission() {
  return (
    <section className="bg-white pb-20 lg:pt-[52px] lg:pb-[218px]">
      <Container>
        <div className="grid items-center lg:grid-cols-[429fr_374fr_446fr] lg:gap-x-px xl:-mx-px xl:items-start xl:gap-x-0 xl:grid-cols-[429px_375px_1fr]">
          <Panel
            icon={Globe}
            title="Our Vision"
            text="To be the primary sourcing and logistics conduit for premium automotive, marine, and machinery spares across the MENA and African markets."
          />
          <Image
            src={transportImage}
            alt="Straddle carrier moving between rows of shipping containers"
            sizes="(min-width: 1024px) 374px, 100vw"
            className="aspect-[3/2] w-full rounded object-cover lg:aspect-[374/466] xl:ml-px xl:w-[374px]"
          />
          <Panel
            icon={Zap}
            title="Our Mission"
            text="To supply dependable, OEM-standard spare parts that keep critical industrial and transport operations running without disruption."
            className="xl:pl-[46px] [&>p]:max-w-[352px]"
          />
        </div>
      </Container>
    </section>
  );
}
