import type { StaticImageData } from "next/image";
import bus from "../../public/images/bus.png";
import crane from "../../public/images/crain.png";
import industry from "../../public/images/industry.png";
import ship from "../../public/images/ship.png";

/** Fills two columns, row by row. */
export const industries = [
  "Marine",
  "Shipping",
  "Oil & Gas",
  "Construction",
  "Mining",
  "Power Generation",
  "Transportation",
  "Logistics",
  "Industrial Manufacturing",
  "Government Projects",
];

type IndustryPhoto = {
  image: StaticImageData;
  alt: string;
  /** Size of the visible photo, and where it sits in the grid. */
  className: string;
  /** The ship and bus files include a shadow around the photo; this lets it hang outside. */
  imageClassName?: string;
};

export const industryPhotos: IndustryPhoto[] = [
  {
    image: ship,
    alt: "Container ship leaving a port at sunset",
    className: "aspect-[320/291]",
    imageClassName: "absolute -top-[3.2%] -left-[8.54%] w-[117.08%]",
  },
  {
    image: industry,
    alt: "Refinery with a red and white chimney",
    className: "aspect-[230/179] self-end",
  },
  {
    image: crane,
    alt: "Tower cranes above a building under construction",
    className: "aspect-[320/246]",
  },
  {
    image: bus,
    alt: "Coach with its lights on in front of snowy mountains",
    className: "aspect-[230/179] self-start",
    imageClassName: "absolute -top-[5.2%] -left-[11.88%] w-[123.77%]",
  },
];
