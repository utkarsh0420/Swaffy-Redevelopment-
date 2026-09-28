"use client"

import React, { useState } from "react"
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react"

export function ProblemSolution() {
  const [activeItem, setActiveItem] = useState<number>(0)

  const items = [
    {
      num: "01",
      problemTitle: "Traffic Without Conversion",
      problemDesc:
        "Ads bring people to the website, but the experience does not give them enough reason to take the next step.",
      solutionTitle: "Build the Journey",
      solutionDesc:
        "We connect acquisition, messaging, landing pages and conversion paths so every step has a clear purpose.",
      deliverable: "High-intent landing environments & clear value proposition",
    },
    {
      num: "02",
      problemTitle: "A Website That Looks Good — But Doesn't Sell",
      problemDesc:
        "A polished website can still fail if it doesn't communicate value, build trust or guide visitors toward action.",
      solutionTitle: "Build for Business",
      solutionDesc:
        "We create high-performance digital experiences around customer behaviour, business goals and conversion.",
      deliverable: "Sub-second Next.js architecture & behavioral CRO",
    },
    {
      num: "03",
      problemTitle: "Marketing, Technology & Operations Working Separately",
      problemDesc:
        "Different agencies, disconnected tools and manual handoffs create friction and lost opportunities.",
      solutionTitle: "Connect the System",
      solutionDesc:
        "We bring strategy, development, automation and measurement together into one connected digital system.",
      deliverable: "Automated speed-to-lead & bi-directional CRM integration",
    },
    {
      num: "04",
      problemTitle: "Activity Without Clarity",
      problemDesc:
        "Businesses see clicks, impressions and traffic but struggle to understand what is actually creating business value.",
      solutionTitle: "Measure What Matters",
      solutionDesc:
        "We build tracking and feedback systems that help businesses understand what is working and where to improve.",
      deliverable: "Closed-loop server-side event tracking & CAC visibility",
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
            <span>Diagnosis & Resolution</span>
          </div>

          {/* Exact Headline Requirement */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
            Where Growth Breaks Down — <br />
            <span className="text-gradient-brand">And How We Fix It.</span>
          </h2>

          {/* Exact Supporting Copy Requirement */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Growth rarely fails because one thing is completely broken. It fails when the pieces don't work together.
          </p>
        </div>

        {/* 4 Interactive Problem → Solution Modules (Making Solution the Hero) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, idx) => {
            const isSelected = activeItem === idx
            return (
              <div
                key={idx}
                onClick={() => setActiveItem(idx)}
                className={`p-7 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6 ${
                  isSelected
                    ? "bg-[#0d111a] border-[#2563eb]/50 shadow-xl shadow-[#2563eb]/10"
                    : "bg-[#0a0e17] border-white/5 hover:border-white/15"
                }`}
              >
                {/* Top: Problem (Visually Muted) */}
                <div className="space-y-2 pb-5 border-b border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-medium">
                      0{idx + 1} — The Problem
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-400 tracking-tight">
                    {item.problemTitle}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    {item.problemDesc}
                  </p>
                </div>

                {/* Bottom: SWAFFY Solution (The Hero — Brighter, Prominent, Brand Accent) */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#38bdf8] font-bold">
                      SWAFFY Solution
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-xs text-slate-400 font-mono">
                      {item.deliverable}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <span>{item.solutionTitle}</span>
                  </h3>

                  <p className="text-sm text-slate-200 leading-relaxed font-normal font-medium">
                    {item.solutionDesc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Psychological Movement Indicator: Problem → Clarity → Solution */}
        <div className="mt-12 p-6 rounded-2xl bg-[#0a0e17] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-slate-300">We don't sell disconnected tactics. We build cohesive commercial solutions.</span>
          </div>
          <div className="text-[11px] text-slate-400">
            Problem → Clarity → Solution
          </div>
        </div>
      </div>
    </section>
  )
}
