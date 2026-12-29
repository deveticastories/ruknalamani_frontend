import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Inventory } from "@/components/sections/Inventory";
import { QuoteRequest } from "@/components/sections/QuoteRequest";
import { TrustedBrands } from "@/components/sections/TrustedBrands";
import { VisionMission } from "@/components/sections/VisionMission";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustedBrands />
      <About />
      <VisionMission />
      <Inventory />
      <Industries />
      <WhyChooseUs />
      <QuoteRequest />
      <Faq />
    </main>
  );
}
