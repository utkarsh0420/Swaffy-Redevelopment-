"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ConversationModal } from "@/components/conversation-modal"
import { Sparkles, ArrowRight, CheckCircle2, FolderGit2, ArrowUpRight } from "lucide-react"

export default function WorkPage() {
  const [conversationModalOpen, setConversationModalOpen] = useState(false)

  const projects = [
    {
      client: "Guess My College (GMC)",
      tag: "EDUCATION TECHNOLOGY",
      category: "Admissions Discovery Platform",
      challenge:
        "Prospective students faced confusing, fragmented college program catalogs with high bounce rates. Inquiries were left waiting in spreadsheets for hours, causing high-intent candidates to lose momentum and look elsewhere.",
      approach:
        "SWAFFY restructured the digital acquisition funnel from the ground up: developing a custom, sub-second Next.js recommendation platform with interactive discovery filters, step-based student qualification forms, and instant webhook dispatch to admissions counselors.",
      outcome:
        "Created a clearer, frictionless student decision journey, expanded qualified organic and paid search reach, and reduced counselor contact time to under two minutes.",
      technologies: ["Next.js 14", "Tailwind CSS", "Webhook Pipelines", "Admissions CRM Sync"],
    },
    {
      client: "E-Commerce Plus",
      tag: "DTC ACQUISITION",
      category: "Direct-to-Consumer Retail",
      challenge:
        "Rising ad costs on Meta and Google networks coupled with inconsistent browser-side pixel tracking were eroding commercial margins. Inbound visitors were dropping off at complex multi-step checkout pages.",
      approach:
        "We re-engineered paid ad campaigns from generic traffic bursts into high-intent creative matrices directing prospects to dedicated, distraction-free landing page variants, backed by server-side Meta Conversions API (CAPI) telemetry.",
      outcome:
        "Restored profitable unit economics, lowered customer acquisition costs, and built a faster, more flexible digital checkout experience that scales sustainably.",
      technologies: ["Custom Landing Pages", "Meta Conversions API (CAPI)", "Frictionless Checkout", "Conversion Testing"],
    },
    {
      client: "Executive Advisory Platform",
      tag: "ENTERPRISE BRAND",
      category: "Advisory & Venture Studio",
      challenge:
        "An established institutional advisory firm lacked a digital home that reflected the caliber of their work, creating unnecessary friction when prospective corporate partners and founders conducted initial due diligence.",
      approach:
        "Designed an editorial, high-authority web platform showcasing deep domain knowledge, case artifacts, and frictionless executive consultation booking directly integrated with leadership calendars.",
      outcome:
        "Established immediate institutional trust, captured top organic search placement for primary advisory terms, and streamlined partner consultations without gatekeepers.",
      technologies: ["Editorial Next.js Architecture", "Executive Cal.com Booking", "Search Engine Optimization", "Edge CDN"],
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
              <span>SELECTED CASE STUDIES</span>
            </div>

            {/* Exact Headline Requirement */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0a0f1d] tracking-[-0.03em] leading-[1.12]">
              Work Built Around <br />
              <span className="text-[#1d6cfb]">Real Business Problems.</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-500 font-normal leading-relaxed">
              We evaluate our work solely on commercial momentum. Every project is approached as an integrated
              challenge requiring strategic clarity, precision technology, and relentless execution.
            </p>
          </div>
        </div>
      </section>

      {/* Projects List (The Challenge, The Approach, The Outcome) */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-12 rounded-3xl bg-white border border-gray-200 relative overflow-hidden shadow-xl space-y-8"
            >
              {/* Project Meta Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-3">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-mono">
                    <span className="text-blue-600 font-bold">{proj.tag}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{proj.category}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mt-1">
                    {proj.client}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {proj.technologies.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-gray-50 border border-gray-200 text-[11px] font-mono text-gray-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3 Columns: The Challenge, The Approach, The Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 1. The Challenge */}
                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-red-500 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    {proj.challenge}
                  </p>
                </div>

                {/* 2. The Approach */}
                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-blue-600 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <span>The Approach</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    {proj.approach}
                  </p>
                </div>

                {/* 3. The Outcome */}
                <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                    <span>The Outcome</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-normal font-medium">
                    {proj.outcome}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Project Inquiries Banner */}
          <div className="p-8 sm:p-10 rounded-3xl bg-blue-50 border border-blue-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                Facing a similar growth or technology challenge?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Let's discuss how SWAFFY can design and build a tailored solution for your business.
              </p>
            </div>

            <button
              onClick={() => setConversationModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1d6cfb] hover:bg-[#1557d0] text-white font-medium text-xs sm:text-sm tracking-normal shadow-lg shadow-blue-500/25 transition-all duration-200 hover:scale-[1.02] cursor-pointer flex-shrink-0 group"
            >
              <span>Start a Conversation</span>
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
