"use client";

import { usePathname } from "next/navigation";

/** The catalog design has a taller footer than the other pages. */
export function FooterSpace() {
  return usePathname() === "/products" ? (
    <div className="hidden h-[54px] xl:block" />
  ) : null;
}
