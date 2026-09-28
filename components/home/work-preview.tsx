"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react"

export function WorkPreview() {
  const projects = [
    {
      title: "Guess My College (GMC)",
      tag: "EDUCATION TECHNOLOGY",
      deliverable: "Custom Web Application & Inbound Lead Funnel",
      outcome: "Expanded student discovery reach, tripled high-intent applications, and accelerated counselor response time.",
    },
    {
      title: "E-Commerce Plus",
      tag: "DTC ACQUISITION",
      deliverable: "Conversion Landing Pages & Server-Side Telemetry",
      outcome: "Reduced customer acquisition costs, lowered checkout drop-offs, and scaled ad spend profitably.",
    },
    {
      title: "Executive Advisory Platform",
      tag: "ENTERPRISE BRAND",
      deliverable: "Bespoke Web Platform & Executive Scheduling Engine",
      outcome: "Established executive market trust, captured top organic search placement, and streamlined consultations.",
    },
  ]

  return (
    <section className="py-24 sm:py-32 bg-[#0a0e17] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="space-y-4 max-w-xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
              <span>Proven Deliverables</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
              Selected Work
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              Real projects built around real business objectives. We judge our work strictly on commercial momentum.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 hover:border-white text-xs font-semibold tracking-wide transition-all duration-300 flex-shrink-0 cursor-pointer group"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* 3 Project Cards Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-[#0d111a] border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-mono font-semibold text-[#38bdf8] uppercase tracking-wider">
                  {proj.tag}
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                  {proj.title}
                </h3>
                <div className="text-xs font-medium text-slate-300 pt-1">
                  {proj.deliverable}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2">
                <div className="text-[10px] font-mono uppercase text-slate-400">
                  Business Outcome
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  {proj.outcome}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
