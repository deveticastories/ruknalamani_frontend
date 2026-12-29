import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { InventoryTabs } from "./InventoryTabs";

export function Inventory() {
  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="overflow-hidden bg-[#f6f6f6] pt-20 pb-20 lg:pt-[152px] lg:pb-[100px]"
    >
      <div className="px-6 text-center">
        <SectionEyebrow className="mx-auto">Product Range</SectionEyebrow>
        <h2
          id="products-title"
          className="mt-4 font-heading text-[clamp(1.75rem,4.5vw,42px)] leading-[1.07] font-semibold"
        >
          Our Spare Parts Inventory
        </h2>
        <p className="mx-auto mt-[27px] max-w-[536px] text-lg leading-6 text-gray-600">
          We stock and source an extensive array of spare parts categorised for
          ease of selection, representing leading world-class brands.
        </p>
      </div>
      <InventoryTabs />
    </section>
  );
}
