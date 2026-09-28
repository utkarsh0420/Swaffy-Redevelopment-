"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, TrendingUp, Sparkles, CheckCircle2 } from "lucide-react"

interface HeroHomeProps {
  onOpenConversation?: () => void
}

export function HeroHome({ onOpenConversation }: HeroHomeProps) {
  const [activeStage, setActiveStage] = useState<number>(3)

  const growthStages = [
    {
      step: "01",
      label: "Traffic",
      sub: "Targeted Inbound Demand",
      indicator: "Attraction",
      metric: "Qualified Intent",
    },
    {
      step: "02",
      label: "Engagement",
      sub: "High-Resonance Positioning",
      indicator: "Experience",
      metric: "Low Bounce Rate",
    },
    {
      step: "03",
      label: "Leads",
      sub: "Frictionless Discovery Capture",
      indicator: "Conversion",
      metric: "High Intent",
    },
    {
      step: "04",
      label: "Customers",
      sub: "Speed-to-Lead Follow-Up",
      indicator: "Acquisition",
      metric: "Sales Readiness",
    },
    {
      step: "05",
      label: "Growth",
      sub: "Compounding Business Value",
      indicator: "Expansion",
      metric: "Measurable ROI",
    },
  ]

  return (
    <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-20 sm:pb-28 overflow-hidden bg-[#07090e]">
      {/* Subtle ambient lighting derived from SWAFFY brand blue */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Eyebrow (Exact prompt requirement) */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-mono tracking-wider text-[#38bdf8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
            <span>GROWTH × TECHNOLOGY × DIGITAL</span>
          </div>

          {/* Headline (Exact prompt requirement) */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
            We Build Digital Systems That{" "}
            <span className="text-gradient-brand">Move Businesses Forward.</span>
          </h1>

          {/* Supporting Copy (Exact prompt requirement) */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto text-pretty">
            SWAFFY combines strategy, technology and creative execution to help ambitious businesses
            attract attention, convert demand and build digital experiences that support real growth.
          </p>

          {/* Dual Primary Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={onOpenConversation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <Link
              href="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm transition-all"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </Link>
          </div>
        </div>

        {/* Sophisticated Business-Growth Visual Interface */}
        {/* Communicates: Attention → Experience → Conversion → Growth */}
        <div className="mt-16 sm:mt-20 max-w-5xl mx-auto">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0d111a] border border-white/10 shadow-2xl relative overflow-hidden">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/5 gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-300 font-medium">
                  The SWAFFY Growth Pipeline Architecture
                </span>
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                Attention → Experience → Conversion → Growth
              </div>
            </div>

            {/* Visual Funnel / Connected Flow Nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-6">
              {growthStages.map((stage, idx) => {
                const isSelected = activeStage === idx
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStage(idx)}
                    className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer relative group ${
                      isSelected
                        ? "bg-[#101726] border-[#2563eb] shadow-lg shadow-[#2563eb]/20"
                        : "bg-[#07090e] border-white/5 hover:border-white/15"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-mono font-bold ${isSelected ? "text-[#38bdf8]" : "text-slate-400"}`}>
                        {stage.step}
                      </span>
                      <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full ${isSelected ? "bg-[#38bdf8]/10 text-[#38bdf8]" : "bg-white/5 text-slate-400"}`}>
                        {stage.indicator}
                      </span>
                    </div>

                    <div className="text-base font-extrabold text-white tracking-tight mb-1">
                      {stage.label}
                    </div>

                    <div className="text-[11px] text-slate-300 leading-tight">
                      {stage.sub}
                    </div>

                    <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Standard</span>
                      <span className="text-[#38bdf8] font-medium">{stage.metric}</span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Bottom Growth Dynamics Display */}
            <div className="mt-6 p-4 rounded-2xl bg-[#07090e] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center text-[#38bdf8]">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-white font-medium">Unified Engine Performance</div>
                  <div className="text-slate-400 text-[11px]">Connecting paid attention directly to CRM sales workflows</div>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
                <span>Active Stage: <strong className="text-white">{growthStages[activeStage].label}</strong></span>
                <span className="hidden sm:inline">•</span>
                <span className="text-emerald-400">Zero Vanity Overhead</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
