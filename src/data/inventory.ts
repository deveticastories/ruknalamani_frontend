import {
  Anchor,
  Construction,
  Settings,
  Ship,
  Truck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { brands } from "./brands";

type BrandGroup = {
  /** Only needed when a category has more than one group. */
  title?: string;
  /** Names that match one in `brands.ts` show its logo, others show as text. */
  names: string[];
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
  description: string;
  parts: string;
  brandGroups: BrandGroup[];
};

export const inventory: InventoryCategory[] = [
  {
    id: "marine",
    title: "Marine Spare Parts",
    badge: "Marine Parts",
    icon: Ship,
    tabClassName: "w-[209px] pl-[19px] gap-[15px]",
    description:
      "Comprehensive supply of components for main engines, auxiliary engines, and auxiliary systems.",
    parts:
      "Marine engines, gearboxes, propulsion, engine components, cooling, fuel systems, turbochargers, heat exchangers, pumps, filters, gaskets, bearings, electrical, steering, hydraulic parts, shafts, seals, impellers.",
    brandGroups: [{ names: brands.map(({ name }) => name) }],
  },
  {
    id: "truck-trailer",
    title: "Truck & Trailer Parts",
    badge: "Truck & Trailer",
    icon: Truck,
    tabClassName: "w-[204px] pl-[23px] gap-1.5",
    filter: { title: "Truck & Trailer", className: "w-[169px] pl-6 gap-2" },
    description:
      "Premium grade spares for heavy-duty commercial transport and towing assemblies.",
    parts:
      "Engine, transmission, gearbox, differential, axle, brake, clutch, suspension, steering, cooling, electrical, lighting, body, wheel bearings, air systems.",
    brandGroups: [
      {
        title: "Truck Brands",
        names: [
          "MAN",
          "Mercedes-Benz",
          "Volvo Penta",
          "Scania",
          "DAF",
          "Iveco",
          "Isuzu",
          "Hino",
          "Fuso",
          "Ashok Leyland",
          "Tata",
          "Sinotruk HOWO",
          "FAW",
          "Dongfeng",
        ],
      },
      {
        title: "Trailer Brands",
        names: [
          "BPW",
          "SAF-Holland",
          "JOST",
          "WABCO",
          "Knorr-Bremse",
          "Meritor",
          "Hendrickson",
          "York",
        ],
      },
    ],
  },
  {
    id: "light-vehicle",
    title: "Light Vehicle Parts",
    badge: "Light Vehicle",
    icon: Settings,
    tabClassName: "w-[210px] pl-6 gap-[15px]",
    description:
      "OEM and high-quality replacement parts for passenger cars, SUVs, and commercial pickups.",
    parts:
      "Braking, engine gaskets, cooling systems, electricals, suspension components, timing kits, filters, sensors, and steering gear.",
    brandGroups: [
      {
        title: "Japanese Brands",
        names: [
          "Toyota",
          "Nissan",
          "Honda",
          "Mazda",
          "Mitsubishi Heavy Industries",
          "Suzuki",
          "Isuzu",
          "Subaru",
          "Lexus",
          "Infiniti",
        ],
      },
      {
        title: "Korean Brands",
        names: ["Hyundai SeasAll", "Kia", "Daewoo", "SsangYong", "Genesis"],
      },
    ],
  },
  {
    id: "engine",
    title: "Engine Spare Parts",
    badge: "Engine Parts",
    icon: Wrench,
    tabClassName: "w-[198px] pl-[17px] gap-[15px]",
    description:
      "Precision-engineered internal engine parts for light, medium, and heavy-duty drivetrains.",
    parts:
      "Cylinder block, head, liners, pistons, rings, rods, crankshaft, camshaft, bearings, valves, timing components, pumps, injectors, turbochargers, intercoolers, radiators, thermostats, sensors, filters, gasket kits, seal kits.",
    brandGroups: [
      {
        names: [
          "Caterpillar",
          "Cummins Marine",
          "Perkins",
          "Deutz",
          "Detroit Diesel",
          "Volvo Penta",
          "Scania",
          "MAN",
          "Mercedes-Benz",
        ],
      },
    ],
  },
  {
    id: "construction",
    title: "Construction Equipment",
    badge: "Construction Equipment",
    icon: Construction,
    tabClassName: "w-[235px] pl-[22px] gap-4",
    description:
      "Heavy excavator and earthmoving machinery spares designed to withstand heavy workloads.",
    parts:
      "Excavator parts, hydraulic pumps, swing motors, travel motors, undercarriage, rollers, sprockets, idlers, buckets, teeth, pins, bushings, cylinders, final drives.",
    brandGroups: [
      {
        names: [
          "Komatsu",
          "Caterpillar",
          "Hitachi",
          "Volvo Penta",
          "Kobelco",
          "Hyundai SeasAll",
          "Doosan",
          "JCB",
          "Sany",
        ],
      },
    ],
  },
  {
    id: "crane",
    title: "Crane Parts",
    badge: "Crane Parts",
    icon: Anchor,
    tabClassName: "w-[147px] pl-4 gap-[13px] -ml-[3px]",
    description:
      "Load-bearing safety-critical components for mobile, crawler, and industrial tower cranes.",
    parts:
      "Boom components, hydraulic cylinders, wire ropes, hooks, winches, slew bearings, pumps, control valves, electrical parts.",
    brandGroups: [
      {
        names: [
          "Tadano",
          "Kato",
          "Liebherr",
          "Terex",
          "Demag",
          "Manitowoc",
          "Sany",
          "Zoomlion",
        ],
      },
    ],
  },
];

/** With `search`, the catalog opens with that text in its search box. */
export const catalogUrl = (id: CategoryId, search?: string) =>
  `/products?category=${id}${search ? `&search=${encodeURIComponent(search)}` : ""}#catalog`;
