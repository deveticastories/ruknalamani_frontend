import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { QuoteButton } from "./QuoteButton";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 border border-white/25 bg-linear-to-b from-white/15 to-transparent backdrop-blur-3xl backdrop-brightness-90">
      <Container className="flex h-20 items-center justify-between lg:h-[122px]">
        <Logo className="w-[237px]" />
        <DesktopNav />
        <QuoteButton className="-mr-[3px] hidden lg:flex" />
        <MobileMenu />
      </Container>
    </header>
  );
}
