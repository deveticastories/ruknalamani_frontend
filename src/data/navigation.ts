import { catalogUrl } from "./inventory";

export type NavLink = { label: string; href: string };

/** `width` is the text box width from Figma; it also stops links shifting when one turns bold. */
export const mainNav: (NavLink & { width: number })[] = [
  { label: "Home", href: "/", width: 45 },
  { label: "About", href: "/#about", width: 45 },
  { label: "Products", href: "/products", width: 65 },
  { label: "Industries", href: "/#industries", width: 71 },
  { label: "Contact Us", href: "/#contact", width: 80 },
];

export const quoteLink: NavLink = { label: "Get a Quote", href: "/#quote" };

export const quickLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Products Catalog", href: "/products" },
  { label: "Request a Quote", href: "/#quote" },
  { label: "Contact Details", href: "/#contact" },
];

export const offeringLinks: NavLink[] = [
  { label: "Marine Spare Parts", href: catalogUrl("marine") },
  { label: "Truck & Trailer Parts", href: catalogUrl("truck-trailer") },
  { label: "Light Vehicle Parts", href: catalogUrl("light-vehicle") },
  { label: "Engine Spare Parts", href: catalogUrl("engine") },
  { label: "Construction Equipment", href: catalogUrl("construction") },
  { label: "Crane Parts", href: catalogUrl("crane") },
];

// TODO: point these at the real pages once their content exists.
export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];
