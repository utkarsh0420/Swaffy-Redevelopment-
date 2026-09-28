"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronRight, Plus } from "lucide-react"

export function WhatWeDo() {
  const [activeItem, setActiveItem] = useState<number>(0)

  const items = [
    {
      num: "01",
      title: "Strategy",
      tag: "FOUNDATION",
      headline: "Commercial Positioning & Audience Clarity",
      desc: "Before writing a line of code or deploying ad spend, we define your market differentiation, customer economics, and buyer journey so every asset has a clear commercial purpose.",
    },
    {
      num: "02",
      title: "Acquisition",
      tag: "ATTENTION",
      headline: "High-Yield Demand Capture",
      desc: "Targeted paid media campaigns and search visibility designed to capture ready-to-buy prospects rather than vanity impressions that never convert.",
    },
    {
      num: "03",
      title: "Experience",
      tag: "CONVERSION",
      headline: "Frictionless Digital Journeys",
      desc: "Clean, responsive user interfaces and clear messaging that eliminate buyer hesitation and guide prospects toward meaningful action.",
    },
    {
      num: "04",
      title: "Technology",
      tag: "INFRASTRUCTURE",
      headline: "Custom Web Applications & Automation",
      desc: "Sub-second Next.js web applications, dynamic inquiry funnels, instant webhook routing, and bi-directional CRM data sync built around the business.",
    },
    {
      num: "05",
      title: "Optimization",
      tag: "MOMENTUM",
      headline: "Continuous Data-Backed Compounding",
      desc: "Closed-loop conversion measurement, message testing, and systematic friction removal that keep customer acquisition costs efficient over time.",
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-16 border-b border-white/5">
          <div className="space-y-4 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
              <span>Core Disciplines</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Everything Working <br />
              <span className="text-gradient-brand">Toward One Outcome.</span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              We do not sell fragmented services. We coordinate five core disciplines into a single,
              interconnected growth engine built around your commercial goals.
            </p>
          </div>
        </div>

        {/* Clean Editorial List (Click / Hover Reveal) */}
        <div className="divide-y divide-white/5 pt-4">
          {items.map((item, idx) => {
            const isOpen = activeItem === idx
            return (
              <div
                key={idx}
                onClick={() => setActiveItem(idx)}
                className={`py-6 sm:py-8 transition-all duration-300 cursor-pointer group ${
                  isOpen ? "bg-[#0d111a]/40 px-4 sm:px-6 rounded-2xl border border-white/5 my-2" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 sm:gap-8">
                    <span className={`text-xs sm:text-sm font-mono font-bold ${isOpen ? "text-[#38bdf8]" : "text-slate-400 group-hover:text-white"}`}>
                      {item.num}
                    </span>
                    <h3 className={`text-xl sm:text-3xl font-extrabold tracking-tight transition-colors ${isOpen ? "text-white" : "text-slate-300 group-hover:text-white"}`}>
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-widest text-slate-400 px-2.5 py-1 rounded-full bg-white/5 border border-white/5">
                      {item.tag}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? "bg-[#2563eb] text-white rotate-90" : "bg-white/5 text-slate-400 group-hover:text-white"}`}>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Expanded Reveal Content */}
                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-white/5 pl-8 sm:pl-14 pr-4 sm:pr-8 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="text-sm font-bold text-white mb-1.5 font-sans">
                      {item.headline}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal max-w-3xl">
                      {item.desc}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Link to Full Services */}
        <div className="mt-12 pt-6 border-t border-white/5 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-400">
            Explore all capabilities in detail
          </span>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#38bdf8] hover:text-white transition-colors group"
          >
            <span>View All Services</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
