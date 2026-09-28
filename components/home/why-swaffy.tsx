"use client"

import React from "react"
import { AlertCircle, CheckCircle2 } from "lucide-react"

export function WhySwaffy() {
  const problems = [
    {
      title: "Disconnected Marketing",
      desc: "Buying ad traffic that lands on generic pages with zero buyer context, burning acquisition budget.",
    },
    {
      title: "Weak Digital Experiences",
      desc: "Websites that look polished on the surface but fail to address prospect skepticism or build trust.",
    },
    {
      title: "Websites That Don't Support Sales",
      desc: "Treated as aesthetic brochures rather than high-performance commercial infrastructure.",
    },
    {
      title: "Poor Conversion Journeys",
      desc: "Multi-field static forms and slow follow-ups that cause high-intent prospects to go cold.",
    },
    {
      title: "Fragmented Technology",
      desc: "Separate vendors for ads, design, and code, creating fragile hand-offs and zero accountability.",
    },
    {
      title: "Lack of Measurable Feedback",
      desc: "Vanity metrics and platform reports that hide true unit economics, CAC, and downstream pipeline value.",
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-[#0a0e17] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
            <span>The Strategic Difference</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
            Most businesses don't need more noise.{" "}
            <span className="text-gradient-brand">They need a better system.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            When growth stalls, businesses often double down on ad spend or commission a superficial redesign.
            Yet without cohesive architecture, more activity simply accelerates leaks in the pipeline.
          </p>
        </div>

        {/* 6 Diagnostic Points in Clean Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {problems.map((prob, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0d111a] border border-white/5 hover:border-white/15 transition-all space-y-2.5"
            >
              <div className="flex items-center gap-2 text-rose-400 text-xs font-mono font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                <span>Problem 0{idx + 1}</span>
              </div>
              <h3 className="text-base font-bold text-white tracking-tight">
                {prob.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">
                {prob.desc}
              </p>
            </div>
          ))}
        </div>

        {/* SWAFFY Unified Solution Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#101726] via-[#0d111a] to-[#101726] border border-[#2563eb]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#38bdf8]">
              <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
              <span>How SWAFFY Unifies The System</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              One Partner. One Coordinated Architecture.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              We align positioning, paid acquisition, high-speed custom web development, and automated CRM routing
              into a single synchronized engine. Every piece reinforces the next.
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span>Strategy → Tech → Execution</span>
          </div>
        </div>
      </div>
    </section>
  )
}
