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
import { FooterSpace } from "./FooterSpace";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="border-l-[3px] border-red-600 pl-2 font-heading text-base leading-6 font-semibold text-white">
      {children}
    </h2>
  );
}

type FooterLinksProps = { title: string; links: NavLink[] };

function FooterLinks({ title, links }: FooterLinksProps) {
  return (
    <nav aria-label={title}>
      <FooterHeading>{title}</FooterHeading>
      <ul className="mt-4 space-y-2">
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
    <footer id="contact" className="bg-gray-900 text-sm leading-6 text-gray-400">
      <Container className="pt-14 pb-[26px]">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-[400fr_200fr_220fr_284fr] xl:gap-x-12">
          <div className="sm:col-span-3 xl:col-span-1 xl:pt-3.5">
            <Logo className="w-[244px]" />
            <p className="mt-6 max-w-[360px] text-base xl:mt-[36.5px] xl:ml-[3px]">
              Supplier of Marine, Truck &amp; Trailer, Light Vehicle, Engine,
              Excavator, Crane and Industrial spare parts with global sourcing
              and fast delivery.
            </p>
          </div>

          <FooterLinks title="Quick Links" links={quickLinks} />
          <FooterLinks title="Our Offerings" links={offeringLinks} />

          <div>
            <FooterHeading>Contact Us</FooterHeading>
            <ul className="mt-4 space-y-3">
              {contactItems.map(({ label, icon: Icon, text, href }) => (
                <li key={text} className="flex gap-2">
                  <Icon
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-red-500"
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

        <div className="mt-[38px] flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-white/10 pt-5 font-ui">
          <p>© 2026 Rukn Al Amani Gen Tr LLC. All rights reserved.</p>
          <ul className="flex gap-6">
            {legalLinks.map(({ label, href }) => (
              <li key={label} className="whitespace-nowrap">
                <Link
                  href={href}
                  className="transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <FooterSpace />
      </Container>
    </footer>
  );
}
