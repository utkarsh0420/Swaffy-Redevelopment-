"use client"

import React, { useState } from "react"
import { Search, Compass, Code2, Rocket, LineChart, CheckCircle2, ArrowRight } from "lucide-react"

export function ApproachSection() {
  const [activeStep, setActiveStep] = useState<number>(0)

  const steps = [
    {
      number: "01",
      title: "Understand",
      tag: "DISCOVERY & ALIGNMENT",
      summary: "Understand the business, customer economics, and market landscape.",
      deliverables: [
        "In-depth unit economics & margin evaluation",
        "Target buyer psychographics & friction analysis",
        "Competitive digital footprint & positioning gaps",
      ],
      icon: Search,
    },
    {
      number: "02",
      title: "Strategize",
      tag: "SYSTEM ARCHITECTURE",
      summary: "Build the growth, channel, and digital conversion strategy.",
      deliverables: [
        "Full-funnel customer journey mapping",
        "Paid acquisition & organic compounding plan",
        "High-intent value proposition & messaging framework",
      ],
      icon: Compass,
    },
    {
      number: "03",
      title: "Build",
      tag: "ENGINEERING & CREATIVE",
      summary: "Create the experience, technology, and tracking infrastructure.",
      deliverables: [
        "Custom Next.js web application & responsive UI",
        "Interactive estimation funnels & speed-to-lead webhooks",
        "Server-side CAPI telemetry & automated CRM sync",
      ],
      icon: Code2,
    },
    {
      number: "04",
      title: "Launch",
      tag: "GO-TO-MARKET DEPLOYMENT",
      summary: "Put the system into the market with strict quality controls.",
      deliverables: [
        "Zero-downtime edge cloud deployment",
        "Tracking validation & webhook load testing",
        "Synchronized paid media campaign deployment",
      ],
      icon: Rocket,
    },
    {
      number: "05",
      title: "Optimize",
      tag: "CONTINUOUS COMPOUNDING",
      summary: "Measure, learn, and continuously engineer higher performance.",
      deliverables: [
        "Multi-touch attribution & real revenue reporting",
        "Conversion rate optimization (CRO) split tests",
        "Iterative pipeline expansion & CAC compression",
      ],
      icon: LineChart,
    },
  ]

  return (
    <section id="methodology" className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#38bdf8] text-xs font-mono uppercase tracking-wider">
            <span>The SWAFFY Methodology</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            How We Move From Diagnosis <br />
            <span className="text-gradient-brand">To Measurable Growth.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            A disciplined, five-phase engineering and strategic process that removes guesswork from digital acquisition.
          </p>
        </div>

        {/* Visual Journey: Progressive Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Step Selector List on Left */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx
              const Icon = step.icon
              return (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border flex items-center justify-between group ${
                    isActive
                      ? "bg-[#0d111a] border-[#2563eb]/60 shadow-lg"
                      : "bg-transparent border-white/5 hover:border-white/15 hover:bg-[#0d111a]/40"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg ${
                        isActive
                          ? "bg-[#2563eb] text-white"
                          : "bg-white/5 text-slate-400 group-hover:text-white"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <div
                        className={`text-base sm:text-lg font-bold transition-colors ${
                          isActive ? "text-white" : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {step.title}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 uppercase">
                        {step.tag}
                      </div>
                    </div>
                  </div>

                  <Icon
                    className={`w-5 h-5 transition-colors ${
                      isActive ? "text-[#38bdf8]" : "text-slate-600 group-hover:text-slate-400"
                    }`}
                  />
                </div>
              )
            })}
          </div>

          {/* Active Step Deep-Dive Card on Right */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0d111a] border border-white/10 shadow-2xl relative overflow-hidden transition-all duration-300">
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/5">
                <div>
                  <span className="font-mono text-xs text-[#38bdf8] uppercase tracking-wider font-semibold">
                    PHASE {steps[activeStep].number} IN DETAIL
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {steps[activeStep].title}
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center text-[#38bdf8]">
                  {React.createElement(steps[activeStep].icon, { className: "w-6 h-6" })}
                </div>
              </div>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 font-normal">
                {steps[activeStep].summary}
              </p>

              <div className="space-y-4 pt-2">
                <div className="text-xs font-mono uppercase text-slate-400 tracking-wider">
                  Core Phase Deliverables
                </div>

                <div className="space-y-3">
                  {steps[activeStep].deliverables.map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[#07090e] border border-white/5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#38bdf8] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-200 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Flow Footer */}
              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Phase {activeStep + 1} of 5</span>
                <button
                  onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                  className="inline-flex items-center gap-1.5 text-[#38bdf8] hover:text-white font-semibold transition-colors cursor-pointer"
                >
                  <span>Next Phase</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
