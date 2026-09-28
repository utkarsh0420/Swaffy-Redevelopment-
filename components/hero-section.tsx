"use client"

import React, { useState } from "react"
import { ArrowRight, ArrowUpRight, TrendingUp, Users, Target, Activity, ShieldCheck } from "lucide-react"

interface HeroSectionProps {
  onOpenConversation?: () => void
}

export function HeroSection({ onOpenConversation }: HeroSectionProps) {
  const [activeStage, setActiveStage] = useState<number>(3)

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleStartConversation = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      scrollToSection("contact")
    }
  }

  const pipelineStages = [
    { label: "Traffic", detail: "Targeted Inbound Demand", value: "100%", metric: "Qualified Reach" },
    { label: "Experience", detail: "Frictionless Digital Journey", value: "48%", metric: "Engagement Rate" },
    { label: "Conversion", detail: "High-Intent Capture", value: "18.4%", metric: "Opportunity Rate" },
    { label: "Growth", detail: "Measurable Revenue Expansion", value: "Compounding", metric: "Net Customer Value" },
  ]

  return (
    <section
      id="hero"
      className="relative pt-32 sm:pt-40 lg:pt-44 pb-20 sm:pb-28 overflow-hidden bg-subtle-grid"
    >
      {/* Subtle ambient lighting derived from SWAFFY Royal Blue */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] h-[450px] bg-[#2563eb]/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-mono tracking-wider text-[#38bdf8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] pulse-beacon" />
            <span>Growth × Technology × Digital</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] text-balance">
            We Build Digital Systems That{" "}
            <span className="text-gradient-brand">Move Businesses Forward.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto text-pretty">
            SWAFFY combines growth strategy, performance marketing and technology to help ambitious businesses
            attract attention, convert demand and build digital experiences that actually move the business forward.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={handleStartConversation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 glow-brand hover:scale-[1.02] cursor-pointer group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => scrollToSection("work")}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/10 font-semibold text-sm sm:text-base tracking-wide transition-all duration-300 cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Hero Visual System: Attention → Experience → Conversion → Growth */}
        <div className="mt-16 sm:mt-20 max-w-5xl mx-auto">
          {/* Visual System Flow Ribbon */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0d111a] border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 mb-6 border-b border-white/5 gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[#38bdf8] flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5" />
                  <span>The Growth Architecture Framework</span>
                </div>
                <div className="text-lg sm:text-xl font-bold text-white mt-1">
                  Turning Digital Activity Into Compounding Business Value
                </div>
              </div>
              <div className="text-xs font-mono text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                Connected Systems v2.4
              </div>
            </div>

            {/* 4 Connected Pipeline Stages */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 relative">
              {pipelineStages.map((stage, idx) => {
                const isActive = activeStage === idx
                return (
                  <div
                    key={idx}
                    onMouseEnter={() => setActiveStage(idx)}
                    className={`p-4 sm:p-5 rounded-2xl transition-all duration-300 border cursor-pointer ${
                      isActive
                        ? "bg-[#111624] border-[#2563eb]/50 shadow-[0_0_25px_rgba(37,99,235,0.15)]"
                        : "bg-[#07090e]/60 border-white/5 hover:border-white/15"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono text-xs text-[#38bdf8] font-semibold">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">{stage.metric}</span>
                    </div>

                    <div className="text-base sm:text-lg font-bold text-white mb-1">
                      {stage.label}
                    </div>

                    <div className="text-xs text-slate-400 leading-snug mb-3">
                      {stage.detail}
                    </div>

                    <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-300 font-bold">
                        {stage.value}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? "bg-[#38bdf8] animate-pulse" : "bg-white/20"
                        }`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Subtle Animated Data Trajectory Curve */}
            <div className="mt-6 pt-5 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-3">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#38bdf8] animate-ping" />
                <span>Continuous Feedback Loop: Data streams directly back into positioning & technology</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>100% Deterministic Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
