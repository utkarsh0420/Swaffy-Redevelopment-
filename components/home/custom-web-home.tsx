"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Code2, CheckCircle2 } from "lucide-react"

interface CustomWebHomeProps {
  onOpenConversation?: () => void
}

export function CustomWebHome({ onOpenConversation }: CustomWebHomeProps) {
  const capabilities = [
    {
      title: "Websites",
      desc: "Sub-second Next.js digital platforms engineered for brand authority, speed, and conversion.",
    },
    {
      title: "Web Applications",
      desc: "Custom React and Next.js applications featuring interactive client interfaces and tools.",
    },
    {
      title: "Dashboards",
      desc: "Internal analytics, sales monitoring, and operational visibility systems connected to your database.",
    },
    {
      title: "Customer Portals",
      desc: "Frictionless client spaces for onboarding, document management, and status tracking.",
    },
    {
      title: "API Integrations",
      desc: "Custom webhook connectors syncing website interactions to CRMs, payment gateways, and tools.",
    },
    {
      title: "Automation",
      desc: "Automated speed-to-lead routing, WhatsApp Business API dispatches, and workflow triggers.",
    },
  ]

  const handleBuild = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      window.location.href = "/contact"
    }
  }

  return (
    <section className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
            <Code2 className="w-3.5 h-3.5" />
            <span>Custom Engineering Capability</span>
          </div>

          {/* Exact Headline Requirement */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
            When Your Business Needs <br />
            <span className="text-gradient-brand">More Than a Template.</span>
          </h2>

          {/* Exact Copy Requirement */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Sometimes the right solution isn't another plugin, theme or off-the-shelf platform. We build custom digital experiences around the way your business actually works.
          </p>
        </div>

        {/* 6 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {capabilities.map((cap, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-[#0d111a] border border-white/5 hover:border-white/15 transition-all space-y-2 group"
            >
              <div className="text-[10px] font-mono text-[#38bdf8]">
                // 0{idx + 1}
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                {cap.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA: Build With SWAFFY → */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#101726] via-[#0d111a] to-[#101726] border border-[#2563eb]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Ready for digital infrastructure built around your business?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              No generic themes. No bloated code. Just clean, high-performance technology.
            </p>
          </div>

          <button
            onClick={handleBuild}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 transition-all cursor-pointer flex-shrink-0 group"
          >
            <span>Build With SWAFFY</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}
