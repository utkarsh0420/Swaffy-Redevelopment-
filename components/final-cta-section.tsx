"use client"

import React from "react"
import { ArrowRight, Sparkles, MessageSquare, Compass } from "lucide-react"

interface FinalCtaSectionProps {
  onOpenConversation?: () => void
}

export function FinalCtaSection({ onOpenConversation }: FinalCtaSectionProps) {
  const scrollToContact = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      const el = document.getElementById("contact")
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToServices = () => {
    const el = document.getElementById("services")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative py-28 sm:py-36 bg-[#07090e] border-t border-white/5 overflow-hidden">
      {/* Subtle Central Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Initiate Next Phase</span>
          </div>

          {/* Main Headline (Exact requested direction) */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] text-balance">
            Have a business{" "}
            <span className="text-gradient-brand">worth building?</span>
          </h2>

          {/* Supporting Copy (Exact requested direction) */}
          <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto text-pretty">
            Let's turn the next idea, challenge or growth opportunity into something tangible.
          </p>

          {/* Dual CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm sm:text-base tracking-wide shadow-xl shadow-[#2563eb]/30 transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              onClick={scrollToServices}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-sm sm:text-base transition-all cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#38bdf8]" />
              <span>Explore SWAFFY</span>
            </button>
          </div>

          {/* Credibility Notes */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs text-slate-400 font-mono">
            <span>• Direct Partner-Level Review</span>
            <span>• No Junior Pass-Offs</span>
            <span>• Structured Action Plan</span>
          </div>
        </div>
      </div>
    </section>
  )
}
