import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42";
