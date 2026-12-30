import type { StaticImageData } from "next/image";
import baudouin from "../../public/images/brands/Baudouin.png";
import caterpillar from "../../public/images/brands/Caterpillar Marine.png";
import cummins from "../../public/images/brands/Cummins Marine.png";
import detroitDiesel from "../../public/images/brands/Detroit Diesel.png";
import deutz from "../../public/images/brands/Deutz.png";
import doosan from "../../public/images/brands/Doosan.png";
import hyundai from "../../public/images/brands/Hyundai SeasAll.png";
import johnDeere from "../../public/images/brands/John Deere Marine.png";
import man from "../../public/images/brands/MAN Marine.png";
import mitsubishi from "../../public/images/brands/Mitsubishi Marine.png";
import mtu from "../../public/images/brands/MTU.png";
import perkins from "../../public/images/brands/Perkins Marine.png";
import scania from "../../public/images/brands/Scania Marine.png";
import volvoPenta from "../../public/images/brands/Volvo Penta.png";
import yanmar from "../../public/images/brands/Yanmar.png";
import zf from "../../public/images/brands/ZF Marine (1).png";

export type Brand = {
  name: string;
  logo: StaticImageData;
  /** A long, thin logo that is shown wider so its lettering can be read. */
  wide?: boolean;
};

/** Used by the moving row and by Marine's brand coverage, in this order. */
export const brands: Brand[] = [
  { name: "ZF", logo: zf },
  { name: "MTU", logo: mtu },
  { name: "Volvo Penta", logo: volvoPenta },
  { name: "Cummins Marine", logo: cummins },
  { name: "Doosan", logo: doosan },
  { name: "Yanmar", logo: yanmar },
  { name: "Caterpillar", logo: caterpillar },
  { name: "Perkins", logo: perkins },
  { name: "MAN", logo: man },
  { name: "Detroit Diesel", logo: detroitDiesel },
  { name: "Scania", logo: scania },
  { name: "Deutz", logo: deutz },
  { name: "John Deere", logo: johnDeere },
  { name: "Baudouin", logo: baudouin },
  { name: "Mitsubishi Heavy Industries", logo: mitsubishi, wide: true },
  { name: "Hyundai SeasAll", logo: hyundai, wide: true },
];

/** Finds a logo by brand name. Brands without a logo file show their name. */
export const brandLogos = new Map(brands.map((brand) => [brand.name, brand]));
