"use client"

import React, { useState } from "react"
import { Search, Compass, Palette, Code2, Rocket, LineChart, CheckCircle2 } from "lucide-react"

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<number>(0)

  const steps = [
    {
      number: "01",
      title: "Discovery",
      icon: Search,
      focus: "ECONOMIC & AUDIENCE AUDIT",
      description:
        "We dissect your existing digital presence, unit economics, conversion bottlenecks, and ideal customer profile to understand exact friction points.",
      timeframe: "Week 01",
      deliverable: "Commercial audit document, baseline benchmark report, bottleneck diagnosis.",
    },
    {
      number: "02",
      title: "Strategy",
      icon: Compass,
      focus: "GROWTH BLUEPRINT",
      description:
        "We map out the complete acquisition architecture, channel strategy, positioning angle, and technical specification required for deployment.",
      timeframe: "Week 01 - 02",
      deliverable: "Customer journey blueprint, messaging framework, technical architecture roadmap.",
    },
    {
      number: "03",
      title: "Design",
      icon: Palette,
      focus: "CONVERSION UI/UX",
      description:
        "We design high-fidelity editorial layouts, responsive web components, and interactive estimation funnels engineered around buyer psychology.",
      timeframe: "Week 02 - 03",
      deliverable: "Figma interactive prototype, brand token design system, responsive layout specifications.",
    },
    {
      number: "04",
      title: "Development",
      icon: Code2,
      focus: "FULL-STACK ENGINEERING",
      description:
        "We develop custom Next.js applications, server-side APIs, CRM pipelines, webhook routing, and analytics tracking with sub-second performance standards.",
      timeframe: "Week 03 - 05",
      deliverable: "Next.js production code, API & CRM webhooks, server-side CAPI telemetry setup.",
    },
    {
      number: "05",
      title: "Launch",
      icon: Rocket,
      focus: "GO-TO-MARKET EXECUTION",
      description:
        "We deploy the infrastructure to edge hosting, verify all webhook and tracking pipelines under simulated traffic, and synchronize paid media campaigns.",
      timeframe: "Week 05",
      deliverable: "Edge CDN launch, end-to-end load test signoff, live acquisition activation.",
    },
    {
      number: "06",
      title: "Optimization",
      icon: LineChart,
      focus: "CONTINUOUS COMPOUNDING",
      description:
        "We monitor real conversion data, run creative split-tests, remove user friction, and refine lead qualification for continuous return on investment.",
      timeframe: "Ongoing Momentum",
      deliverable: "Bi-weekly executive reporting, iterative CRO testing, attribution audits.",
    },
  ]

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
            <span>Structured Engagement Protocol</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            How Working With SWAFFY <span className="text-gradient-brand">Happens.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            From initial discovery to continuous commercial compounding, our 6-stage lifecycle
            ensures complete clarity, rapid velocity, and zero dropped balls.
          </p>
        </div>

        {/* Interactive Step Navigator */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 mb-8">
          {steps.map((s, idx) => {
            const Icon = s.icon
            const isCurrent = activeStep === idx
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                  isCurrent
                    ? "bg-[#101726] border-[#2563eb] shadow-lg shadow-[#2563eb]/20"
                    : "bg-[#0d111a] border-white/5 hover:border-white/15"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-mono font-bold ${
                      isCurrent ? "text-[#38bdf8]" : "text-slate-400"
                    }`}
                  >
                    {s.number}
                  </span>
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      isCurrent ? "text-[#38bdf8]" : "text-slate-400"
                    }`}
                  />
                </div>
                <div className="text-xs sm:text-sm font-bold text-white tracking-tight">
                  {s.title}
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Stage Detail Card */}
        {(() => {
          const current = steps[activeStep]
          const CurrentIcon = current.icon
          return (
            <div className="p-8 sm:p-12 rounded-3xl bg-[#0d111a] border border-white/10 relative overflow-hidden">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center text-[#38bdf8]">
                      <CurrentIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#38bdf8] font-bold tracking-wider">
                        STAGE {current.number} • {current.focus}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        {current.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                    {current.description}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#07090e] border border-white/5 w-full lg:w-auto lg:min-w-[320px] space-y-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                      Expected Timeline
                    </div>
                    <div className="text-sm text-white font-mono font-semibold mt-0.5">
                      {current.timeframe}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5">
                    <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider mb-1.5">
                      Key Deliverables
                    </div>
                    <div className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#38bdf8] flex-shrink-0 mt-0.5" />
                      <span>{current.deliverable}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })()}
      </div>
    </section>
  )
}
