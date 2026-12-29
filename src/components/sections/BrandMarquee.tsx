"use client";

import Image from "next/image";
import { useState } from "react";
import { brands } from "@/data/brands";

/** The moving row of logos. Pressing a card makes its logo the bright one. */
export function BrandMarquee() {
  const [bright, setBright] = useState<string>();

  return (
    // Two identical copies slide left by one copy, so the loop has no seam.
    <div className="relative mt-10 flex w-max animate-marquee lg:mt-[52px]">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0} className="flex shrink-0">
          {brands.map(({ name, logo }) => (
            <li
              key={name}
              className="mr-4 w-[44vw] max-w-[276px] shrink-0 md:mr-[min(4.79vw,69px)] md:w-[19.17vw]"
            >
              <button
                type="button"
                aria-pressed={name === bright}
                tabIndex={copy > 0 ? -1 : undefined}
                // Keeps a slow press on this card while the card slides away.
                onPointerDown={(event) =>
                  event.currentTarget.setPointerCapture(event.pointerId)
                }
                onClick={() => setBright(name)}
                className="group flex aspect-[276/260] w-full cursor-pointer items-center justify-center bg-[#e2e2e2] -outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand"
              >
                <Image
                  src={logo}
                  alt={name}
                  sizes="109px"
                  className={`h-auto transition-opacity duration-300 w-[39.5%] ${
                    name === bright
                      ? ""
                      : "opacity-60 group-hover:opacity-100 group-active:opacity-100"
                  }`}
                />
              </button>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
