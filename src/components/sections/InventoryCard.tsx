import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { brandLogos } from "@/data/brands";
import { brandUrl } from "@/data/catalog";
import { whatsappUrl } from "@/data/contact";
import { catalogUrl, type InventoryCategory } from "@/data/inventory";

const buttonStyles =
  "flex h-[62px] items-center justify-center rounded-xl font-heading text-[17px] leading-5 font-bold text-white transition-colors";

export function InventoryCard({ category }: { category: InventoryCategory }) {
  const { id, title, icon: Icon, description, parts, brandGroups } = category;

  return (
    <div
      role="tabpanel"
      id="inventory-panel"
      aria-labelledby={`tab-${id}`}
      className="grid gap-10 rounded-3xl border border-gray-100/60 bg-white p-5 sm:p-8 lg:grid-cols-[1fr_380px] lg:p-12 xl:grid-cols-[1fr_442.5px] xl:gap-[40.5px]"
    >
      <div>
        <div className="flex items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <Icon aria-hidden className="size-6" />
          </span>
          <div>
            <h3 className="font-heading text-xl leading-[26px] font-bold text-gray-900">
              {title}
            </h3>
            <p className="text-[13px] leading-5 text-gray-400">
              Premium Industrial Range
            </p>
          </div>
        </div>

        <p className="mt-[21px] max-w-[460px] text-lg leading-[26px] text-[#778290]">
          {description}
        </p>

        <h4 className="mt-[35px] text-base leading-4 font-bold tracking-[1.2px] text-[#074092] uppercase">
          Parts &amp; Components Offered
        </h4>
        <p className="mt-[25px] rounded-2xl bg-[#eef2f7] px-5 py-6 text-lg leading-[26px] font-medium text-gray-700 sm:px-9 sm:py-[40.5px] xl:pr-5">
          {parts}
        </p>

        <div className="mt-[26px] flex flex-col gap-4 sm:flex-row sm:gap-[29px] lg:max-xl:gap-4">
          <Link
            href={catalogUrl(id)}
            className={`${buttonStyles} gap-0.5 bg-gray-900 pl-2.5 hover:bg-gray-800 sm:w-[195px]`}
          >
            View in Catalog
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonStyles} bg-green-600 hover:bg-green-700 sm:w-[236px]`}
          >
            Inquire via WhatsApp
          </a>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-[#fcfdfd] p-4 sm:p-8">
        <h4 className="border-b border-gray-200 pb-3 font-ui text-xs leading-4 font-bold tracking-[1.2px] text-red-600 uppercase">
          Brand Coverage
        </h4>
        {brandGroups.map(({ title: groupTitle, names }) => (
          <div key={groupTitle ?? id} className="mt-6">
            {groupTitle && (
              <h5 className="mb-3 font-ui text-xs leading-4 font-extrabold text-red-600 uppercase">
                {groupTitle}
              </h5>
            )}
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(68px,1fr))] gap-3 sm:grid-cols-3 xl:grid-cols-[repeat(3,112px)]">
              {names.map((name) => {
                const brand = brandLogos.get(name);
                return (
                  <li key={name}>
                    <Link
                      href={brandUrl(id, name)}
                      aria-label={`${name}: view in catalog`}
                      className={`flex h-full items-center justify-center rounded-xl border border-gray-200/80 bg-white transition-colors hover:border-gray-400 ${brand ? "min-h-20" : "min-h-16"}`}
                    >
                      {brand ? (
                        <Image
                          src={brand.logo}
                          alt=""
                          sizes={brand.wide ? "104px" : "46px"}
                          className={
                            brand.wide
                              ? "h-[46px] w-[104px] object-cover"
                              : "size-[46px]"
                          }
                        />
                      ) : (
                        <span className="text-center font-ui text-[10px] leading-4 font-semibold text-gray-800 sm:text-xs">
                          {name}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
