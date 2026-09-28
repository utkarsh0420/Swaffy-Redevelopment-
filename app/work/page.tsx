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
    <main className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-[#2563eb] selection:text-white">
      <Header onOpenConversation={() => setConversationModalOpen(true)} />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-20 bg-[#07090e] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Case Studies</span>
            </div>

            {/* Exact Headline Requirement */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Work Built Around <br />
              <span className="text-gradient-brand">Real Business Problems.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              We evaluate our work solely on commercial momentum. Every project is approached as an integrated
              challenge requiring strategic clarity, precision technology, and relentless execution.
            </p>
          </div>
        </div>
      </section>

      {/* Projects List (The Challenge, The Approach, The Outcome) */}
      <section className="py-24 sm:py-32 bg-[#07090e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-12 rounded-3xl bg-[#0d111a] border border-white/10 relative overflow-hidden shadow-2xl space-y-8"
            >
              {/* Project Meta Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/5 gap-3">
                <div>
                  <div className="flex items-center gap-2.5 text-xs font-mono">
                    <span className="text-[#38bdf8] font-bold">{proj.tag}</span>
                    <span className="text-slate-500">•</span>
                    <span className="text-slate-400">{proj.category}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
                    {proj.client}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {proj.technologies.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3 Columns: The Challenge, The Approach, The Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* 1. The Challenge */}
                <div className="p-6 rounded-2xl bg-[#07090e] border border-white/5 space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-rose-400 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span>The Challenge</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {proj.challenge}
                  </p>
                </div>

                {/* 2. The Approach */}
                <div className="p-6 rounded-2xl bg-[#07090e] border border-white/5 space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#38bdf8] font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                    <span>The Approach</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {proj.approach}
                  </p>
                </div>

                {/* 3. The Outcome */}
                <div className="p-6 rounded-2xl bg-[#07090e] border border-[#2563eb]/30 space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>The Outcome</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal font-medium">
                    {proj.outcome}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Project Inquiries Banner */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#101726] via-[#0d111a] to-[#101726] border border-[#2563eb]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Facing a similar growth or technology challenge?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Let's discuss how SWAFFY can design and build a tailored solution for your business.
              </p>
            </div>

            <button
              onClick={() => setConversationModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 transition-all cursor-pointer flex-shrink-0 group"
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
