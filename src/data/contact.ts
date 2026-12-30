import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

type ContactItem = {
  label: string;
  icon: LucideIcon;
  text: string;
  href?: string;
};

export const emailUrl = "mailto:info@alamanitrading.ae";
export const whatsappUrl = "https://wa.me/971569885371";

/** Google's embed for the company's own listing, Rukn Al Amani General Trading LLC. */
export const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.6!2d55.3752826!3d25.3341054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5bcc6e166957%3A0x453167e0fea7a3ff!2sRukn%20Al%20Amani%20General%20Trading%20LLC!5e0!3m2!1sen!2sae";

// TODO: the company's Google Maps listing shows a different phone number and
// closing time. See remember/missing-things.md.
export const contactItems: ContactItem[] = [
  {
    label: "Address",
    icon: MapPin,
    text: "Grand Business Center, Bukhatir Tower, Al Majaz 3, Sharjah, UAE",
  },
  {
    label: "Phone",
    icon: Phone,
    text: "+971 56 988 5371",
    href: "tel:+971569885371",
  },
  {
    label: "Email",
    icon: Mail,
    text: "info@alamanitrading.ae",
    href: emailUrl,
  },
  { label: "Business Hours", icon: Clock, text: "Mon - Sat: 8 AM - 6 PM" },
];
