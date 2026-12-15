"use client"

import React from "react"
import { TrendingUp, Layers, Cpu } from "lucide-react"
import { Reveal } from "@/components/motion-reveal"

const PILLARS = [
  {
    code: "01",
    title: "Growth",
    icon: TrendingUp,
    summary:
      "Customer acquisition, paid advertising, SEO, conversion optimization and lead generation.",
    detail:
      "We structure demand generation so every rupee of ad spend and every organic search impression lands inside an intentional conversion path.",
  },
  {
    code: "02",
    title: "Systems",
    icon: Layers,
    summary:
      "CRM, sales automation, workflow automation, lead management and business dashboards.",
    detail:
      "We connect marketing to sales operations so enquiries are captured, qualified, routed, and tracked without manual spreadsheet friction.",
  },
  {
    code: "03",
    title: "Technology",
    icon: Cpu,
    summary: "Websites, custom software, AI solutions and SaaS platforms.",
    detail:
      "We engineer fast digital products, tailored customer workflows, and proprietary industry software built around real business processes.",
  },
] as const

export function PillarsSection() {
  return (
    <section className="py-24 sm:py-28 border-b border-white/[0.08] bg-[#06080c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl space-y-4 mb-14 sm:mb-16">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
              More Than Just Marketing
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-[-0.025em] leading-[1.12] text-balance">
              Growth is not just about getting more customers.{" "}
              <span className="text-slate-400">It&apos;s about building what happens next.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 lg:grid-cols-3 rounded-2xl border border-white/[0.08] bg-[#0b0f17] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] overflow-hidden">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.code} className="p-7 sm:p-9 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold text-[#38bdf8]">
                        {pillar.code} — {pillar.title.toUpperCase()}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-300">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {pillar.title}
                    </h3>

                    <p className="text-sm font-medium text-slate-200 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed pt-5 border-t border-white/[0.06]">
                    {pillar.detail}
                  </p>
                </div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
