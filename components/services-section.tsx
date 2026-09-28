"use client"

import React, { useState } from "react"
import { Compass, TrendingUp, Cpu, Code2, Workflow, BarChart3, ArrowUpRight, CheckCircle2 } from "lucide-react"

export function ServicesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  const services = [
    {
      icon: Compass,
      tag: "FOUNDATION",
      title: "Growth Strategy",
      headline: "Positioning & Market Architecture",
      description:
        "Comprehensive commercial positioning, audience definition, full customer journey mapping, and acquisition strategy that aligns marketing spend with cash-flow reality.",
      deliverables: ["Commercial Value Proposition", "Customer Journey Architecture", "Unit Economics & CAC Modeling", "Competitor Gap Analysis"],
      featured: false,
    },
    {
      icon: TrendingUp,
      tag: "ACQUISITION",
      title: "Performance Marketing",
      headline: "High-Yield Paid Media Engines",
      description:
        "Algorithmic paid acquisition across Meta, Google, and search networks. We craft creative matrices and bidding structures that capture real buyer demand without budget waste.",
      deliverables: ["Meta & Google Ad Campaigns", "Conversion-Focused Creative Direction", "Audience Intent Segmentation", "Predictable ROAS Scaling"],
      featured: false,
    },
    {
      icon: Cpu,
      tag: "CONVERSION",
      title: "Conversion Optimization (CRO)",
      headline: "Turning Attention Into Action",
      description:
        "Scientific friction removal across the customer journey. We re-engineer landing pages, offers, step forms, and trust indicators to systematically raise visitor-to-opportunity rates.",
      deliverables: ["Step-Based Funnel Optimization", "Messaging & Offer Testing", "Friction Audit & User Recording Analysis", "Mobile Conversion Tuning"],
      featured: false,
    },
    {
      icon: Code2,
      tag: "INFRASTRUCTURE",
      title: "Custom Web Development",
      headline: "Digital Infrastructure Around The Business",
      description:
        "We don't just design websites. We build digital infrastructure around the business. Custom websites, high-performance web applications, React / Next.js dashboards, API plumbing, and business tools engineered for speed.",
      deliverables: [
        "Custom React & Next.js 14 Web Applications",
        "Sub-Second High-Performance Business Websites",
        "Custom Estimators, Calculators & Dashboards",
        "Bespoke CRM, Payment & Webhook Integrations",
      ],
      featured: true,
      highlightBadge: "CORE SPECIALIZATION",
    },
    {
      icon: Workflow,
      tag: "EFFICIENCY",
      title: "Automation & Systems",
      headline: "15-Second Lead Speed & Routing",
      description:
        "Eliminate manual bottlenecks. We build custom API and webhook pipelines connecting web interactions to WhatsApp Business, CRM routing, email sequences, and outbound dialers.",
      deliverables: ["Sub-15s WhatsApp Quote Dispatch", "Instant Sales Lead Routing & Alerts", "Make.com & n8n Custom Webhooks", "CRM Database Synchronization"],
      featured: false,
    },
    {
      icon: BarChart3,
      tag: "INTELLIGENCE",
      title: "Analytics & Tracking",
      headline: "Server-Side Telemetry & Attribution",
      description:
        "Total visibility into acquisition performance. We deploy server-side Meta CAPI and cloud tracking to ensure 100% data fidelity, unaffected by browser ad-blockers or iOS restrictions.",
      deliverables: ["Meta Conversions API (CAPI) Deployment", "Server-Side Event Telemetry", "Executive Revenue Dashboards", "Accurate Blended CAC & LTV Tracking"],
      featured: false,
    },
  ]

  const scrollToContact = () => {
    const el = document.getElementById("contact")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="services" className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#38bdf8] text-xs font-mono uppercase tracking-wider">
              <span>Integrated Capabilities</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Everything Your Digital <br />
              <span className="text-gradient-brand">Growth System Needs.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl font-normal leading-relaxed">
            We operate as an integrated technical partner. Rather than managing disconnected vendors for strategy,
            design, code, and ads, SWAFFY unifies the entire growth stack into one accountable engine.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon
            const isHovered = hoveredIdx === idx
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={scrollToContact}
                className={`p-7 sm:p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden group ${
                  service.featured
                    ? "bg-[#0d121f] border-[#2563eb]/50 hover:border-[#38bdf8]/70 shadow-xl"
                    : "bg-[#0d111a] border-white/5 hover:border-white/20 hover:bg-[#101522]"
                }`}
              >
                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                        service.featured
                          ? "bg-[#2563eb]/20 text-[#38bdf8] border border-[#2563eb]/40"
                          : "bg-white/5 text-slate-300 border border-white/10 group-hover:text-white group-hover:bg-[#2563eb]/10 group-hover:border-[#2563eb]/30"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div className="text-right">
                      {service.highlightBadge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#2563eb] text-white font-bold tracking-wider block mb-1">
                          {service.highlightBadge}
                        </span>
                      )}
                      <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                        {service.tag}
                      </span>
                    </div>
                  </div>

                  {/* Title & Headline */}
                  <div className="mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#38bdf8] transition-colors flex items-center justify-between">
                      <span>{service.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#38bdf8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </h3>
                    <div className="text-xs text-slate-400 font-mono mt-1">
                      {service.headline}
                    </div>
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables Checklist */}
                <div className="pt-4 border-t border-white/5 space-y-2">
                  <div className="text-[11px] font-mono uppercase text-slate-500">Key Execution</div>
                  {service.deliverables.map((deliv, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8] flex-shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
