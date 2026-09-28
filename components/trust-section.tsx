"use client"

import React from "react"
import { Compass, TrendingUp, Monitor, Code2, Workflow, BarChart3, Check } from "lucide-react"

export function TrustSection() {
  const capabilities = [
    { title: "Growth Strategy", icon: Compass },
    { title: "Performance Marketing", icon: TrendingUp },
    { title: "Web Experiences", icon: Monitor },
    { title: "Custom Development", icon: Code2 },
    { title: "Automation", icon: Workflow },
    { title: "Analytics", icon: BarChart3 },
  ]

  const pillars = [
    "Strategy-led",
    "Conversion-focused",
    "Technology-enabled",
    "Built around measurable growth",
  ]

  return (
    <section className="py-14 sm:py-18 bg-[#07090e] border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Left Credibility Statement */}
          <div className="max-w-md space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] font-medium">
              // Credibility & Standard
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
              Built for businesses that want more from their digital presence.
            </h3>
          </div>

          {/* Right Capability Pills */}
          <div className="flex-1 max-w-2xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {capabilities.map((cap, idx) => {
                const Icon = cap.icon
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0d111a] border border-white/5 hover:border-white/15 transition-all text-xs text-slate-300 font-medium group"
                  >
                    <Icon className="w-4 h-4 text-[#38bdf8] group-hover:scale-110 transition-transform" />
                    <span>{cap.title}</span>
                  </div>
                )
              })}
            </div>

            {/* Neutral Qualitative Pillars */}
            <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-slate-400 font-mono">
              {pillars.map((pillar, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <Check className="w-3 h-3 text-[#38bdf8]" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
