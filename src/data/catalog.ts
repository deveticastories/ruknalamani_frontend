import type { StaticImageData } from "next/image";
import airBrakes from "../../public/images/catalog/air-brakes.jpg";
import axlesSuspension from "../../public/images/catalog/axles-suspension.jpg";
import craneHook from "../../public/images/catalog/crane-hook.jpg";
import cylinderBlock from "../../public/images/catalog/cylinder-block.jpg";
import excavatorHydraulic from "../../public/images/catalog/excavator-hydraulic.jpg";
import excavatorUndercarriage from "../../public/images/catalog/excavator-undercarriage.jpg";
import inductionTurbo from "../../public/images/catalog/induction-turbo.jpg";
import japaneseVehicle from "../../public/images/catalog/japanese-vehicle.jpg";
import koreanVehicle from "../../public/images/catalog/korean-vehicle.jpg";
import marineCooling from "../../public/images/catalog/marine-cooling.jpg";
import marinePropulsion from "../../public/images/catalog/marine-propulsion.jpg";
import transmission from "../../public/images/catalog/transmission.jpg";
import { catalogUrl, type CategoryId } from "./inventory";

export type Product = {
  category: CategoryId;
  title: string;
  description: string;
  parts: string[];
  brands: string[];
  /** The "+N more" count from the design. */
  moreBrands?: number;
  /** The brands behind that count. Not shown, but the search finds them. */
  hiddenBrands?: string[];
  /** 1128 x 708px: three times the size it has on the card. */
  image: StaticImageData;
};

