"use client"

import React, { useState, useEffect } from "react"
import { TrendingUp, Users, Target, ArrowUpRight, CheckCircle2, Activity, Sparkles, Calendar, Layers } from "lucide-react"

export function GrowthDashboard() {
  const [activeMetricTab, setActiveMetricTab] = useState<"leads" | "roas" | "conversion">("leads")
  const [leadCounter, setLeadCounter] = useState(14250)
  const [activeStoryIndex, setActiveStoryIndex] = useState(0)

  // Verified real client achievements cycling smoothly
  const clientBreakthroughs = [
    { client: "Guess My College (GMC)", outcome: "+300% Organic Traffic & +250% Leads in 60 Days", tag: "SEO & FUNNELS" },
    { client: "E-Commerce Plus", outcome: "4.8x Blended ROAS Achieved with Lower Acquisition Cost", tag: "PAID MEDIA" },
    { client: "Portfolio Website", outcome: "Top Google Rankings Secured for High-Intent Commercial Terms", tag: "SEARCH DOMINANCE" },
  ]

  useEffect(() => {
    // Subtle realistic counter micro-increment to demonstrate live data flow
    const counterInterval = setInterval(() => {
      setLeadCounter((prev) => (prev < 14820 ? prev + 12 : 14250))
    }, 2800)

    // Cycle client breakthroughs
    const storyInterval = setInterval(() => {
      setActiveStoryIndex((prev) => (prev + 1) % clientBreakthroughs.length)
    }, 4500)

    return () => {
      clearInterval(counterInterval)
      clearInterval(storyInterval)
    }
  }, [clientBreakthroughs.length])

  return (
    <div className="relative w-full max-w-xl mx-auto select-none">
      {/* Ambient Console Glow */}
      <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600/30 via-cyan-500/20 to-indigo-600/30 rounded-3xl blur-2xl opacity-50 pointer-events-none" />

      {/* Main Console Window Shell */}
      <div className="relative bg-[#090f24] border border-white/15 rounded-3xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden backdrop-blur-2xl">
        {/* Top Window Bar */}
        <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between bg-[#060a1a]/80">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
            </div>
            <div className="hidden sm:flex items-center gap-2 ml-2 pl-3 border-l border-white/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono text-emerald-400 font-semibold tracking-wider">
                LIVE PIPELINE ENGINE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs font-mono text-slate-300">
              <Calendar className="w-3 h-3 text-cyan-400" />
              <span>Last 30 Days</span>
            </div>
            <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-blue-600/20 text-cyan-300 text-[10px] font-mono font-bold">
              v2.4
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* Key Metrics Row */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {/* Metric 1: Inbound Leads */}
            <div
              onClick={() => setActiveMetricTab("leads")}
              className={`p-3 sm:p-3.5 rounded-2xl border transition-all cursor-pointer ${
                activeMetricTab === "leads"
                  ? "bg-blue-600/15 border-cyan-400/50 shadow-[0_0_20px_rgba(56,189,248,0.15)]"
                  : "bg-white/[0.03] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono text-slate-400 mb-1">
                <span>LEAD FLOW</span>
                <span className="text-emerald-400 font-bold flex items-center">
                  +312% <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
              <div className="text-lg sm:text-2xl font-black text-white tracking-tight">
                {leadCounter.toLocaleString()}
              </div>
              <div className="text-[10px] text-slate-400 truncate mt-0.5">High-intent inquiries</div>
            </div>

            {/* Metric 2: Average ROI */}
            <div
              onClick={() => setActiveMetricTab("roas")}
              className={`p-3 sm:p-3.5 rounded-2xl border transition-all cursor-pointer ${
                activeMetricTab === "roas"
                  ? "bg-blue-600/15 border-cyan-400/50 shadow-[0_0_20px_rgba(56,189,248,0.15)]"
                  : "bg-white/[0.03] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono text-slate-400 mb-1">
                <span>AVG ROI</span>
                <span className="text-emerald-400 font-bold flex items-center">
                  250% <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
              <div className="text-lg sm:text-2xl font-black text-cyan-300 tracking-tight">4.8x</div>
              <div className="text-[10px] text-slate-400 truncate mt-0.5">Blended return on ad spend</div>
            </div>

            {/* Metric 3: Conversion Rate */}
            <div
              onClick={() => setActiveMetricTab("conversion")}
              className={`p-3 sm:p-3.5 rounded-2xl border transition-all cursor-pointer ${
                activeMetricTab === "conversion"
                  ? "bg-blue-600/15 border-cyan-400/50 shadow-[0_0_20px_rgba(56,189,248,0.15)]"
                  : "bg-white/[0.03] border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono text-slate-400 mb-1">
                <span>CVR RATE</span>
                <span className="text-cyan-400 font-bold flex items-center">
                  +255% <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
              <div className="text-lg sm:text-2xl font-black text-white tracking-tight">6.4%</div>
              <div className="text-[10px] text-slate-400 truncate mt-0.5">Visitor to sales pipeline</div>
            </div>
          </div>

          {/* Animated Growth Graph Section */}
          <div className="relative bg-[#060a1c] border border-white/10 rounded-2xl p-4 sm:p-5 overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono font-semibold text-slate-200">
                  ACCELERATED REVENUE & PIPELINE CURVE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full border border-cyan-400/20">
                  +300% Scaling Velocity
                </span>
              </div>
            </div>

            {/* High-Resolution Animated SVG Growth Graph */}
            <div className="relative w-full h-[150px] sm:h-[180px]">
              <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                <defs>
                  {/* Glowing Gradient Under Curve */}
                  <linearGradient id="growthAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#2563eb" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#050813" stopOpacity="0" />
                  </linearGradient>

                  {/* High-Tech Spline Stroke Gradient */}
                  <linearGradient id="growthLineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="50%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#67e8f9" />
                  </linearGradient>

                  {/* Horizontal Gridlines */}
                  <pattern id="chartGrid" width="50" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 0 40 L 50 40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                    <path d="M 50 0 L 50 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                  </pattern>
                </defs>

                {/* Grid Backdrop */}
                <rect width="500" height="200" fill="url(#chartGrid)" />

                {/* Baseline Comparison Dashed Curve */}
                <path
                  d="M 10 170 Q 150 160, 260 150 T 490 140"
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.3)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                {/* Shaded Area Under Swaffy Growth Spline */}
                <path
                  d="M 10 170 C 90 160, 160 145, 230 115 C 310 80, 390 35, 490 15 L 490 200 L 10 200 Z"
                  fill="url(#growthAreaGrad)"
                />

                {/* Main Upward Growth Spline with Animated Glow */}
                <path
                  d="M 10 170 C 90 160, 160 145, 230 115 C 310 80, 390 35, 490 15"
                  fill="none"
                  stroke="url(#growthLineGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="filter drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]"
                />

                {/* Milestone 1 Node */}
                <circle cx="140" cy="150" r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />

                {/* Milestone 2 Node */}
                <circle cx="280" cy="95" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />

                {/* Milestone 3 Peak Node (Live Apex Tracer) */}
                <circle cx="490" cy="15" r="6" fill="#67e8f9" stroke="#ffffff" strokeWidth="2.5">
                  <animate attributeName="r" values="5;7.5;5" dur="2s" repeatCount="indefinite" />
                </circle>
              </svg>

              {/* Floating Milestone Pills Positioned Along the Growth Curve */}
              <div className="absolute top-2 right-2 bg-cyan-500/20 border border-cyan-400/40 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold text-cyan-300 shadow-lg flex items-center gap-1.5 animate-float">
                <Sparkles className="w-3 h-3 text-cyan-300" />
                <span>+300% Scale Apex</span>
              </div>

              <div className="absolute bottom-6 left-1/3 -translate-x-1/2 bg-blue-600/20 border border-blue-500/30 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono text-slate-300 hidden sm:flex items-center gap-1">
                <span>PPC & SEO Compounding</span>
              </div>
            </div>

            {/* X-Axis Timeline Markers */}
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 pt-2 border-t border-white/5">
              <span>Day 0: Audit & Setup</span>
              <span>Day 15: Funnel Optimization</span>
              <span>Day 30: Scale & Revenue Dominance</span>
            </div>
          </div>

          {/* Marketing Acquisition Funnel Progression */}
          <div className="bg-[#060a1c] border border-white/10 rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-3">
              <span className="flex items-center gap-1.5 text-slate-300">
                <Layers className="w-3.5 h-3.5 text-cyan-400" /> FULL-FUNNEL CONVERSION FLOW
              </span>
              <span className="text-cyan-400 font-semibold">92% Retention</span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-mono">
              <div className="p-2 rounded-xl bg-blue-600/10 border border-blue-500/20">
                <div className="text-slate-400">TRAFFIC</div>
                <div className="text-xs sm:text-sm font-bold text-white mt-0.5">128.4K</div>
                <div className="text-cyan-400 text-[9px] mt-0.5">100% Volume</div>
              </div>

              <div className="p-2 rounded-xl bg-blue-600/15 border border-blue-500/25">
                <div className="text-slate-400">ENGAGED</div>
                <div className="text-xs sm:text-sm font-bold text-white mt-0.5">42.8K</div>
                <div className="text-cyan-400 text-[9px] mt-0.5">33.3% Rate</div>
              </div>

              <div className="p-2 rounded-xl bg-cyan-600/20 border border-cyan-500/30">
                <div className="text-slate-400">QUALIFIED</div>
                <div className="text-xs sm:text-sm font-bold text-cyan-300 mt-0.5">14.8K</div>
                <div className="text-emerald-400 text-[9px] mt-0.5">11.5% CVR</div>
              </div>

              <div className="p-2 rounded-xl bg-emerald-600/20 border border-emerald-500/30">
                <div className="text-slate-400">REVENUE</div>
                <div className="text-xs sm:text-sm font-bold text-emerald-300 mt-0.5">High LTV</div>
                <div className="text-emerald-400 text-[9px] mt-0.5">Closed Deals</div>
              </div>
            </div>
          </div>

          {/* Real Client Breakthrough Live Feed Ticker */}
          <div className="px-3.5 py-2.5 rounded-xl bg-[#060a1a] border border-white/10 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse flex-shrink-0" />
              <div className="min-w-0 truncate">
                <span className="font-mono text-cyan-400 font-bold mr-1.5">
                  [{clientBreakthroughs[activeStoryIndex].tag}]
                </span>
                <span className="text-slate-300 font-medium truncate">
                  {clientBreakthroughs[activeStoryIndex].client}: {clientBreakthroughs[activeStoryIndex].outcome}
                </span>
              </div>
            </div>
            <div className="text-[10px] font-mono text-slate-500 flex-shrink-0 hidden sm:block">
              VERIFIED RESULT
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
