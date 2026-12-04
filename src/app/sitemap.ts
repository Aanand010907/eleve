import type { MetadataRoute } from "next";
import { NAVIGATION_DESTINATIONS } from "@/config/navigation";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://eleve-bhuj.example";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAVIGATION_DESTINATIONS.map((dest) => ({
    url: `${BASE_URL}${dest.href === "/" ? "" : dest.href}`,
    changeFrequency: dest.href === "/" ? "weekly" : "monthly",
    priority: dest.href === "/" ? 1 : 0.8,
  }));
}
