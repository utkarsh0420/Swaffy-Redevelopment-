"use client"

import React, { useState } from "react"
import { ArrowRight, ShieldCheck, Zap, Calendar, Sparkles, CheckCircle2 } from "lucide-react"

interface ConversionCtaProps {
  onOpenDemo?: () => void
}

export function ConversionCta({ onOpenDemo }: ConversionCtaProps) {
  const handleScheduleDemo = () => {
    if (onOpenDemo) {
      onOpenDemo()
    } else {
      window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")
    }
  }

  return (
    <section className="relative py-24 sm:py-32 bg-[#0b0f17] border-t border-[#1f2937] overflow-hidden">
      {/* Intense Ambient Glow Backdrops */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-emerald-500/15 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-8 sm:p-14 lg:p-16 rounded-3xl bg-gradient-to-b from-[#111827] to-[#0c121f] border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.15)] text-center max-w-5xl mx-auto space-y-6 sm:space-y-8">
          {/* Top Pilot Guarantee Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% PERFORMANCE-BACKED PILOT GUARANTEE</span>
          </div>

          {/* High-Contrast Main Banner (Exact Required Text) */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] text-balance">
            Test the Acquisition Engine on Your Business for{" "}
            <span className="text-gradient-emerald">14 Days Risk-Free.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed">
            We will design, deploy, and connect a custom interactive estimator, 15-second webhook routing,
            and Meta CAPI telemetry for your product. If it does not generate qualified appointments, you owe us nothing.
          </p>

          {/* Direct Schedule Button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleScheduleDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-sm sm:text-base tracking-wide glow-emerald hover:glow-emerald-lg transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
            >
              <Calendar className="w-5 h-5 text-black" />
              <span>Schedule 15-Minute Live Screen-Share Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Pilot Assurance Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-gray-400 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Zero Long-Term Lock-In</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Turnkey 72-Hour Deployment</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Direct Architect Onboarding</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
