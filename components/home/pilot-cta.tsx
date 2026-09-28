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
    <section className="relative py-28 sm:py-36 bg-gray-50 border-t border-gray-100 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[380px] bg-blue-100/40 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f6ff] border border-[#bfdbfe]/80 text-xs sm:text-[13px] font-semibold tracking-wider text-[#1d6cfb] shadow-xs">
            <span className="text-[#1d6cfb] text-base leading-none">•</span>
            <span>THE SWAFFY 14-DAY PILOT</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0a0f1d] tracking-tight leading-[1.12] text-balance">
            See What Your Business Could Look Like <br />
            <span className="text-[#1d6cfb]">With the Right System Behind It.</span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-500 font-normal leading-relaxed max-w-2xl mx-auto text-pretty">
            Don't commit to a long-term engagement before you understand the impact. We'll identify the highest-impact
            opportunity, build around it and measure what happens — giving you a clear view of where SWAFFY can create
            value before discussing the next stage.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={handleStartPilot}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1d6cfb] hover:bg-[#1557d0] text-white font-medium text-sm sm:text-base tracking-normal shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
            >
              <span>Start Your 14-Day Pilot</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={handleTalkToFounder}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 hover:border-gray-300 text-gray-900 font-medium text-sm sm:text-base tracking-normal shadow-xs hover:shadow-sm transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#1d6cfb]" />
              <span>Talk to Dnyaneshwar</span>
            </button>
          </div>

          <div className="pt-10">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-gray-200 shadow-lg text-left">
              <div className="text-[11px] font-mono uppercase tracking-widest text-gray-400 mb-5 text-center">
                // The 14-Day Pilot Structure
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-2 relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-blue-600">
                        {st.num}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-gray-400">
                        Phase {st.num}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-gray-900 tracking-tight">
                      {st.title}
                    </h4>

                    <p className="text-xs text-gray-500 leading-relaxed font-normal">
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400 font-mono">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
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
