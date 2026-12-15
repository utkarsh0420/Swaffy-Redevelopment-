import type { Metadata } from "next"
import { SolarOsContent } from "@/components/solar-os/solar-os-content"
import { SWAFFY_CONTACT } from "@/lib/swaffy-data"

export const metadata: Metadata = {
  title: "Swaffy Solar OS — Solar Business Management Software & Solar CRM",
  description:
    "Swaffy Solar OS is the operating system for solar businesses—uniting solar lead management, site surveys, solar calculations, product catalogue, pricing, and quotations in one workspace.",
  keywords: [
    "Solar Business Management Software",
    "Solar CRM",
    "Solar Lead Management Software",
    "Solar Proposal Software",
    "Swaffy Solar OS",
  ],
  alternates: { canonical: "/solar-os" },
}

const softwareJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Swaffy Solar OS",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Connected workspace for solar installation companies covering lead management, customer records, solar calculator, product catalogue, pricing management, site surveys, and proposals.",
  creator: {
    "@type": "Organization",
    name: "SWAFFY",
    url: SWAFFY_CONTACT.siteUrl,
  },
}

export default function SolarOsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <SolarOsContent />
    </>
  )
}
