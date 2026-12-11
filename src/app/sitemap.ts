import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: new Date("2026-12-11T00:00:00.000Z"), changeFrequency: "monthly", priority: 1 }];
}
