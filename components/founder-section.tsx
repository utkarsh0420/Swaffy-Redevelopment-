"use client"

import React from "react"
import { ArrowRight, Mail, Sparkles, Check, Linkedin } from "lucide-react"

interface FounderSectionProps {
  onOpenConversation?: () => void
}

export function FounderSection({ onOpenConversation }: FounderSectionProps) {
  const handleConnect = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      const el = document.getElementById("contact")
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const philosophyPillars = [
    {
      title: "Strategy Before Execution",
      description: "Understanding unit economics, market differentiation, and customer intent before touching code or ads.",
    },
    {
      title: "Unified Growth & Engineering",
      description: "Eliminating the divide between technical development and performance marketing.",
    },
    {
      title: "Direct Founder Accountability",
      description: "Zero junior account-manager pass-offs. Every client system is personally designed with senior leadership oversight.",
    },
  ]

  return (
    <section id="founder" className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#2563eb]/5 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Open Editorial Layout (No generic card wrap) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Minimal Metadata Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Image Frame with Subtle Border (No glowing neon) */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d111a] shadow-2xl">
                <img
                  src="/founder-dnyaneshwar.jpg"
                  alt="Dnyaneshwar Patil — Founder & CEO, SWAFFY"
                  className="w-full object-cover object-top aspect-[4/5] filter contrast-[1.02] brightness-[0.98]"
                />

                {/* Minimal Metadata Label (Exact requested format) */}
                <div className="p-4 sm:p-5 bg-[#0d111a]/95 border-t border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white font-sans">
                        Dnyaneshwar Patil
                      </div>
                      <div className="text-[11px] font-mono text-[#38bdf8] font-medium mt-0.5">
                        Founder & CEO, SWAFFY
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                        Focus
                      </div>
                      <div className="text-[11px] font-mono text-slate-300 font-medium">
                        Growth × Technology
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="mt-3 flex items-center justify-between px-2 text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Founder-Led Engagements</span>
                </div>
                <span>Pune, India</span>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Narrative & Philosophy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                <span>Leadership & Philosophy</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18] text-balance">
                "Great digital work starts with{" "}
                <span className="text-gradient-brand">understanding the business behind it."</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              <p>
                Too many agencies operate in fragmented silos. A creative agency delivers an aesthetic design that ignores buyer friction.
                A marketing team spends money driving traffic to pages that cannot convert. A development team writes code without
                understanding the commercial economics of the business.
              </p>
              <p>
                At SWAFFY, we reject that separation. We believe that strategy, modern web engineering, and performance marketing
                must work as a single, synchronized discipline.
              </p>
              <p>
                When you partner with us, you are not handed off to junior coordinators. You work directly with builders
                who understand margins, technical architecture, and customer behavior.
              </p>
            </div>

            {/* 3 Core Philosophical Tenets */}
            <div className="space-y-3 pt-2">
              {philosophyPillars.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#0d111a] border border-white/5 flex items-start gap-3">
                  <div className="w-5 h-5 rounded-md bg-[#2563eb]/20 flex items-center justify-center flex-shrink-0 text-[#38bdf8] mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="text-xs sm:text-sm font-bold text-white tracking-tight mr-2">
                      {item.title}:
                    </span>
                    <span className="text-xs text-slate-400">
                      {item.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Founder Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={handleConnect}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
              >
                <span>Start a Conversation With Dnyaneshwar</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="mailto:dnyan@swaffy.com"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs sm:text-sm transition-all"
              >
                <Mail className="w-4 h-4 text-[#38bdf8]" />
                <span>dnyan@swaffy.com</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
