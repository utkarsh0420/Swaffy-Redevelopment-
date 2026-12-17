"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Sun } from "lucide-react"
import { SOLAR_OS_MODULES } from "@/lib/swaffy-data"
import { Reveal } from "@/components/motion-reveal"
import { Button } from "@/components/ui/button"

const STATUS_STYLE = {
  Available: "text-emerald-700 bg-emerald-500/10 border-emerald-500/30 dark:text-emerald-300 dark:border-emerald-500/25",
  "In Development": "text-sky-700 bg-sky-500/10 border-sky-500/30 dark:text-[#38bdf8] dark:bg-[#38bdf8]/10 dark:border-[#38bdf8]/25",
  Planned: "text-slate-600 bg-slate-100 border-slate-200 dark:text-slate-300 dark:bg-white/[0.05] dark:border-white/[0.12]",
} as const

export function SolarOsShowcase() {
  return (
    <section className="py-24 sm:py-28 border-b border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#090d14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Product Positioning */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-[#0b0f17] border border-slate-200 dark:border-white/[0.1] text-xs font-mono tracking-wide text-sky-600 dark:text-[#38bdf8] shadow-xs dark:shadow-none">
                <Sun className="w-3.5 h-3.5" />
                <span>Proprietary Product · Swaffy Solar OS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.12] mt-4">
                Built by us. Designed for an entire industry.
              </h2>

              <p className="text-base text-slate-700 dark:text-slate-200 font-medium leading-relaxed mt-4">
                We don&apos;t just build solutions for businesses. We build technology of our own.
              </p>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mt-3">
                Solar installation companies often run daily operations across disconnected
                spreadsheets, chat threads, documents, and separate tools. Swaffy Solar OS is being
                developed to bring those workflows together into one connected workspace—from the
                first customer enquiry to project execution.
              </p>

              <div className="pt-6 flex flex-wrap items-center gap-3">
                <Button asChild className="group">
                  <Link href="/solar-os">
                    <span>Explore Swaffy Solar OS</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right: Transparent Module Map */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="surface-panel rounded-2xl p-4 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/[0.08]">
                  <div>
                    <div className="text-xs font-mono tracking-wide text-slate-900 dark:text-white font-semibold">
                      Swaffy Solar OS — Platform Architecture
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      One connected workspace for solar businesses, with transparent rollout stages.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono flex-shrink-0">
                    <span className="px-2 py-0.5 rounded border border-emerald-500/30 dark:border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                      Available
                    </span>
                    <span className="px-2 py-0.5 rounded border border-sky-500/30 dark:border-[#38bdf8]/25 bg-sky-500/10 dark:bg-[#38bdf8]/10 text-sky-700 dark:text-[#38bdf8] whitespace-nowrap">
                      In Dev
                    </span>
                    <span className="px-2 py-0.5 rounded border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 whitespace-nowrap">
                      Planned
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SOLAR_OS_MODULES.map((mod) => (
                    <div
                      key={mod.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#090d14] border border-slate-200 dark:border-white/[0.12] flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-start gap-2">
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5 flex-shrink-0">{mod.code}</span>
                          <span className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                            {mod.name}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                          {mod.summary}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-mono px-2 py-0.5 rounded border flex-shrink-0 whitespace-nowrap ${STATUS_STYLE[mod.status]}`}
                      >
                        {mod.status === "In Development" ? "In Dev" : mod.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
