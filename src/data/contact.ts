import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

type ContactItem = {
  label: string;
  icon: LucideIcon;
  text: string;
  href?: string;
};

export const emailUrl = "mailto:info@alamanitrading.ae";
export const whatsappUrl = "https://wa.me/971569885371";

/** Google's embed for Al Reem Building, Muwaileh Commercial, Sharjah. */
export const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.6!2d55.4440001!3d25.2929637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5efcd0db9fc9%3A0x44a5b616d604e3fa!2sAl%20Reem%20Building!5e0!3m2!1sen!2sae";

// TODO: the company's Google Maps listing shows a different address, phone
// number and closing time. See remember/missing-things.md.
export const contactItems: ContactItem[] = [
  {
    label: "Address",
    icon: MapPin,
    text: "Office 605-79, Al Reem Bldg, Muwailah, Sharjah, UAE",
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
