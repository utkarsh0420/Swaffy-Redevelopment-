"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Sun } from "lucide-react"
import { SOLAR_OS_MODULES } from "@/lib/swaffy-data"
import { Reveal } from "@/components/motion-reveal"

const STATUS_STYLE = {
  Available: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
  "In Development": "text-[#38bdf8] bg-[#38bdf8]/10 border-[#38bdf8]/25",
  Planned: "text-slate-300 bg-white/[0.05] border-white/[0.12]",
} as const

export function SolarOsShowcase() {
  return (
    <section className="py-24 sm:py-28 border-b border-white/[0.08] bg-[#090d14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Product Positioning */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0b0f17] border border-white/[0.1] text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
                <Sun className="w-3.5 h-3.5" />
                <span>Proprietary Product · Swaffy Solar OS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-[-0.025em] leading-[1.12] mt-4">
                Built by us. Designed for an entire industry.
              </h2>

              <p className="text-base text-slate-200 font-medium leading-relaxed mt-4">
                We don&apos;t just build solutions for businesses. We build technology of our own.
              </p>

              <p className="text-sm text-slate-400 leading-relaxed mt-3">
                Solar installation companies often run daily operations across disconnected
                spreadsheets, chat threads, documents, and separate tools. Swaffy Solar OS is being
                developed to bring those workflows together into one connected workspace—from the
                first customer enquiry to project execution.
              </p>

              <div className="pt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/solar-os"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors group"
                >
                  <span>Explore Swaffy Solar OS</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right: Transparent Module Map */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="surface-panel rounded-2xl p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
                      Swaffy Solar OS — Platform Architecture
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      One connected workspace for solar businesses, with transparent rollout stages.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                      Available
                    </span>
                    <span className="px-2 py-0.5 rounded border border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#38bdf8]">
                      In Dev
                    </span>
                    <span className="px-2 py-0.5 rounded border border-white/10 bg-white/[0.04] text-slate-400">
                      Planned
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SOLAR_OS_MODULES.map((mod) => (
                    <div
                      key={mod.id}
                      className="p-3.5 rounded-xl bg-[#06080c] border border-white/[0.07] flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-500">{mod.code}</span>
                          <span className="text-sm font-semibold text-white truncate">
                            {mod.name}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 leading-snug line-clamp-2">
                          {mod.summary}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border flex-shrink-0 ${STATUS_STYLE[mod.status]}`}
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
