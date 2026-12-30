"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { mainNav } from "@/data/navigation";
import { useSelectedNav } from "@/hooks/useSelectedNav";
import { QuoteButton } from "./QuoteButton";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const selectedHref = useSelectedNav();
  const close = () => setOpen(false);
  const Icon = open ? X : Menu;

  return (
    <div
      className="lg:hidden"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="-mr-2.5 flex size-11 items-center justify-center text-white"
      >
        <Icon aria-hidden className="size-6" />
      </button>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto bg-gray-900 px-6 pt-2 pb-6"
      >
        <ul className="mb-4 font-heading text-base text-white">
          {mainNav.map(({ label, href }) => (
            <li key={label} className="border-b border-gray-800">
              <Link
                href={href}
                onClick={close}
                aria-current={href === selectedHref ? "location" : undefined}
                className={`group block py-3.5 active:text-brand ${href === selectedHref ? "font-semibold" : ""}`}
              >
                <span
                  className={`relative after:absolute after:inset-x-0 after:-bottom-1.5 after:h-1 after:origin-left after:rounded-[1px] after:bg-brand after:transition-transform group-active:after:scale-x-100 ${href === selectedHref ? "after:scale-x-100" : "after:scale-x-0"}`}
                >
                  {label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <QuoteButton className="flex" onClick={close} />
      </nav>
    </div>
  );
}
