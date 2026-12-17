"use client"

import React from "react"
import { Reveal } from "@/components/motion-reveal"

const STEPS = [
  {
    code: "01",
    title: "Understand",
    desc: "We understand your business, challenges, customers and objectives.",
  },
  {
    code: "02",
    title: "Strategize",
    desc: "We identify opportunities and develop a practical growth strategy.",
  },
  {
    code: "03",
    title: "Build",
    desc: "We develop the campaigns, systems, software and infrastructure required.",
  },
  {
    code: "04",
    title: "Optimize",
    desc: "We monitor performance, improve processes and build for sustainable growth.",
  },
] as const

export function HowWeWorkSection() {
  return (
    <section className="py-24 sm:py-28 border-b border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#06080c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl space-y-3 mb-14">
            <div className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
              How We Work
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.12]">
              From identifying the problem to building the solution.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {STEPS.map((step) => (
              <div
                key={step.code}
                className="surface-panel rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-sky-600 dark:text-[#38bdf8]">
                    STEP {step.code}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/[0.15]" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{step.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
