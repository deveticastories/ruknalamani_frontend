import {
  Anchor,
  Construction,
  Settings,
  Ship,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { brands, type Brand } from "./brands";

type CategoryDetails = {
  description: string;
  parts: string;
  brands: Brand[];
};

export type CategoryId =
  | "marine"
  | "truck-trailer"
  | "light-vehicle"
  | "engine"
  | "construction"
  | "crane";

export type InventoryCategory = {
  id: CategoryId;
  title: string;
  /** Short name on the catalog cards. */
  badge: string;
  icon: LucideIcon;
  /** Width and inner spacing of the tab, from Figma. Each one is different. */
  tabClassName: string;
  /** Set when the catalog page's filter button differs from the tab. */
  filter?: { title: string; className: string };
  /** Leave out until the content is ready; the tab then shows "coming soon". */
  details?: CategoryDetails;
};

// TODO: add `details` to the other five categories once the content exists.
export const inventory: InventoryCategory[] = [
  {
    id: "marine",
    title: "Marine Spare Parts",
    badge: "Marine Parts",
    icon: Ship,
    tabClassName: "w-[209px] pl-[19px] gap-[15px]",
    details: {
      description:
        "Comprehensive supply of components for main engines, auxiliary engines, and auxiliary systems.",
      parts:
        "Marine engines, gearboxes, propulsion, engine components, cooling, fuel systems, turbochargers, heat exchangers, pumps, filters, gaskets, bearings, electrical, steering, hydraulic parts, shafts, seals, impellers.",
      brands,
    },
  },
  {
    id: "truck-trailer",
    title: "Truck & Trailer Parts",
    badge: "Truck & Trailer",
    icon: Truck,
    tabClassName: "w-[204px] pl-[23px] gap-1.5",
    filter: { title: "Truck & Trailer", className: "w-[169px] pl-6 gap-2" },
  },
  {
    id: "light-vehicle",
    title: "Light Vehicle Parts",
    badge: "Light Vehicle",
    icon: Settings,
    tabClassName: "w-[210px] pl-6 gap-[15px]",
  },
  {
    id: "engine",
    title: "Engine Spare Parts",
    badge: "Engine Parts",
    icon: Wrench,
    tabClassName: "w-[198px] pl-[17px] gap-[15px]",
  },
  {
    id: "construction",
    title: "Construction Equipment",
    badge: "Construction Equipment",
    icon: Construction,
    tabClassName: "w-[235px] pl-[22px] gap-4",
  },
  {
    id: "crane",
    title: "Crane Parts",
    badge: "Crane Parts",
    icon: Anchor,
    tabClassName: "w-[147px] pl-4 gap-[13px] -ml-[3px]",
  },
];

export const catalogUrl = (id: CategoryId) =>
  `/products?category=${id}#catalog`;
