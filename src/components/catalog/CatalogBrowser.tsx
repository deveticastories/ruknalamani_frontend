"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { CategoryPill } from "@/components/ui/CategoryPill";
import { products, type Product } from "@/data/catalog";
import { inventory } from "@/data/inventory";
import { ProductCard } from "./ProductCard";

function matches(product: Product, search: string) {
  const text = [
    product.title,
    product.description,
    ...product.parts,
    ...product.brands,
    ...(product.hiddenBrands ?? []),
  ]
    .join(" ")
    .toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

/** Keeps the category in the address, so filtered pages can be linked to. */
function selectCategory(id: string | null) {
  window.history.replaceState(
    null,
    "",
    id ? `/products?category=${id}` : "/products",
  );
}

/** Reads the category and search from the address. Needs a Suspense boundary. */
export function CatalogBrowser() {
  const params = useSearchParams();
  // Next keeps this page's state while it is hidden. The key starts the search
  // fresh when a link opens the page; going back still restores it.
  const { bfcacheId } = useRouter();

  return (
    <CatalogList
      key={bfcacheId}
      category={params.get("category")}
      linkedSearch={params.get("search") ?? ""}
    />
  );
}

type CatalogListProps = {
  category: string | null;
  /** Search text that came with the link, such as a brand name. */
  linkedSearch?: string;
};

export function CatalogList({ category, linkedSearch = "" }: CatalogListProps) {
  const [search, setSearch] = useState(linkedSearch);
  // Follow the address when it changes, so a brand never outlives its link.
  const [followed, setFollowed] = useState(linkedSearch);
  if (followed !== linkedSearch) {
    setFollowed(linkedSearch);
    setSearch(linkedSearch);
  }
  const selected = inventory.find(({ id }) => id === category)?.id;
  const visible = products.filter(
    (product) =>
      (!selected || product.category === selected) && matches(product, search),
  );

  return (
    <>
      {/* The row scrolls sideways when it does not fit. */}
      <div className="[scrollbar-width:none] lg:overflow-x-auto">
        <div className="lg:mx-auto lg:flex lg:w-max lg:items-center lg:gap-[7px] lg:px-[65px]">
          <label className="relative mx-6 block lg:mx-0">
            <span className="sr-only">Search the catalog</span>
            <Search
              aria-hidden
              strokeWidth={1.25}
              className="absolute top-1/2 left-5 size-5 -translate-y-1/2 text-[#a0a0a0]"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search"
              className="h-14 w-full rounded-2xl border-[1.5px] border-[#dedede] bg-white pr-3 pl-[47px] font-ui text-base outline-none placeholder:text-[#a5a5a5] focus:border-[#0c2851] lg:w-[211px] lg:text-[13px]"
            />
          </label>

          <div
            role="group"
            aria-label="Filter by category"
            className="mt-4 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none] lg:mt-0 lg:overflow-visible lg:px-0 lg:py-0"
          >
            {inventory.map(({ id, title, icon, tabClassName, filter }) => (
              <CategoryPill
                key={id}
                icon={icon}
                isSelected={id === selected}
                aria-pressed={id === selected}
                onClick={(event) => {
                  // Pressing the selected category again shows everything.
                  selectCategory(id === selected ? null : id);
                  event.currentTarget.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                }}
                className={filter?.className ?? tabClassName}
              >
                {filter?.title ?? title}
              </CategoryPill>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-[1244px] px-6 lg:mt-20">
        <p role="status" className="sr-only">
          {visible.length} products shown
        </p>
        {visible.length > 0 ? (
          <ul className="grid gap-x-[33px] gap-y-8 sm:grid-cols-2 sm:max-xl:gap-x-5 lg:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.title} product={product} />
            ))}
          </ul>
        ) : (
          <p className="py-20 text-center text-lg text-gray-600">
            No matching parts found.
          </p>
        )}
      </div>
    </>
  );
}
