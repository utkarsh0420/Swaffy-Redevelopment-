"use client"

import React from "react"
import { ArrowRight, Sparkles, CheckCircle2, MessageSquare, Calendar } from "lucide-react"

interface PilotCtaProps {
  onOpenConversation?: () => void
}

export function PilotCta({ onOpenConversation }: PilotCtaProps) {
  const steps = [
    {
      num: "01",
      title: "Diagnose",
      desc: "Understand the business, audience and current digital journey.",
    },
    {
      num: "02",
      title: "Build",
      desc: "Implement the highest-impact opportunity identified.",
    },
    {
      num: "03",
      title: "Measure",
      desc: "Review what changed and identify the next opportunity.",
    },
  ]

  const handleStartPilot = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      window.location.href = "/contact"
    }
  }

  const handleTalkToFounder = () => {
    window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")
  }

  return (
    <section className="relative py-28 sm:py-36 bg-[#0a0e17] border-t border-white/5 overflow-hidden">
      {/* Subtle Central Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[380px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Eyebrow (Exact prompt requirement) */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE SWAFFY 14-DAY PILOT</span>
          </div>

          {/* Headline (Exact prompt requirement) */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
            See What Your Business Could Look Like <br />
            <span className="text-gradient-brand">With the Right System Behind It.</span>
          </h2>

          {/* Body (Exact prompt requirement) */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto text-pretty">
            Don't commit to a long-term engagement before you understand the impact. We'll identify the highest-impact
            opportunity, build around it and measure what happens — giving you a clear view of where SWAFFY can create
            value before discussing the next stage.
          </p>

          {/* Dual CTAs (Exact prompt requirement) */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={handleStartPilot}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm sm:text-base tracking-wide shadow-xl shadow-[#2563eb]/30 transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
            >
              <span>Start Your 14-Day Pilot</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={handleTalkToFounder}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm sm:text-base transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#38bdf8]" />
              <span>Talk to Dnyaneshwar</span>
            </button>
          </div>

          {/* Small 3-Step Visual: 01 Diagnose → 02 Build → 03 Measure */}
          <div className="pt-10">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0d111a] border border-white/10 text-left">
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-5 text-center">
                // The 14-Day Pilot Structure
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#07090e] border border-white/5 space-y-2 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#38bdf8]">
                        {st.num}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-slate-500">
                        Phase {st.num}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white tracking-tight">
                      {st.title}
                    </h4>

                    <p className="text-xs text-slate-400 leading-relaxed font-normal">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Focused 14-Day Scope</span>
                </div>
                <span>Zero Long-Term Lock-In Required</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
