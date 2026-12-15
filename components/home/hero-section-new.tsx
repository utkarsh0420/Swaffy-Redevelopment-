"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowRight, Layers, Cpu, TrendingUp, GitMerge } from "lucide-react"
import { useConversation } from "@/components/site-shell"
import { Button } from "@/components/ui/button"

const SYSTEM_NODES = [
  {
    id: "growth",
    code: "01",
    label: "Growth",
    title: "Demand & Acquisition",
    icon: TrendingUp,
    summary: "Qualified traffic, high-intent landing pages, and structured conversion paths.",
    artifacts: ["Paid Media Architecture", "Technical SEO", "Conversion Funnels"],
    handoff: "Captures qualified intent → Routes directly into lead infrastructure",
  },
  {
    id: "systems",
    code: "02",
    label: "Systems",
    title: "Operations & Automation",
    icon: Layers,
    summary: "Connected CRM pipelines, automated qualification, and real-time visibility.",
    artifacts: ["CRM & Pipeline Logic", "WhatsApp & AI Workflows", "Executive Dashboards"],
    handoff: "Structures every enquiry → Eliminates manual spreadsheets & delays",
  },
  {
    id: "technology",
    code: "03",
    label: "Technology",
    title: "Custom Software & Platforms",
    icon: Cpu,
    summary: "Bespoke web applications, internal tools, and industry platforms built in-house.",
    artifacts: ["Next.js Web Applications", "Custom Business Tools", "Swaffy Solar OS"],
    handoff: "Powers proprietary operations → Scales without off-the-shelf limits",
  },
] as const

export function HeroSection() {
  const { openConversation } = useConversation()
  const [activeIndex, setActiveIndex] = useState(0)
  const activeNode = SYSTEM_NODES[activeIndex]

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 border-b border-white/[0.08] bg-[#06080c] bg-architectural-grid overflow-hidden">
      {/* Restrained top hairline light */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/40 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[280px] rounded-full bg-[#2563eb]/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Positioning & Primary Actions */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0b0f17] border border-white/[0.1] text-xs font-mono tracking-wide text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" aria-hidden="true" />
              <span>Growth · Systems · Technology</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-[-0.03em] leading-[1.07] text-balance">
              Build the systems behind your{" "}
              <span className="text-gradient-brand">next stage of growth.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              From customer acquisition to intelligent automation and custom technology, Swaffy helps
              businesses build, operate and scale with confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <Button
                type="button"
                onClick={() =>
                  openConversation({
                    heading: "Let's build the right system.",
                    subheading:
                      "Tell us where your business is today across acquisition, operations, or custom software.",
                  })
                }
                className="group"
              >
                <span>Let&apos;s Build Something</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>

              <Button asChild variant="outline">
                <Link href="/services">
                  <span>Explore What We Do</span>
                </Link>
              </Button>
            </div>

            <p className="text-xs font-mono text-slate-400 pt-2">
              &ldquo;We don&apos;t just help businesses get attention. We build the systems that turn
              attention into growth.&rdquo;
            </p>
          </div>

          {/* Right: Interactive Intersection Schematic (Growth × Systems × Technology) */}
          <div className="lg:col-span-6">
            <div className="surface-panel relative z-10 rounded-2xl p-4 sm:p-6 space-y-5">
              {/* Schematic Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <GitMerge className="w-4 h-4 text-[#38bdf8]" />
                  <span className="text-xs font-mono tracking-wide text-slate-200">
                    Connected Growth Architecture
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Interactive Blueprint
                </span>
              </div>

              {/* 3 Interactive Layer Selectors */}
              <div className="space-y-2.5" role="tablist" aria-label="Swaffy system layers">
                {SYSTEM_NODES.map((node, idx) => {
                  const Icon = node.icon
                  const isSelected = idx === activeIndex
                  return (
                    <button
                      key={node.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#162033] border-[#38bdf8]/55"
                          : "bg-[#090d14] border-white/[0.12] hover:border-white/[0.22]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center border flex-shrink-0 ${
                              isSelected
                                ? "bg-[#2563eb]/15 border-[#2563eb]/40 text-[#38bdf8]"
                                : "bg-white/[0.03] border-white/[0.08] text-slate-400"
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-[#38bdf8]">
                                {node.code}
                              </span>
                              <span className="text-sm font-semibold text-white">
                                {node.label}
                              </span>
                              <span className="text-xs text-slate-400 hidden sm:inline">
                                — {node.title}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">
                              {node.summary}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-mono px-2 py-0.5 rounded border flex-shrink-0 ${
                            isSelected
                              ? "border-[#38bdf8]/40 text-[#38bdf8] bg-[#38bdf8]/10"
                              : "border-white/[0.08] text-slate-400"
                          }`}
                        >
                          {isSelected ? "Active" : "Inspect"}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Active Layer System Details */}
              <div className="rounded-xl bg-[#090d14] border border-white/[0.12] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400 tracking-wide">
                    Layer {activeNode.code} Deliverables
                  </span>
                  <span className="text-[#38bdf8]">{activeNode.label}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeNode.artifacts.map((artifact) => (
                    <div
                      key={artifact}
                      className="px-3 py-2 rounded-lg bg-[#101622] border border-white/[0.12] text-xs font-medium text-slate-200"
                    >
                      {artifact}
                    </div>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-white/[0.06] flex items-start sm:items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 mt-1.5 sm:mt-0" />
                  <span>{activeNode.handoff}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
