"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { HOME_CAPABILITIES } from "@/lib/swaffy-data"
import { Reveal } from "@/components/motion-reveal"

const CATEGORIES = ["All", "Growth", "Systems", "Automation", "Technology"] as const

export function WhatWeBuildSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All")

  const filtered =
    selectedCategory === "All"
      ? HOME_CAPABILITIES
      : HOME_CAPABILITIES.filter((item) => item.category === selectedCategory)

  return (
    <section id="what-we-build" className="py-24 sm:py-28 border-b border-white/[0.08] bg-[#06080c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
                What We Build
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-[-0.025em] leading-[1.12]">
                Ten capabilities engineered to work together.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Every engagement combines the exact acquisition, automation, and software layers
                needed to turn attention into operational growth.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter capabilities">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-white text-[#06080c] font-semibold"
                        : "bg-[#0b0f17] text-slate-400 hover:text-white border border-white/[0.08]"
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/[0.08] rounded-2xl overflow-hidden border border-white/[0.08]">
          {filtered.map((item, idx) => (
            <Link
              key={item.name}
              href={item.href}
              className="bg-[#0b0f17] hover:bg-[#0f141f] p-6 sm:p-7 flex flex-col justify-between gap-4 transition-colors group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500">
                    {String(idx + 1).padStart(2, "0")} · {item.category.toUpperCase()}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#38bdf8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-lg font-semibold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-mono text-slate-500">
            Explore full deliverables, problem statements, and outcomes across every service line.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#38bdf8] hover:text-white transition-colors group"
          >
            <span>View Full Services Breakdown</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
