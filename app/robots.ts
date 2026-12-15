import type { MetadataRoute } from "next"
import { SWAFFY_CONTACT } from "@/lib/swaffy-data"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SWAFFY_CONTACT.siteUrl}/sitemap.xml`,
  }
}
