import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";

type ContactItem = { icon: LucideIcon; text: string; href?: string };

export const emailUrl = "mailto:info@alamanitrading.ae";
export const whatsappUrl = "https://wa.me/971569885371";

export const contactItems: ContactItem[] = [
  { icon: MapPin, text: "Office 605-79, Al Reem Bldg, Muwailah, Sharjah, UAE" },
  { icon: Phone, text: "+971 56 988 5371", href: "tel:+971569885371" },
  {
    icon: Mail,
    text: "info@alamanitrading.ae",
    href: emailUrl,
  },
  { icon: Clock, text: "Hours: Mon - Sat: 8 AM - 6 PM" },
];
