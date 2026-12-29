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
    <h2 className="border-l-[3px] border-red-600 pl-2 font-heading text-sm leading-5 font-semibold text-white">
      {children}
    </h2>
  );
}

type FooterLinksProps = {
  title: string;
  links: NavLink[];
  /** Space above the list. */
  listClassName: string;
};

function FooterLinks({ title, links, listClassName }: FooterLinksProps) {
  return (
    <nav aria-label={title}>
      <FooterHeading>{title}</FooterHeading>
      <ul className={`leading-[25.74px] ${listClassName}`}>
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
            <p className="mt-6 max-w-[445px] text-sm leading-5 xl:mt-[36.5px] xl:ml-[3px]">
              Supplier of Marine, Truck &amp; Trailer, Light Vehicle, Engine,
              Excavator, Crane and Industrial spare parts with global sourcing
              and fast delivery.
            </p>
          </div>

          <FooterLinks
            title="Quick Links"
            links={quickLinks}
            listClassName="mt-3"
          />
          <FooterLinks
            title="Our Offerings"
            links={offeringLinks}
            listClassName="mt-[14.6px]"
          />

          <div>
            <FooterHeading>Contact Us</FooterHeading>
            <ul className="mt-[23px] space-y-[14.3px] leading-[14.3px]">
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

        <div className="mt-[38px] flex flex-wrap justify-between gap-x-6 border-t-[0.72px] border-white/10 pt-[14.3px] font-ui text-[9.44px] leading-[14.3px] text-gray-500 xl:-mr-px xl:ml-1">
          <p>© 2026 Rukn Al Amani Gen Tr LLC. All rights reserved.</p>
          <ul className="mt-[14.7px] flex gap-[22px] xl:w-[169px]">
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
