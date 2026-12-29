import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { contactItems } from "@/data/contact";
import {
  legalLinks,
  offeringLinks,
  quickLinks,
  type NavLink,
} from "@/data/navigation";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-l-[3px] border-red-600 pl-2 font-heading text-sm leading-5 font-semibold text-white">
      {children}
    </h2>
  );
}

function FooterLinks({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <nav aria-label={title}>
      <FooterHeading>{title}</FooterHeading>
      <ul className="mt-3 leading-[26px]">
        {links.map(({ label, href }) => (
          <li key={label}>
            <Link href={href} className="transition-colors hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-xs text-gray-400">
      <Container className="pt-14 pb-[26px]">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-[616fr_209fr_255fr_168fr] xl:gap-x-0">
          <div className="sm:col-span-3 xl:col-span-1 xl:pt-3.5">
            <Logo className="w-[244px]" />
            <p className="mt-6 max-w-[440px] text-sm leading-5 xl:mt-[38px]">
              Supplier of Marine, Truck &amp; Trailer, Light Vehicle, Engine,
              Excavator, Crane and Industrial spare parts with global sourcing
              and fast delivery.
            </p>
          </div>

          <FooterLinks title="Quick Links" links={quickLinks} />
          <FooterLinks title="Our Offerings" links={offeringLinks} />

          <div>
            <FooterHeading>Contact Us</FooterHeading>
            <ul className="mt-[23px] space-y-[15px] leading-[14px]">
              {contactItems.map(({ label, icon: Icon, text, href }) => (
                <li key={text} className="flex gap-1.5">
                  <Icon
                    aria-hidden
                    className="mt-px size-3 shrink-0 text-red-500"
                  />
                  {href ? (
                    <a
                      href={href}
                      className="transition-colors hover:text-white"
                    >
                      {text}
                    </a>
                  ) : (
                    <span>
                      {label === "Business Hours" && "Hours: "}
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[39px] flex flex-wrap justify-between gap-x-6 border-t border-gray-800 pt-4 font-ui text-[9.3px] leading-[14px] text-gray-500">
          <p>© 2026 Rukn Al Amani Gen Tr LLC. All rights reserved.</p>
          <ul className="mt-3.5 flex gap-6 xl:w-[168px]">
            {legalLinks.map(({ label, href }) => (
              <li key={label} className="whitespace-nowrap">
                <Link href={href} className="transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
