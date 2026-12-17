"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { HOME_CAPABILITIES } from "@/lib/swaffy-data"
import { Reveal } from "@/components/motion-reveal"
import { Button } from "@/components/ui/button"

const CATEGORIES = ["All", "Growth", "Systems", "Automation", "Technology"] as const

export function WhatWeBuildSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All")

  const filtered =
    selectedCategory === "All"
      ? HOME_CAPABILITIES
      : HOME_CAPABILITIES.filter((item) => item.category === selectedCategory)

  return (
    <section id="what-we-build" className="py-24 sm:py-28 border-b border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#090d14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                What We Build
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.12]">
                Ten capabilities engineered to work together.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Every engagement combines the exact acquisition, automation, and software layers
                needed to turn attention into operational growth.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter capabilities">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category
                return (
                  <Button
                    key={category}
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 dark:bg-white/[0.14] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/[0.14]">
          {filtered.map((item, idx) => (
            <Link
              key={item.name}
              href={item.href}
              className="bg-white hover:bg-slate-50 dark:bg-[#101622] dark:hover:bg-[#161f30] p-5 sm:p-7 flex flex-col justify-between gap-4 transition-colors group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {String(idx + 1).padStart(2, "0")} · {item.category.toUpperCase()}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 dark:text-slate-500 group-hover:text-sky-600 dark:group-hover:text-[#38bdf8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white tracking-tight group-hover:text-sky-600 dark:group-hover:text-[#38bdf8] transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Explore full deliverables, problem statements, and outcomes across every service line.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-slate-900 dark:text-[#38bdf8] dark:hover:text-white transition-colors group"
          >
            <span>View Full Services Breakdown</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
