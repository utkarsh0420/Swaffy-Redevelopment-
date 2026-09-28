"use client"

import React from "react"
import { TrendingUp, Clock, DollarSign, Users, Award, ShieldCheck } from "lucide-react"

export function ResultsStrip() {
  const stats = [
    {
      value: "3.8x",
      label: "Form Completion Multiplier",
      subtext: "vs. standard static multi-field landing page forms",
      icon: TrendingUp,
      color: "emerald",
    },
    {
      value: "< 15 Sec",
      label: "Automated Time-to-Contact",
      subtext: "Instant WhatsApp quote delivery & direct dialer ring",
      icon: Clock,
      color: "cyan",
    },
    {
      value: "₹1.8 Cr+",
      label: "Tracked Client Pipeline Revenue",
      subtext: "Generated through custom automated acquisition engines",
      icon: DollarSign,
      color: "emerald",
    },
    {
      value: "12–18",
      label: "Qualified Consultations / Mo",
      subtext: "Delivered consistently per ₹15,000 ad spend budget",
      icon: Users,
      color: "cyan",
    },
  ]

  return (
    <section id="metrics" className="relative py-20 sm:py-28 bg-[#0b0f17] border-t border-[#1f2937]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Documented Unit Economics</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Hard Engineering Data. <br />
            <span className="text-gradient-emerald">Zero Vanity Metrics.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed">
            We judge acquisition systems strictly on commercial unit economics: appointment show-up rates, CAC reduction,
            and qualified pipeline cash value.
          </p>
        </div>

        {/* 4 Large Stat Callout Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => {
            const Icon = item.icon
            const isEmerald = item.color === "emerald"
            return (
              <div
                key={idx}
                className="executive-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between hover:border-emerald-500/40 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        isEmerald
                          ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                          : "bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
                      } group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      Verified
                    </span>
                  </div>

                  <div
                    className={`text-4xl sm:text-5xl font-black tracking-tight mb-2 ${
                      isEmerald ? "text-emerald-400" : "text-cyan-400"
                    }`}
                  >
                    {item.value}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 leading-snug">
                    {item.label}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-400 font-normal leading-relaxed">
                    {item.subtext}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-[#1f2937] flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Production Telemetry Benchmark</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
