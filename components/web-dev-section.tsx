"use client"

import React from "react"
import { Code2, Cpu, Gauge, GitBranch, Layers, ShieldCheck, Zap, ArrowUpRight, CheckCircle2 } from "lucide-react"

export function WebDevSection() {
  const capabilities = [
    {
      icon: Gauge,
      badge: "CORE WEB VITALS",
      title: "Sub-Second Next.js Performance",
      description:
        "We build zero-bloat web applications using Next.js 14 App Router, Server Components, and optimized asset pipelines that consistently score 95+ on Google Mobile PageSpeed.",
      metric: "95+ Mobile PageSpeed",
    },
    {
      icon: GitBranch,
      badge: "INTEGRATION ARCHITECTURE",
      title: "Custom API & Webhook Plumbing",
      description:
        "Bespoke backend synchronization connecting customer interactions directly to your CRM, WhatsApp Business API, PostgreSQL database, and automated dialers without drop-offs.",
      metric: "Zero Dropped Packets",
    },
    {
      icon: Cpu,
      badge: "CONVERSION PSYCHOLOGY",
      title: "High-Yield CRO Architecture",
      description:
        "Every UI decision is grounded in conversion rate optimization data: intuitive step-based estimation funnels, progressive disclosure inputs, and frictionless mobile checkouts.",
      metric: "3.8x Conversion Multiplier",
    },
    {
      icon: Layers,
      badge: "FULL-STACK ENGINEERING",
      title: "Full-Stack Custom Development",
      description:
        "Ditch brittle template page builders. We write clean, typed TypeScript and React code that scales to hundreds of thousands of concurrent users with sub-millisecond edge latency.",
      metric: "TypeScript + Edge CDN",
    },
  ]

  const stackPills = [
    "Next.js 14 (App Router)",
    "React 18 / 19",
    "TypeScript",
    "Node.js & Edge Functions",
    "Tailwind CSS",
    "Meta Conversions API (CAPI)",
    "PostgreSQL & Prisma",
    "Make.com / n8n Webhooks",
    "WhatsApp Business API",
    "Vercel Edge Infrastructure",
  ]

  return (
    <section id="web-dev" className="relative py-24 sm:py-32 bg-[#0b0f17] border-t border-[#1f2937]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5" />
            <span>Specialized Engineering Practice</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Custom Web Applications & <br />
            <span className="text-gradient-cyan">High-Performance Digital Infrastructure.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed">
            SWAFFY is not a generic marketing agency that pastes together WordPress templates. We are a specialized
            software engineering and acquisition firm providing dedicated full-stack web development, custom API/webhook
            plumbing, and scientific CRO architectures.
          </p>
        </div>

        {/* 4 Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12 sm:mb-16">
          {capabilities.map((item, idx) => {
            const Icon = item.icon
            return (
              <div
                key={idx}
                className="executive-card p-7 sm:p-8 rounded-2xl flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold tracking-wider text-cyan-400 uppercase">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6 font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1f2937] flex items-center justify-between">
                  <div className="text-xs font-mono text-cyan-400 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{item.metric}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Technical Stack Strip */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#111827] border border-[#1f2937]">
          <div className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>Core Engineering & Infrastructure Stack</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {stackPills.map((pill, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-xl bg-[#0b0f17] border border-[#1f2937] text-gray-300 text-xs font-medium hover:border-emerald-500/40 hover:text-white transition-colors"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