// The photos are free stock photos; remember/photo-sources.md lists where from.
export const products: Product[] = [
  {
    category: "marine",
    title: "Marine Engine & Propulsion Spares",
    description:
      "OEM components for marine propulsion and drivelines: marine engines, gearboxes, propulsion systems, engine components, cooling, fuel systems, steering, hydraulic parts, shafts, seals, and impellers.",
    parts: ["Marine Engines", "Gearboxes", "Propulsion", "Cooling", "Shafts", "Seals", "Impellers"],
    brands: ["ZF Marine", "MTU", "Volvo Penta", "Cummins Marine", "Doosan", "Yanmar", "Caterpillar Marine", "MAN Marine"],
    moreBrands: 1,
    image: marinePropulsion,
  },
  {
    category: "marine",
    title: "Marine Cooling & Auxiliary Systems",
    description:
      "High-capacity auxiliary cooling, turbocharging, and fluid handling: turbochargers, heat exchangers, pumps, filters, gaskets, bearings, electrical spares.",
    parts: ["Turbochargers", "Heat Exchangers", "Pumps", "Filters", "Gaskets", "Bearings", "Electrical"],
    brands: ["Caterpillar Marine", "Perkins Marine", "MAN Marine", "Deutz", "John Deere Marine", "Baudouin", "Mitsubishi Marine", "Hyundai SeasAll"],
    image: marineCooling,
  },
  {
    category: "truck-trailer",
    title: "Heavy Duty Axles & Suspensions",
    description:
      "Critical support components for commercial trailers and cargo transport: axle assemblies, landing gear, fifth wheels, suspension linkages, shock absorbers, body panels, and wheel bearings.",
    parts: ["Axle", "Suspension", "Wheel Bearings", "Landing Gear", "Body Panels"],
    brands: ["BPW", "SAF-Holland", "JOST", "Hendrickson", "York"],
    image: axlesSuspension,
  },
  {
    category: "truck-trailer",
    title: "Commercial Vehicle Air & Brake Systems",
    description:
      "Safety-critical braking components for truck-trailer combinations: brake pads, calipers, air systems, valves, and compressors.",
    parts: ["Brake Pads", "Clutch", "Air Systems", "Valves", "Compressors"],
    brands: ["WABCO", "Knorr-Bremse", "Meritor", "BPW", "SAF-Holland"],
    image: airBrakes,
  },
  {
    category: "truck-trailer",
    title: "Truck Transmission & Drivetrain Parts",
    description:
      "Heavy-duty truck engine, transmission, gearbox, differential, axle, clutch, steering, and cooling components.",
    parts: ["Truck Engines", "Transmission", "Gearbox", "Differential", "Steering", "Cooling", "Electrical", "Lighting"],
    brands: ["MAN", "Mercedes-Benz", "Volvo Trucks", "Scania", "DAF", "Iveco", "Isuzu", "Hino"],
    moreBrands: 6,
    hiddenBrands: ["Fuso", "Ashok Leyland", "Tata", "Sinotruk HOWO", "FAW", "Dongfeng"],
    image: transmission,
  },
  {
    category: "light-vehicle",
    title: "Japanese Light Vehicle Spares",
    description:
      "Full range of replacement components for Japanese passenger cars, utility SUVs, and commercial pickups: brakes, engine components, suspension, steering, cooling, electrical parts, filters, and gaskets.",
    parts: ["Engine Components", "Brakes", "Suspension", "Steering", "Electrical", "Filters", "Gaskets"],
    brands: ["Toyota", "Nissan", "Honda", "Mazda", "Mitsubishi", "Suzuki", "Isuzu", "Subaru"],
    moreBrands: 2,
    hiddenBrands: ["Lexus", "Infiniti"],
    image: japaneseVehicle,
  },
  {
    category: "light-vehicle",
    title: "Korean Light Vehicle Spares",
    description:
      "Premium engine mounts, timing kits, cooling systems, brake linings, and electrical sensors for Korean automotive brands.",
    parts: ["Timing Kits", "Filters", "Cooling", "Sensors", "Brake Linings", "Electrical"],
    brands: ["Hyundai", "Kia", "Daewoo", "SsangYong", "Genesis"],
    image: koreanVehicle,
  },
  {
    category: "engine",
    title: "Cylinder Blocks & Internal Engine Parts",
    description:
      "Internal drivetrain components for complete motor overhaul: cylinder block, cylinder head, liners, pistons, piston rings, rods, crankshaft, camshaft, and bearings.",
    parts: ["Cylinder Block", "Head", "Liners", "Pistons", "Rings", "Rods", "Crankshaft", "Camshaft", "Bearings"],
    brands: ["Caterpillar", "Cummins", "Perkins", "Deutz", "Detroit Diesel", "Volvo", "Scania", "MAN"],
    moreBrands: 1,
    hiddenBrands: ["Mercedes-Benz"],
    image: cylinderBlock,
  },
  {
    category: "engine",
    title: "Engine Induction & Fuel Systems",
    description:
      "High pressure fuel systems and turbocharging parts: injectors, pumps, turbochargers, intercoolers, radiators, thermostats, sensors, filters, gasket kits, and seal kits.",
    parts: ["Injectors", "Pumps", "Turbochargers", "Intercoolers", "Radiators", "Gaskets", "Seals", "Sensors"],
    brands: ["Caterpillar", "Cummins", "Perkins", "Deutz", "Detroit Diesel", "Volvo", "Scania", "MAN"],
    moreBrands: 1,
    hiddenBrands: ["Mercedes-Benz"],
    image: inductionTurbo,
  },
  {
    category: "construction",
    title: "Excavator Hydraulic & Drive Systems",
    description:
      "Heavy earthmover hydraulic parts and drive systems: hydraulic pumps, swing motors, travel motors, and final drives.",
    parts: ["Hydraulic Pumps", "Swing Motors", "Travel Motors", "Final Drives"],
    brands: ["Komatsu", "Caterpillar", "Hitachi", "Volvo", "Kobelco", "Hyundai", "Doosan", "JCB"],
    moreBrands: 1,
    hiddenBrands: ["Sany"],
    image: excavatorHydraulic,
  },
  {
    category: "construction",
    title: "Excavator Attachments & Undercarriage",
    description:
      "Ground engaging parts and wear-resistant machinery components: track rollers, sprockets, idlers, buckets, teeth, pins, bushings, and cylinders.",
    parts: ["Undercarriage", "Rollers", "Sprockets", "Idlers", "Buckets", "Teeth", "Pins", "Bushings", "Cylinders"],
    brands: ["Komatsu", "Caterpillar", "Hitachi", "Volvo", "Kobelco", "Hyundai", "Doosan", "JCB"],
    moreBrands: 1,
    hiddenBrands: ["Sany"],
    image: excavatorUndercarriage,
  },
  {
    category: "crane",
    title: "Crane Lift & Load Control Components",
    description:
      "Lifting safety components for heavy mobile and crawler cranes: boom components, hydraulic cylinders, wire ropes, hooks, winches, slew bearings, pumps, control valves, electrical parts.",
    parts: ["Boom Components", "Hydraulic Cylinders", "Wire Ropes", "Hooks", "Winches", "Slew Bearings", "Pumps", "Valves", "Electrical"],
    brands: ["Tadano", "Kato", "Liebherr", "Terex", "Demag", "Manitowoc", "Sany", "Zoomlion"],
    image: craneHook,
  },
];

/**
 * The catalog page showing one brand's products. The catalog shortens some
 * names ("Volvo Penta" is "Volvo" on engine parts), so this drops words from
 * the end until a product matches. With no match it shows the whole category.
 */
export function brandUrl(category: CategoryId, brand: string) {
  const covered = products
    .filter((product) => product.category === category)
    .flatMap(({ brands, hiddenBrands = [] }) => [...brands, ...hiddenBrands]);
  const words = brand.split(" ");
  while (words.length > 0) {
    const name = words.join(" ");
    if (covered.some((item) => `${item} `.startsWith(`${name} `))) {
      return catalogUrl(category, name);
    }
    words.pop();
  }
  return catalogUrl(category);
}
