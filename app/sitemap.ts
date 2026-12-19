import type { MetadataRoute } from "next";
import { projectPages, siteUrl } from "./seo";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

export default function sitemap(): MetadataRoute.Sitemap {
  // Include every public, canonical page. Omit lastModified unless an actual edit date is known.
  return ["/", ...Object.values(projectPages).map(project => project.path)].map(path => ({
    url: new URL(path, siteUrl).href,
  }));
}

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42";
