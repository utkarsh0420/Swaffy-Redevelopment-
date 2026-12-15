import type { Metadata } from "next"
import { ServicesContent } from "@/components/services/services-content"

export const metadata: Metadata = {
  title: "Services — Growth, Digital Development, Automation & Business Systems",
  description:
    "Explore Swaffy services across performance marketing, SEO, custom website and software development, AI and WhatsApp automation, and CRM business systems.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return <ServicesContent />
}
