"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Layers, Cpu, TrendingUp } from "lucide-react"
import { useConversation } from "@/components/site-shell"
import { Button } from "@/components/ui/button"
import RadialOrbitalTimeline, {
  type TimelineItem,
} from "@/components/ui/radial-orbital-timeline"

const ARCHITECTURE_TIMELINE_DATA: TimelineItem[] = [
  {
    id: 1,
    title: "Growth",
    date: "Layer 01",
    content:
      "Demand & Acquisition — Qualified traffic, high-intent landing pages, Paid Media Architecture, Technical SEO, and Conversion Funnels.",
    category: "Demand & Acquisition",
    icon: TrendingUp,
    relatedIds: [2, 3],
    status: "completed",
    energy: 100,
  },
  {
    id: 2,
    title: "Systems",
    date: "Layer 02",
    content:
      "Operations & Automation — Connected CRM & Pipeline Logic, WhatsApp & AI Workflows, and real-time Executive Dashboards.",
    category: "Operations & Automation",
    icon: Layers,
    relatedIds: [1, 3],
    status: "completed",
    energy: 95,
  },
  {
    id: 3,
    title: "Technology",
    date: "Layer 03",
    content:
      "Custom Software & Platforms — Next.js Web Applications, Custom Business Tools, and Swaffy Solar OS built in-house.",
    category: "Custom Software & Platforms",
    icon: Cpu,
    relatedIds: [1, 2],
    status: "in-progress",
    energy: 90,
  },
]

export function HeroSection() {
  const { openConversation } = useConversation()

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 border-b border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#090d14] overflow-hidden">
      {/* Restrained top hairline light */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/40 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[280px] rounded-full bg-[#2563eb]/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Positioning & Primary Actions */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white dark:bg-[#0b0f17] border border-slate-200 dark:border-white/[0.1] text-xs font-mono tracking-wide text-slate-700 dark:text-slate-300 shadow-xs dark:shadow-none">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-600 dark:bg-[#38bdf8]" aria-hidden="true" />
              <span>Growth · Systems · Technology</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.07] text-balance">
              Build the systems behind your{" "}
              <span className="text-gradient-brand">next stage of growth.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              From customer acquisition to intelligent automation and custom technology, Swaffy helps
              businesses build, operate and scale with confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Button
                type="button"
                onClick={() =>
                  openConversation({
                    heading: "Let's build the right system.",
                    subheading:
                      "Tell us where your business is today across acquisition, operations, or custom software.",
                  })
                }
                className="group"
              >
                <span>Let&apos;s Build Something</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>

              <Button asChild variant="outline">
                <Link href="/services">
                  <span>Explore What We Do</span>
                </Link>
              </Button>
            </div>

            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 pt-2">
              &ldquo;We don&apos;t just help businesses get attention. We build the systems that turn
              attention into growth.&rdquo;
            </p>
          </div>

          {/* Right: Interactive Intersection Schematic (Growth × Systems × Technology) */}
          <div className="lg:col-span-6">
            <RadialOrbitalTimeline
              timelineData={ARCHITECTURE_TIMELINE_DATA}
              radius={145}
              className="h-[410px] sm:h-[480px] lg:h-[500px] bg-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
