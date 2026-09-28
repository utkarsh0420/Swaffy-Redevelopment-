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
    <main className="min-h-screen bg-white text-gray-900 selection:bg-blue-600 selection:text-white">
      <Header onOpenConversation={() => setConversationModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative pt-36 sm:pt-44 lg:pt-48 pb-20 sm:pb-24 bg-white border-b border-gray-100 overflow-hidden">
        {/* Background Soft Organic Radial Orbs and Concentric Rings */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[20%] -left-[140px] sm:-left-[80px] w-[550px] sm:w-[650px] h-[550px] sm:h-[650px]">
            <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(219,234,254,0.75)_0%,rgba(239,246,255,0.4)_45%,rgba(255,255,255,0)_72%)] blur-2xl opacity-90" />
            <div className="absolute inset-6 rounded-full border border-blue-200/35 pointer-events-none" />
            <div className="absolute inset-20 rounded-full border border-blue-100/30 pointer-events-none" />
          </div>
          <div className="absolute -top-[100px] -right-[100px] w-[600px] sm:w-[750px] h-[600px] sm:h-[750px]">
            <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(219,234,254,0.7)_0%,rgba(239,246,255,0.35)_45%,rgba(255,255,255,0)_70%)] blur-3xl opacity-85" />
            <div className="absolute inset-2 rounded-full border border-blue-200/35 pointer-events-none" />
            <div className="absolute -inset-10 rounded-full border border-blue-100/30 pointer-events-none" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f6ff] border border-[#bfdbfe]/80 text-xs sm:text-[13px] font-semibold tracking-wider text-[#1d6cfb] shadow-xs">
              <span className="text-[#1d6cfb] text-base leading-none">•</span>
              <span>FULL-STACK CAPABILITIES</span>
            </div>

            {/* Exact Headline Requirement */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0a0f1d] tracking-[-0.03em] leading-[1.12]">
              Strategy, Technology & Execution — <br />
              <span className="text-[#1d6cfb]">Under One Roof.</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-500 font-normal leading-relaxed">
              We coordinate growth strategy, performance marketing, and custom engineering into a single
              synchronized discipline so you don't have to manage fragmented vendors.
            </p>
          </div>
        </div>
      </section>

      {/* 6 Core Services Interactive Section */}
      <section className="py-24 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Service Selector List */}
            <div className="lg:col-span-5 space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-3">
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
                        ? "bg-blue-50 border-blue-200 shadow-md shadow-blue-100"
                        : "bg-white border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                          isSelected ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500 group-hover:text-gray-900"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className={`text-sm font-bold tracking-tight ${isSelected ? "text-gray-900" : "text-gray-700"}`}>
                          {item.title}
                        </div>
                        <div className="text-[10px] font-mono text-gray-500">
                          {item.tag}
                        </div>
                      </div>
                    </div>

                    <span className={`text-xs font-mono font-bold ${isSelected ? "text-blue-600" : "text-gray-400"}`}>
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
                <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 shadow-xl relative overflow-hidden space-y-6">
                  <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                        <CurrentIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-blue-600 uppercase font-bold tracking-wider">
                          DISCIPLINE {current.num} • {current.tag}
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                          {current.title}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-gray-800">
                      {current.headline}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      {current.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 space-y-3">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                      Standard Deliverables
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {current.deliverables.map((deliv, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-gray-50 border border-gray-100 flex items-start gap-2 text-xs text-gray-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setConversationModalOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold tracking-wide shadow-md transition-all cursor-pointer"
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
      <section id="custom-web" className="py-24 sm:py-32 bg-white border-t border-gray-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-xs font-mono text-blue-600">
              <Code2 className="w-3.5 h-3.5" />
              <span>Specialized Engineering Focus</span>
            </div>

            {/* Exact Headline Requirement */}
            <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-[1.12]">
              We Build What <br />
              <span className="text-blue-600">Off-the-Shelf Tools Can't.</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 font-normal leading-relaxed">
              Standard site builders break down when you need speed, custom qualification logic, or complex
              data plumbing. We write clean, typed React and Next.js applications built around your exact commercial workflows.
            </p>
          </div>

          {/* 6 Custom Web Examples Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {customDevExamples.map((ex, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all space-y-2 group"
              >
                <div className="text-[10px] font-mono text-blue-600">
                  // 0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {ex.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-normal leading-relaxed">
                  {ex.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner: Discuss a Project */}
          <div className="p-8 sm:p-10 rounded-3xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                Have a specialized web application or tool in mind?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Let's scope the technical requirements and architecture together.
              </p>
            </div>

            <button
              onClick={() => setConversationModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1d6cfb] hover:bg-[#1557d0] text-white font-medium text-xs sm:text-sm tracking-normal shadow-lg shadow-blue-500/25 transition-all duration-200 hover:scale-[1.02] cursor-pointer flex-shrink-0 group"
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
