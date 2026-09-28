"use client"

import React, { useState } from "react"
import {
  Globe,
  Layout,
  UserCheck,
  Database,
  Workflow,
  BarChart3,
  ArrowRight,
  Code2,
  CheckCircle2,
  Layers,
  Sparkles,
  ArrowUpRight,
  Cpu,
} from "lucide-react"

interface CustomWebSectionProps {
  onOpenConversation?: () => void
}

export function CustomWebSection({ onOpenConversation }: CustomWebSectionProps) {
  const [activePipelineIndex, setActivePipelineIndex] = useState<number>(0)

  const scrollToContact = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      const el = document.getElementById("contact")
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }
  }

  const pipeline = [
    {
      step: "01",
      title: "Website",
      icon: Globe,
      badge: "BRAND FOUNDATION",
      headline: "High-Performance Digital Presence",
      summary:
        "Sub-second React & Next.js applications engineered with semantic architecture, instantaneous routing, and tailored brand aesthetics.",
      deliverable: "Next.js 14 App Router, Zero-Bloat SSR, 95+ Core Web Vitals standard",
    },
    {
      step: "02",
      title: "Landing Page",
      icon: Layout,
      badge: "CAMPAIGN CONTEXT",
      headline: "Context-Aware Inbound Destinations",
      summary:
        "Dedicated landing environments built specifically to match inbound traffic intent, eliminating bounce rates and clarifying value propositions.",
      deliverable: "High-intent hero framing, tailored social proof, friction-free layouts",
    },
    {
      step: "03",
      title: "Lead Capture",
      icon: UserCheck,
      badge: "CONVERSION CAPTURE",
      headline: "Progressive Qualification & Estimators",
      summary:
        "Dynamic step-based inquiry forms, interactive calculators, and qualification logic that turn passive readers into high-intent inquiries.",
      deliverable: "Multi-step discovery forms, instant valuation tools, input validation",
    },
    {
      step: "04",
      title: "CRM",
      icon: Database,
      badge: "DATA PIPELINE",
      headline: "Bi-Directional Customer Database Sync",
      summary:
        "Instant ingestion of verified prospect data directly into your sales CRM (HubSpot, Salesforce, Zoho, Notion) with enriched lead telemetry.",
      deliverable: "API payload formatting, automated lead scoring, tag segmentation",
    },
    {
      step: "05",
      title: "Automation",
      icon: Workflow,
      badge: "OPERATIONAL SPEED",
      headline: "Speed-to-Lead Workflows",
      summary:
        "Instant WhatsApp dispatch, SMS confirmations, Slack notifications, and automated calendar invitations triggered within 15 seconds.",
      deliverable: "Webhooks via n8n / Make, WhatsApp Cloud API, automated dialer routing",
    },
    {
      step: "06",
      title: "Analytics",
      icon: BarChart3,
      badge: "MEASUREMENT",
      headline: "Server-Side Closed-Loop Tracking",
      summary:
        "Meta Conversions API (CAPI) and Google Tag Manager telemetry that links downstream sales back to acquisition campaigns for continuous algorithmic learning.",
      deliverable: "Server-side event hashing, first-party cookie tracking, ROAS attribution",
    },
  ]

  const capabilities = [
    {
      title: "Custom High-Performance Websites",
      desc: "Bespoke digital platforms engineered from scratch with clean typography, responsive layouts, and zero builder bloat.",
    },
    {
      title: "React & Next.js Web Applications",
      desc: "Dynamic client portals, member spaces, real-time estimators, and interactive product configurations.",
    },
    {
      title: "High-Converting Landing Pages",
      desc: "Fast, distraction-free campaign landing pages optimized for maximum consultation and demo capture.",
    },
    {
      title: "API Plumbing & Automation Infrastructure",
      desc: "Custom webhook connectors syncing website interactions to CRMs, payment gateways, and communications tools.",
    },
  ]

  return (
    <section
      id="custom-web"
      className="relative py-24 sm:py-32 bg-[#0a0e17] border-t border-white/5 overflow-hidden"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#2563eb]/10 border border-[#2563eb]/30 text-xs font-mono text-[#38bdf8]">
            <Code2 className="w-3.5 h-3.5" />
            <span>Dedicated Engineering Capability</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
            Your Website Should Do{" "}
            <span className="text-gradient-brand">More Than Look Good.</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto text-pretty">
            We don't build isolated brochures. We engineer digital infrastructure around the business—connecting
            your front-end customer experience directly to sales pipelines, automation workflows, and measurable revenue.
          </p>
        </div>

        {/* Visual Business System Pipeline Architecture */}
        <div className="mb-16 sm:mb-20">
          <div className="text-center mb-6">
            <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
              // The Integrated Digital System Flow
            </span>
          </div>

          {/* Connected Pipeline Steps Horizontal / Responsive Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {pipeline.map((item, idx) => {
              const Icon = item.icon
              const isSelected = activePipelineIndex === idx
              return (
                <button
                  key={idx}
                  onClick={() => setActivePipelineIndex(idx)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer relative group ${
                    isSelected
                      ? "bg-[#101726] border-[#2563eb] shadow-[0_0_25px_rgba(37,99,235,0.25)]"
                      : "bg-[#0d111a] border-white/5 hover:border-white/15 hover:bg-[#101622]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-mono font-bold ${
                        isSelected ? "text-[#38bdf8]" : "text-slate-400"
                      }`}
                    >
                      {item.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 transition-transform group-hover:scale-110 ${
                        isSelected ? "text-[#38bdf8]" : "text-slate-400"
                      }`}
                    />
                  </div>
                  <div className="text-sm font-bold text-white mb-1 tracking-tight">
                    {item.title}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 truncate">
                    {item.badge}
                  </div>

                  {idx < pipeline.length - 1 && (
                    <div className="hidden lg:block absolute -right-2 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                      <span className="text-slate-400 font-mono text-xs">→</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>

          {/* Active Pipeline Stage Deep-Dive Card */}
          <div className="mt-4 p-6 sm:p-8 rounded-3xl bg-[#0d111a] border border-white/10 relative overflow-hidden">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-[#38bdf8]">
                  <span>STAGE {pipeline[activePipelineIndex].step}</span>
                  <span>•</span>
                  <span>{pipeline[activePipelineIndex].badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {pipeline[activePipelineIndex].headline}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {pipeline[activePipelineIndex].summary}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#07090e] border border-white/5 min-w-[260px] space-y-1.5">
                <div className="text-[10px] font-mono uppercase text-slate-400 tracking-wider">
                  Technical Specification
                </div>
                <div className="text-xs text-white font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8] flex-shrink-0" />
                  <span>{pipeline[activePipelineIndex].deliverable}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Architectural Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          {capabilities.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-2xl bg-[#0d111a]/80 border border-white/5 hover:border-white/15 transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 text-[#38bdf8] group-hover:scale-105 transition-transform">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Direct CTA Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#101726] via-[#0d111a] to-[#101726] border border-[#2563eb]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Ready to engineer your digital infrastructure?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Tell us what you are building. We will assess your requirements and deliver a technical roadmap.
            </p>
          </div>

          <button
            onClick={scrollToContact}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 transition-all duration-200 hover:scale-[1.02] cursor-pointer flex-shrink-0 group"
          >
            <span>Build With SWAFFY</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}
