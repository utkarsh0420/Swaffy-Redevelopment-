"use client"

import React from "react"
import { Compass, Cpu, BarChart3, Workflow, Target, CheckCircle2 } from "lucide-react"

export function WhySwaffySection() {
  const principles = [
    {
      number: "01",
      icon: Compass,
      title: "Strategy Before Execution.",
      description:
        "We do not guess. Before writing a line of code or deploying a single campaign, we dissect your unit economics, target audience friction, and competitive positioning to ensure every asset has a strategic reason to exist.",
    },
    {
      number: "02",
      icon: Cpu,
      title: "Technology With Purpose.",
      description:
        "We do not build software for vanity. Every web application, interactive calculator, and backend webhook is engineered to reduce sales friction, accelerate response time, or directly elevate conversion rates.",
    },
    {
      number: "03",
      icon: BarChart3,
      title: "Creative Backed By Data.",
      description:
        "Aesthetic elegance must serve commercial outcomes. We combine high-end international design standards with rigorous conversion rate psychology and real-time behavioral data.",
    },
    {
      number: "04",
      icon: Workflow,
      title: "Systems Instead of Disconnected Tactics.",
      description:
        "An isolated ad or static landing page is inherently fragile. We engineer resilient growth systems where acquisition, front-end experiences, CRM databases, and automation continuously reinforce each other.",
    },
    {
      number: "05",
      icon: Target,
      title: "Built Around The Actual Business.",
      description:
        "No generic retainer templates or one-size-fits-all packages. We build bespoke digital infrastructure tailored specifically to your sales cycle, customer lifetime value, and operational capacity.",
    },
  ]

  return (
    <section id="why-swaffy" className="py-24 sm:py-32 bg-[#0a0e17] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
            <span>Operational Principles</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Why SWAFFY <span className="text-gradient-brand">Operates Differently.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            The market is saturated with agencies selling isolated deliverables without accountability.
            We approach business growth as an integrated engineering discipline.
          </p>
        </div>

        {/* 5 Distinct Principles in Asymmetric Editorial Flow */}
        <div className="space-y-4">
          {principles.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-[#0d111a] border border-white/5 hover:border-white/15 transition-all duration-300 group flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              >
                <div className="flex items-start sm:items-center gap-5 max-w-xl">
                  <div className="w-12 h-12 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/20 flex items-center justify-center flex-shrink-0 text-[#38bdf8] font-mono font-bold text-sm group-hover:scale-105 transition-transform">
                    {item.number}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="md:max-w-md lg:max-w-lg">
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
