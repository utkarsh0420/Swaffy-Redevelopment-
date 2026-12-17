"use client"

import React from "react"
import { Check } from "lucide-react"
import { Reveal } from "@/components/motion-reveal"

const DIFFERENTIATORS = [
  {
    title: "Strategy before execution",
    desc: "We align positioning, customer economics, and funnel architecture before launching campaigns or writing software.",
  },
  {
    title: "Technology combined with business understanding",
    desc: "Every website, CRM, and automation is built around how revenue and operations actually move in your company.",
  },
  {
    title: "Growth and operations under one roof",
    desc: "Instead of splitting ads, websites, and CRM across disconnected vendors, one team builds the entire chain.",
  },
  {
    title: "Custom-built solutions instead of one-size-fits-all packages",
    desc: "Your scope is shaped around your business model and bottlenecks—never forced into a rigid template.",
  },
  {
    title: "A focus on measurable business outcomes",
    desc: "We track lead quality, response speed, conversion rates, and operational clarity rather than surface vanity metrics.",
  },
  {
    title: "Building our own technology products",
    desc: "Developing proprietary software like Swaffy Solar OS keeps our engineering grounded in real-world product discipline.",
  },
] as const

export function WhySwaffySection() {
  return (
    <section className="py-24 sm:py-28 border-b border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-[#090d14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <Reveal>
              <div className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                Why Swaffy
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.14]">
                Built like a technology partner, not a vendor.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Businesses rarely stall from a lack of tools. They stall because acquisition,
                software, and internal execution are designed separately.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.title}
                className="surface-panel rounded-xl p-5 sm:p-6 space-y-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-md bg-blue-500/10 dark:bg-[#2563eb]/15 border border-blue-500/30 dark:border-[#2563eb]/35 flex items-center justify-center text-blue-600 dark:text-[#38bdf8] mt-0.5 flex-shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-7">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
