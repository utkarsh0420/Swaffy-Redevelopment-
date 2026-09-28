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
    <section className="py-24 sm:py-32 bg-gray-50 border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f6ff] border border-[#bfdbfe]/80 text-xs font-semibold tracking-wider text-[#1d6cfb]">
              <span className="text-[#1d6cfb] text-base leading-none">•</span>
              <span>PROVEN DELIVERABLES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.12]">
              Selected Work
            </h2>
            <p className="text-sm sm:text-base text-gray-500 font-normal leading-relaxed">
              Real projects built around real business objectives. We judge our work strictly on commercial momentum.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 hover:border-gray-300 text-gray-900 text-xs font-medium tracking-normal shadow-xs hover:shadow-sm transition-all duration-200 flex-shrink-0 cursor-pointer group"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-3.5 h-3.5 text-gray-600 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-mono font-semibold text-blue-600 uppercase tracking-wider">
                  {proj.tag}
                </span>
                <h3 className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {proj.title}
                </h3>
                <div className="text-xs font-medium text-gray-500 pt-1">
                  {proj.deliverable}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 space-y-2">
                <div className="text-[10px] font-mono uppercase text-gray-400">
                  Business Outcome
                </div>
                <p className="text-xs text-gray-500 leading-relaxed font-normal">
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
