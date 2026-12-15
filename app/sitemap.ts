import type { MetadataRoute } from "next"
import { SWAFFY_CONTACT } from "@/lib/swaffy-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/solar-os", "/about", "/contact"]
  return routes.map((route) => ({
    url: `${SWAFFY_CONTACT.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/solar-os" || route === "/services" ? 0.9 : 0.8,
  }))
}
