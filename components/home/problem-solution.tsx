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
    <section className="py-24 sm:py-32 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-widest text-blue-600 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>Diagnosis & Resolution</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.12] text-balance">
            Where Growth Breaks Down — <br />
            <span className="text-blue-600">And How We Fix It.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-500 font-normal leading-relaxed">
            Growth rarely fails because one thing is completely broken. It fails when the pieces don't work together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((item, idx) => {
            const isSelected = activeItem === idx
            return (
              <div
                key={idx}
                onClick={() => setActiveItem(idx)}
                className={`p-7 sm:p-8 rounded-3xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6 ${
                  isSelected
                    ? "bg-blue-50/50 border-blue-200 shadow-xl shadow-blue-100/30"
                    : "bg-white border-gray-100 hover:border-gray-200"
                }`}
              >
                <div className="space-y-2 pb-5 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 font-medium">
                      0{idx + 1} — The Problem
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-500 tracking-tight">
                    {item.problemTitle}
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-normal">
                    {item.problemDesc}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 font-bold">
                      SWAFFY Solution
                    </span>
                    <span className="text-gray-300">•</span>
                    <span className="text-xs text-gray-400 font-mono">
                      {item.deliverable}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
                    <span>{item.solutionTitle}</span>
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {item.solutionDesc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-gray-600">We don't sell disconnected tactics. We build cohesive commercial solutions.</span>
          </div>
          <div className="text-[11px] text-gray-400">
            Problem → Clarity → Solution
          </div>
        </div>
      </div>
    </section>
  )
}
