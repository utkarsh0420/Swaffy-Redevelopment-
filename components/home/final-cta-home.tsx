"use client"

import React from "react"
import { ArrowRight, Sparkles } from "lucide-react"

interface FinalCtaHomeProps {
  onOpenConversation?: () => void
}

export function FinalCtaHome({ onOpenConversation }: FinalCtaHomeProps) {
  const handleClick = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      window.location.href = "/contact"
    }
  }

  return (
    <section className="relative py-28 sm:py-36 bg-[#0a0e17] border-t border-white/5 overflow-hidden">
      {/* Subtle Central Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Initiate Next Phase</span>
          </div>

          {/* Main Headline (Exact prompt requirement) */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
            Have a business <br />
            <span className="text-gradient-brand">worth building?</span>
          </h2>

          {/* Supporting Text (Exact prompt requirement) */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto text-pretty">
            Tell us what you're working on. We'll explore where strategy, technology and execution can create the biggest opportunity.
          </p>

          {/* Clean Primary Button */}
          <div className="pt-4 flex justify-center">
            <button
              onClick={handleClick}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm sm:text-base tracking-wide shadow-xl shadow-[#2563eb]/30 transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
