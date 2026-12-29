import {
  CircleCheck,
  Clock,
  FileText,
  Globe,
  Settings,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Advantage = { icon: LucideIcon; title: string; text: string };

export const advantages: Advantage[] = [
  {
    icon: ShieldCheck,
    title: "Genuine & OEM Parts",
    text: "100% authentic manufacturer parts and certified OEM spares for total equipment reliability.",
  },
  {
    icon: Globe,
    title: "Extensive Brand Coverage",
    text: "Direct partnerships with ZF Marine, MTU, BPW, Cummins, SAF, Toyota, Scania and many more.",
  },
  {
    icon: Zap,
    title: "Competitive Pricing",
    text: "Highly optimized international procurement rates resulting in direct savings for clients.",
  },
  {
    icon: Clock,
    title: "Fast Sourcing",
    text: "Proactive global sourcing capabilities to secure hard-to-find, obsolete, or urgent components.",
  },
  {
    icon: CircleCheck,
    title: "Reliable Delivery",
    text: "Streamlined logistics network delivering swiftly to key hubs across the Middle East & Africa.",
  },
  {
    icon: Settings,
    title: "Technical Assistance",
    text: "Experienced engineering catalog matching to verify engine models and exact OEM part numbers.",
  },
  {
    icon: FileText,
    title: "Export Documentation",
    text: "Hassle-free shipping documentation, custom compliance papers, and certificate processing.",
  },
];
