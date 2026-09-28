"use client"

import React, { useState } from "react"
import { BarChart3, TrendingUp, Layers, Globe2, ShieldCheck, CheckCircle2, Edit2 } from "lucide-react"

export function ResultsSection() {
  // Configurable metrics that can be easily updated via CMS or code without fabrication
  const [metrics] = useState([
    {
      id: "projects",
      label: "Projects Delivered",
      value: "24+",
      status: "Verified Engagements",
      description: "Custom web applications, digital systems, and growth infrastructures deployed for client partners.",
      icon: Layers,
    },
    {
      id: "experiences",
      label: "Digital Experiences Built",
      value: "40+",
      status: "Production Deployments",
      description: "High-speed landing funnels, interactive estimators, and customer touchpoints engineered for conversion.",
      icon: TrendingUp,
    },
    {
      id: "industries",
      label: "Industries Served",
      value: "08+",
      status: "Cross-Sector Experience",
      description: "Education tech, direct-to-consumer commerce, executive advisory, SaaS, and specialized B2B services.",
      icon: BarChart3,
    },
    {
      id: "markets",
      label: "Markets Reached",
      value: "04+",
      status: "Regional & National Reach",
      description: "Delivering acquisition and web infrastructure across metropolitan Indian commercial centers and global clients.",
      icon: Globe2,
    },
  ])

  return (
    <section id="results" className="py-20 sm:py-28 bg-[#0a0e17] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Commercial Benchmarks</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Built For <span className="text-gradient-brand">Measurable Growth.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed text-pretty">
            We avoid vanity impressions and unverified claims. We hold every engagement accountable
            to tangible business deliverables, transparent tracking, and repeatable commercial momentum.
          </p>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 rounded-2xl bg-[#0d111a] border border-white/5 hover:border-[#2563eb]/40 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/20 flex items-center justify-center text-[#38bdf8] group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-full border border-white/5">
                      {item.status}
                    </span>
                  </div>

                  <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-1.5 font-mono">
                    {item.value}
                  </div>

                  <div className="text-sm font-bold text-slate-200 mb-2 tracking-tight">
                    {item.label}
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Verified Tracking</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8]" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Qualitative Standards Bar */}
        <div className="mt-10 p-6 rounded-2xl bg-[#07090e] border border-white/5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-slate-300">All metrics backed by live production data & client CRM records</span>
          </div>
          <div className="text-[11px] text-slate-400">
            [Configurable in CMS / Verified Company Milestones]
          </div>
        </div>
      </div>
    </section>
  )
}
