"use client"

import React, { useState } from "react"
import { ArrowRight, Compass, Code2, Workflow, LineChart, Sparkles } from "lucide-react"

export function GrowthSystem() {
  const [activeStage, setActiveStage] = useState<number>(0)

  const stages = [
    {
      step: "01",
      name: "CLARIFY",
      tag: "FOUNDATION",
      icon: Compass,
      headline: "Understand the Business, Customer & Opportunity",
      description:
        "We dissect your unit economics, target audience psychology, and competitive positioning to isolate the highest-leverage growth opportunities.",
      focus: "Unit economics, audience friction, commercial angle",
    },
    {
      step: "02",
      name: "BUILD",
      tag: "ENGINEERING",
      icon: Code2,
      headline: "Create the Digital Experience & Infrastructure",
      description:
        "We design high-converting landing funnels, craft persuasive messaging, and develop custom sub-second Next.js web applications tailored to your business.",
      focus: "Custom Next.js UI, conversion pages, creative assets",
    },
    {
      step: "03",
      name: "CONNECT",
      tag: "INTEGRATION",
      icon: Workflow,
      headline: "Connect Marketing, Website, Automation & Data",
      description:
        "We connect paid acquisition directly to high-intent web pages, instant speed-to-lead webhook notifications, and automated CRM ingestion pipelines.",
      focus: "Meta CAPI, CRM routing, WhatsApp API, webhook plumbing",
    },
    {
      step: "04",
      name: "OPTIMIZE",
      tag: "MOMENTUM",
      icon: LineChart,
      headline: "Use Real Feedback to Continuously Improve",
      description:
        "We analyze closed-loop conversion data to eliminate drop-off points, test offer variations, and scale what is commercially proven.",
      focus: "Attribution audits, CRO iterations, CAC efficiency",
    },
  ]

  const componentsList = [
    "Strategy",
    "Acquisition",
    "Digital Experience",
    "Technology",
    "Automation",
    "Measurement",
  ]

  return (
    <section className="py-24 sm:py-32 bg-[#0a0e17] border-t border-white/5 relative overflow-hidden">
      {/* Subtle Central Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE SWAFFY GROWTH SYSTEM</span>
          </div>

          {/* Exact Headline Requirement */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
            We Build The System <br />
            <span className="text-gradient-brand">Around The Growth Opportunity.</span>
          </h2>

          {/* Exact Positioning Narrative */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
            Most agencies own one piece of the puzzle. We look at the entire system.
          </p>
        </div>

        {/* Unified System Visual Equation */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0d111a] border border-white/10 mb-14">
          <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-4">
            // Unified Architecture vs. Fragmented Pieces
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-white">
            {componentsList.map((comp, idx) => (
              <React.Fragment key={idx}>
                <span className="px-3.5 py-1.5 rounded-xl bg-[#07090e] border border-white/10 text-slate-200">
                  {comp}
                </span>
                {idx < componentsList.length - 1 && (
                  <span className="text-[#38bdf8] font-bold font-mono">+</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-slate-400 font-mono mx-1">→</span>
            <span className="px-4 py-1.5 rounded-xl bg-[#2563eb] text-white font-bold tracking-wide shadow-md shadow-[#2563eb]/25">
              One Connected Growth System
            </span>
          </div>
        </div>

        {/* 4 Interactive Stages: CLARIFY → BUILD → CONNECT → OPTIMIZE → GROWTH */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stages.map((stage, idx) => {
            const Icon = stage.icon
            const isSelected = activeStage === idx
            return (
              <div
                key={idx}
                onClick={() => setActiveStage(idx)}
                className={`p-6 sm:p-7 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-5 ${
                  isSelected
                    ? "bg-[#101726] border-[#2563eb] shadow-xl shadow-[#2563eb]/15"
                    : "bg-[#0d111a] border-white/5 hover:border-white/15"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono font-bold ${isSelected ? "text-[#38bdf8]" : "text-slate-400"}`}>
                      {stage.step}
                    </span>
                    <Icon className={`w-4 h-4 ${isSelected ? "text-[#38bdf8]" : "text-slate-400"}`} />
                  </div>

                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">
                    Stage {stage.step}
                  </div>

                  <h3 className="text-xl font-extrabold text-white tracking-tight mb-2">
                    {stage.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {stage.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 text-[11px] font-mono text-slate-400">
                  <span className="text-[#38bdf8]">Key:</span> {stage.focus}
                </div>
              </div>
            )
          })}
        </div>

        {/* Terminal Outcome Banner */}
        <div className="mt-8 p-4 rounded-2xl bg-[#07090e] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300">CLARIFY → BUILD → CONNECT → OPTIMIZE → COMPOUNDING BUSINESS GROWTH</span>
          </div>
          <span className="text-[#38bdf8] font-semibold">Zero Fragmented Hand-offs</span>
        </div>
      </div>
    </section>
  )
}
