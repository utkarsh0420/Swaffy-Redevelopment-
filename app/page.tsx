import type { Metadata } from "next"
import { HeroSection } from "@/components/home/hero-section-new"
import { PillarsSection } from "@/components/home/pillars-section"
import { WhatWeBuildSection } from "@/components/home/what-we-build"
import { SolarOsShowcase } from "@/components/home/solar-os-showcase"
import { HowWeWorkSection } from "@/components/home/how-we-work"
import { WhySwaffySection } from "@/components/home/why-swaffy-section"
import { FinalCtaSection } from "@/components/home/final-cta"

export const metadata: Metadata = {
  title: "SWAFFY — Build the Systems Behind Your Next Stage of Growth",
  description:
    "From customer acquisition to intelligent automation and custom technology, Swaffy helps businesses build, operate and scale with confidence. Creators of Swaffy Solar OS.",
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <PillarsSection />
      <WhatWeBuildSection />
      <SolarOsShowcase />
      <HowWeWorkSection />
      <WhySwaffySection />
      <FinalCtaSection />
    </main>
  )
}
