"use client"

import React from "react"
import { ArrowDownRight, Layers, Split, AlertCircle, RefreshCw } from "lucide-react"

export function ProblemSection() {
  const disconnects = [
    {
      title: "Traffic Without Conversion",
      detail: "Ad spend channels visitors to static pages that fail to address buyer intent, resulting in high bounce rates and lost acquisition budgets.",
      code: "01",
    },
    {
      title: "Websites Without Clear Positioning",
      detail: "Visually polished pages that say everything and mean nothing. Prospects cannot immediately understand the commercial advantage.",
      code: "02",
    },
    {
      title: "Leads Without Follow-Up Systems",
      detail: "Inbound inquiries sit unaddressed in inboxes or spreadsheets for hours while customer purchase intent cools and competitors respond.",
      code: "03",
    },
    {
      title: "Marketing Without Useful Data",
      detail: "Ad metrics trapped in platform dashboards without server-side verification, leaving leadership blind to true unit economics and CAC.",
      code: "04",
    },
    {
      title: "Beautiful Websites Without Business Purpose",
      detail: "Designed to win aesthetic awards rather than pipeline consultations. The user experience lacks deliberate conversion architecture.",
      code: "05",
    },
    {
      title: "Disconnected Tools and Fragmented Vendors",
      detail: "Separate agencies for design, ads, and development that never talk to each other, creating fragile processes and zero accountability.",
      code: "06",
    },
  ]

  return (
    <section id="problem" className="py-24 sm:py-32 bg-[#07090e] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-16 border-b border-white/5 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
              <span>Strategic Diagnosis</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
              Most businesses don't have a traffic problem.{" "}
              <span className="text-slate-400">They have a system problem.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              When growth stalls, the instinct is often to buy more ads or build a redesign.
              Yet without unified infrastructure, more traffic simply magnifies existing leaks in the customer journey.
            </p>
          </div>
        </div>

        {/* Editorial Diagnostic Layout: 6 System Breakdowns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-16">
          {disconnects.map((item, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-7 rounded-2xl bg-[#0d111a]/60 border border-white/5 hover:border-white/15 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs text-[#38bdf8] font-bold">
                    // DISCONNECT {item.code}
                  </span>
                  <ArrowDownRight className="w-4 h-4 text-slate-500 group-hover:text-[#38bdf8] transition-colors" />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-slate-100 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">
                  {item.detail}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Systemic Friction</span>
                <span className="text-rose-400/80">Revenue Leaked</span>
              </div>
            </div>
          ))}
        </div>

        {/* Editorial Takeaway Bar */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#0d111a] border border-[#2563eb]/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 text-[#38bdf8]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase text-[#38bdf8] tracking-wider">The SWAFFY Stance</div>
              <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                We engineer the entire acquisition chain as one coherent, accountable system.
              </div>
            </div>
          </div>
          <div className="text-xs font-mono text-slate-400 bg-white/5 px-4 py-2 rounded-full border border-white/5 whitespace-nowrap">
            Unified Growth Architecture
          </div>
        </div>
      </div>
    </section>
  )
}
