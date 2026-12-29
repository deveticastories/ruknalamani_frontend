import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser, CatalogList } from "@/components/catalog/CatalogBrowser";
import { CatalogHero } from "@/components/catalog/CatalogHero";
import { SourcingBanner } from "@/components/catalog/SourcingBanner";

export const metadata: Metadata = {
  title: "Spare Parts Catalog | Rukn Al Amani General Trading LLC",
  description:
    "Explore our complete catalog of industrial, marine, and commercial automotive spare parts.",
};

export default function ProductsPage() {
  return (
    <main>
      <CatalogHero />
      <div
        id="catalog"
        className="bg-[#fdfefe] bg-[radial-gradient(420px_95px_at_430px_0,#0000001a,transparent)] pt-12 pb-20 lg:pt-[68px] lg:pb-[100px]"
      >
        <Suspense fallback={<CatalogList category={null} />}>
          <CatalogBrowser />
        </Suspense>
        <SourcingBanner />
      </div>
    </main>
  );
}
