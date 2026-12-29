import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { LocationMap } from "@/components/contact/LocationMap";
import { PageHero } from "@/components/layout/PageHero";
import { Faq } from "@/components/sections/Faq";
import heroImage from "../../../public/images/contact us.png";

export const metadata: Metadata = {
  title: "Contact Us | Rukn Al Amani General Trading LLC",
  description:
    "Get in touch with our team in Sharjah for product information, quotations, and business enquiries.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        image={heroImage}
        title="Your Enquiry Starts Here"
        description={
          "Have a question or a specific requirement? Get in touch with our team for product information, quotations, and business enquiries."
        }
        className="lg:pt-[487px]"
      />
      <ContactDetails />
      <LocationMap />
      <Faq />
    </main>
  );
}
