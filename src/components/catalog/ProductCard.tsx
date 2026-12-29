import { ChevronRight, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/catalog";
import { whatsappUrl } from "@/data/contact";
import { inventory } from "@/data/inventory";
import { quoteLink } from "@/data/navigation";

const labelStyles =
  "flex items-center gap-1 text-[10px] leading-[15px] font-semibold tracking-[1.5px] text-[#8496b0] uppercase xl:text-[#aabbd2]";
const buttonStyles =
  "flex h-[37px] items-center justify-center rounded-xl text-xs font-bold text-white transition-colors";

export function ProductCard({ product }: { product: Product }) {
  const { title, description, parts, brands, moreBrands, image } = product;
  const category = inventory.find(({ id }) => id === product.category)!;
  const message = `Hello, I would like to enquire about ${title}.`;

  return (
    // The item stays still while the card inside it rises, so the card does not
    // flicker when the cursor is on its bottom edge.
    <li className="group">
      <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#f4f7f8] bg-white font-ui shadow-[0_1px_2px_#0000000a] transition-[translate,box-shadow] duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-12px_#0000002e]">
        <div className="relative h-[236px] bg-[#fafafb]">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 376px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <p className="absolute top-4 right-4 flex h-[29px] items-center rounded-xl bg-white px-[15px] text-[10px] font-bold tracking-[1px] text-[#eb050c] uppercase">
            {category.badge}
          </p>
        </div>

        <div className="flex grow flex-col p-6 sm:max-lg:p-5 xl:p-8 xl:pt-[31px]">
          <h2 className="text-xl leading-[27.5px] font-bold tracking-[-0.5px] text-[#071b34]">
            {title}
          </h2>
          <p className="mt-[11px] text-sm leading-[22.4px] tracking-[0.15px] text-[#627593]">
            {description}
          </p>

          <h3 className={`mt-6 ${labelStyles}`}>
            <Info aria-hidden className="size-3" />
            Covered Parts
          </h3>
          <ul className="mt-2 flex flex-wrap gap-[6.5px] text-xs font-semibold text-[#435c7b] xl:text-[10px]">
            {parts.map((part) => (
              <li
                key={part}
                className="rounded-[5px] bg-[#fdfdff] px-[9.5px] py-1 leading-[14px] tracking-[0.25px]"
              >
                {part}
              </li>
            ))}
          </ul>

          <h3 className={`mt-6 ${labelStyles}`}>OEM Coverage</h3>
          <ul className="mt-[7px] flex flex-wrap gap-[5.7px] text-[11px] font-bold text-[#eb050c] xl:text-[9px]">
            {brands.map((brand) => (
              <li
                key={brand}
                className="rounded-[5px] border border-[#fffafa] bg-[#fffdfd] px-2 leading-[17.4px] tracking-[0.25px]"
              >
                {brand}
              </li>
            ))}
            {moreBrands && (
              <li className="self-center font-medium leading-[14.5px] text-[#8496b0] xl:text-[#acbdd4]">
                +{moreBrands} more
              </li>
            )}
          </ul>

          <div className="mt-auto pt-[30px]">
            <div className="-mx-6 flex flex-wrap items-center justify-between gap-x-2 gap-y-3 border-t border-[#fafcfc] px-6 pt-6 sm:max-lg:-mx-5 sm:max-lg:px-5 xl:-mx-8 xl:px-8">
              <p className="text-base leading-6 font-bold text-[#eb050c]">
                Contact for Price
              </p>
              <div className="flex gap-2">
                <Link
                  href={quoteLink.href}
                  aria-label={`Request a quote for ${title}`}
                  className={`${buttonStyles} w-[74px] gap-1.5 bg-[#020816] hover:bg-gray-800`}
                >
                  RFQ
                  <ChevronRight aria-hidden className="size-3.5" />
                </Link>
                <a
                  href={`${whatsappUrl}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Inquire about ${title} on WhatsApp`}
                  className={`${buttonStyles} w-[73px] bg-[#11b344] hover:bg-green-700`}
                >
                  Inquire
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    </li>
  );
}
