import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

/** Add new pages here so that Google finds them. */
const pages = ["/", "/products", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({ url: `${siteUrl}${page}` }));
}
