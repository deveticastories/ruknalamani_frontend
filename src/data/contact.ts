import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

type ContactItem = {
  label: string;
  icon: LucideIcon;
  text: string;
  href?: string;
};

export const emailUrl = "mailto:info@alamanitrading.ae";
export const whatsappUrl = "https://wa.me/971569885371";

/** Google's embed for the office's business centre, Al Areej Business Center Muwaileh Br. */
export const mapUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.3!2d55.4440379!3d25.2930041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5f9c71c8490f%3A0x7e715d5cce848f70!2sAl%20Areej%20Business%20Center%20Muwaileh%20Br!5e0!3m2!1sen!2sae";

// TODO: the company's Google Maps listing shows a different phone number and
// closing time. See remember/missing-things.md.
export const contactItems: ContactItem[] = [
  {
    label: "Address",
    icon: MapPin,
    text: "Areej Business Center Branch 1, Al Reem Office Building, Office 605-79, Muwailah Commercial, Sharjah, UAE",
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
