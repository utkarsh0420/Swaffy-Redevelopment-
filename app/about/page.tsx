import type { Metadata } from "next"
import { AboutContent } from "@/components/about/about-content"

export const metadata: Metadata = {
  title: "About Us — Better Businesses Are Built on Better Systems",
  description:
    "Swaffy operates at the intersection of business growth, technology, automation, custom software, and digital infrastructure—serving clients and building Swaffy Solar OS.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return <AboutContent />
}
