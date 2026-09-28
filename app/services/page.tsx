"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ConversationModal } from "@/components/conversation-modal"
import {
  Compass,
  TrendingUp,
  Cpu,
  Code2,
  Workflow,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Terminal,
  ExternalLink,
} from "lucide-react"

export default function ServicesPage() {
  const [conversationModalOpen, setConversationModalOpen] = useState(false)
  const [activeService, setActiveService] = useState<number>(0)

  const services = [
    {
      icon: Compass,
      num: "01",
      title: "Growth Strategy",
      tag: "COMMERCIAL FOUNDATION",
      headline: "Positioning, Customer Journey & Growth Planning",
      description:
        "Before deploying ad spend or building software, we evaluate your unit economics, competitive differentiation, and buyer friction to ensure every asset has a clear commercial reason to exist.",
      deliverables: [
        "Commercial Value Proposition & Messaging",
        "Full-Funnel Customer Journey Mapping",
        "Unit Economics & CAC Feasibility Modeling",
        "Competitive Landscape Gap Analysis",
      ],
    },
    {
      icon: TrendingUp,
      num: "02",
      title: "Performance Marketing",
      tag: "PAID ACQUISITION",
      headline: "Paid Acquisition, Campaign Strategy & Optimization",
      description:
        "High-yield media buying across Meta and Google networks. We craft targeted creative matrices and bidding structures focused strictly on qualified buyer demand rather than vanity traffic.",
      deliverables: [
        "Meta & Google Paid Media Management",
        "High-Intent Creative Direction & Copy",
        "Audience Segmentation & Retargeting",
        "Margin-Focused ROAS Scaling",
      ],
    },
    {
      icon: Cpu,
      num: "03",
      title: "Conversion Optimization",
      tag: "CONVERSION ARCHITECTURE",
      headline: "Landing Pages, Offers, Messaging & User Journeys",
      description:
        "Scientific friction removal across the customer buying journey. We re-engineer campaign landing pages, dynamic estimation forms, and offer positioning to systematically maximize visitor-to-opportunity rates.",
      deliverables: [
        "Step-Based Inquiry & Calculator Funnels",
        "High-Converting Landing Page Variants",
        "Behavioral Recording & Drop-Off Analysis",
        "Mobile Conversion Tuning",
      ],
    },
    {
      icon: Code2,
      num: "04",
      title: "Custom Web Development",
      tag: "DIGITAL INFRASTRUCTURE",
      headline: "High-Performance Websites, Web Applications & Infrastructure",
      description:
        "We build websites and digital experiences around the business behind them. Zero-bloat Next.js applications, tailored customer portals, and real-time calculators engineered for speed and conversion.",
      deliverables: [
        "Next.js 14 App Router Architecture",
        "Sub-Second Mobile PageSpeed Standards",
        "Interactive Calculators & Estimators",
        "Bespoke CRM & Database Integrations",
      ],
    },
    {
      icon: Workflow,
      num: "05",
      title: "Automation",
      tag: "OPERATIONAL VELOCITY",
      headline: "Connected Workflows, Integrations & Business Systems",
      description:
        "Eliminating manual friction from sales operations. We connect inquiry capture directly to your CRM, WhatsApp Business API, and sales notifications within 15 seconds of submission.",
      deliverables: [
        "15-Second Lead Speed-to-Contact Workflows",
        "Bi-Directional CRM Ingestion (HubSpot, Salesforce, Zoho)",
        "Automated WhatsApp & Email Notifications",
        "Custom Webhook Pipelines via n8n / Make",
      ],
    },
    {
      icon: BarChart3,
      num: "06",
      title: "Analytics",
      tag: "REVENUE INTELLIGENCE",
      headline: "Tracking, Measurement & Performance Visibility",
      description:
        "Server-side event attribution and first-party measurement pipelines that connect downstream revenue back to ad channels, giving leadership true clarity on unit economics.",
      deliverables: [
        "Meta Conversions API (CAPI) Server-Side Setup",
        "Google Tag Manager & GA4 Event Architecture",
        "Closed-Loop CRM Revenue Attribution",
        "Executive Growth Dashboard Reports",
      ],
    },
  ]

  const customDevExamples = [
    {
      name: "Business Websites",
      desc: "Fast, semantic Next.js web platforms engineered for authority, search visibility, and conversion.",
    },
    {
      name: "Web Applications",
      desc: "Custom React and Next.js applications featuring responsive client dashboards and interactive tools.",
    },
    {
      name: "Dashboards",
      desc: "Internal analytics, sales monitoring, and executive visibility tools built on live business databases.",
    },
    {
      name: "Customer Portals",
      desc: "Secure client portals for onboarding, project status, and document workflows.",
    },
    {
      name: "API Integrations",
      desc: "Custom webhook connectors syncing website interactions to CRMs, payment gateways, and dialers.",
    },
    {
      name: "Custom Digital Tools",
      desc: "Interactive pricing calculators, eligibility checkers, and lead valuation algorithms.",
    },
  ]

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-[#2563eb] selection:text-white">
      <Header onOpenConversation={() => setConversationModalOpen(true)} />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-20 bg-[#07090e] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Full-Stack Capabilities</span>
            </div>

            {/* Exact Headline Requirement */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Strategy, Technology & Execution — <br />
              <span className="text-gradient-brand">Under One Roof.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              We coordinate growth strategy, performance marketing, and custom engineering into a single
              synchronized discipline so you don't have to manage fragmented vendors.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Core Services Interactive Section */}
      <section className="py-24 sm:py-28 bg-[#07090e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Service Selector List */}
            <div className="lg:col-span-5 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-3">
                // Service Disciplines
              </div>

              {services.map((item, idx) => {
                const Icon = item.icon
                const isSelected = activeService === idx
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveService(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                      isSelected
                        ? "bg-[#101726] border-[#2563eb] shadow-lg shadow-[#2563eb]/20"
                        : "bg-[#0d111a] border-white/5 hover:border-white/15"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                          isSelected ? "bg-[#2563eb] text-white" : "bg-white/5 text-slate-400 group-hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white tracking-tight">
                          {item.title}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {item.tag}
                        </div>
                      </div>
                    </div>

                    <span className={`text-xs font-mono font-bold ${isSelected ? "text-[#38bdf8]" : "text-slate-500"}`}>
                      {item.num}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Right Column: Active Service Deep Dive Card */}
            {(() => {
              const current = services[activeService]
              const CurrentIcon = current.icon
              return (
                <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-[#0d111a] border border-white/10 shadow-2xl relative overflow-hidden space-y-6">
                  <div className="flex items-center justify-between pb-6 border-b border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center text-[#38bdf8]">
                        <CurrentIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-[#38bdf8] uppercase font-bold tracking-wider">
                          DISCIPLINE {current.num} • {current.tag}
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                          {current.title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-slate-100">
                      {current.headline}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {current.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 space-y-3">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Standard Deliverables
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {current.deliverables.map((deliv, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-[#07090e] border border-white/5 flex items-start gap-2 text-xs text-slate-200"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#38bdf8] flex-shrink-0 mt-0.5" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setConversationModalOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold tracking-wide shadow-md transition-all cursor-pointer"
                    >
                      <span>Inquire About {current.title}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )
            })()}
          </div>
        </div>
      </section>

      {/* Section 16: Custom Web Development Feature Section */}
      <section id="custom-web" className="py-24 sm:py-32 bg-[#0a0e17] border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
              <Code2 className="w-3.5 h-3.5" />
              <span>Specialized Engineering Focus</span>
            </div>

            {/* Exact Headline Requirement */}
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
              We Build What <br />
              <span className="text-gradient-brand">Off-the-Shelf Tools Can't.</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Standard site builders break down when you need speed, custom qualification logic, or complex
              data plumbing. We write clean, typed React and Next.js applications built around your exact commercial workflows.
            </p>
          </div>

          {/* 6 Custom Web Examples Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {customDevExamples.map((ex, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0d111a] border border-white/5 hover:border-white/15 transition-all space-y-2 group"
              >
                <div className="text-[10px] font-mono text-[#38bdf8]">
                  // 0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[#38bdf8] transition-colors">
                  {ex.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-normal leading-relaxed">
                  {ex.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner: Discuss a Project */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#101726] via-[#0d111a] to-[#101726] border border-[#2563eb]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Have a specialized web application or tool in mind?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Let's scope the technical requirements and architecture together.
              </p>
            </div>

            <button
              onClick={() => setConversationModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 transition-all cursor-pointer flex-shrink-0 group"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <Footer />

      <ConversationModal
        isOpen={conversationModalOpen}
        onClose={() => setConversationModalOpen(false)}
      />
    </main>
  )
}
