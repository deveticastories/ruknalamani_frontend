"use client";

import { useSyncExternalStore } from "react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { QuoteButton } from "./QuoteButton";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/** Stays at the top of the screen: see-through over the hero, dark and slimmer after scrolling. */
export function Header() {
  const scrolled = useSyncExternalStore(
    subscribe,
    () => window.scrollY > 20,
    () => false,
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-20 border bg-linear-to-b to-transparent backdrop-blur-3xl backdrop-brightness-90 transition-colors duration-300 ${
        scrolled
          ? "border-transparent bg-gray-900/95 shadow-lg shadow-black/20"
          : "border-white/25 from-white/15"
      }`}
    >
      <Container
        className={`flex h-20 items-center justify-between transition-[height] duration-300 motion-reduce:transition-none ${
          scrolled ? "" : "lg:h-[122px]"
        }`}
      >
        <Logo className="w-[237px]" />
        <DesktopNav />
        <QuoteButton className="-mr-[3px] hidden lg:flex" />
        <MobileMenu />
      </Container>
    </header>
  );
}
