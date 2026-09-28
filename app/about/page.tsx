"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ConversationModal } from "@/components/conversation-modal"
import { Sparkles, ArrowRight, Mail, Check, ShieldCheck, HeartHandshake } from "lucide-react"

export default function AboutPage() {
  const [conversationModalOpen, setConversationModalOpen] = useState(false)

  const principles = [
    {
      title: "No Artificial Silos",
      desc: "Strategy, copywriting, UI design, and backend engineering are not separate departments at SWAFFY. They are parts of the same conversation.",
    },
    {
      title: "Direct Founder Stewardship",
      desc: "We don't hand your project off to junior account managers. Every client engagement is shaped and reviewed directly with senior leadership.",
    },
    {
      title: "Relentless Focus on What Matters",
      desc: "We strip out vanity animations, bloated software plugins, and empty marketing jargon. Everything we build must justify its existence commercially.",
    },
  ]

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-[#2563eb] selection:text-white">
      <Header onOpenConversation={() => setConversationModalOpen(true)} />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-20 bg-[#07090e] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Philosophy & Founder</span>
            </div>

            {/* Exact Headline Requirement */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
              We Believe Technology Should Serve the Business — <br />
              <span className="text-gradient-brand">Not The Other Way Around.</span>
            </h1>

            <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl">
              SWAFFY was built to solve a problem we saw repeatedly: ambitious companies hiring three different
              agencies for marketing, design, and web development, only to end up with broken systems and zero accountability.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Editorial Section (Section 19: Left Portrait, Right Narrative) */}
      <section className="py-24 sm:py-32 bg-[#07090e] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left: Large Editorial Founder Photograph with Minimal Metadata */}
            <div className="lg:col-span-5 relative">
              <div className="relative max-w-md mx-auto lg:mx-0">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d111a] shadow-2xl">
                  <img
                    src="/founder-dnyaneshwar.jpg"
                    alt="Dnyaneshwar Patil — Founder & CEO, SWAFFY"
                    className="w-full object-cover object-top aspect-[4/5] filter contrast-[1.02] brightness-[0.98]"
                  />

                  {/* Clean, Subtle Metadata Label (Exact requested format) */}
                  <div className="p-4 sm:p-5 bg-[#0d111a]/95 border-t border-white/10 backdrop-blur-md">
                    <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
                      DNYANESHWAR PATIL
                    </div>
                    <div className="text-[11px] font-mono text-[#38bdf8] font-medium mt-0.5">
                      FOUNDER & CEO
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mt-1">
                      SWAFFY
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between px-2 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>Founder-Led Agency</span>
                  </div>
                  <span>Pune, India</span>
                </div>
              </div>
            </div>

            {/* Right: Founder Statement + Short Story + Philosophy */}
            <div className="lg:col-span-7 space-y-8">
              {/* Founder Statement (Exact prompt requirement) */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0d111a] border border-[#2563eb]/20 space-y-3">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#38bdf8] font-bold">
                  // Founder Statement
                </div>
                <blockquote className="text-lg sm:text-xl font-bold text-white leading-snug">
                  "Too many agencies separate strategy, creative and technology. We believe they work better when they are built together."
                </blockquote>
                <div className="text-xs font-mono text-slate-400 pt-1">
                  — Dnyaneshwar Patil, Founder & CEO
                </div>
              </div>

              {/* The Short Story */}
              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  The Story Behind SWAFFY
                </h3>
                <p>
                  Most business owners have lived through this frustration: You hire an ad agency, and they blame your website
                  for low sales. You hire a web designer, and they build a visually striking website that ignores your sales process.
                  You hire a development shop, and they write code that doesn't integrate with your marketing or CRM.
                </p>
                <p>
                  Everyone claims their piece was completed successfully, yet the actual business doesn't grow.
                </p>
                <p>
                  We founded SWAFFY to provide an antidote to that fragmentation. By uniting customer acquisition,
                  conversion strategy, and full-stack web engineering under one roof, we eliminate finger-pointing and take
                  total responsibility for the digital engine.
                </p>
              </div>

              {/* 3 Core Operating Principles */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Our Operating Standard
                </div>
                {principles.map((p, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-[#0d111a] border border-white/5 space-y-1">
                    <div className="text-sm font-bold text-white flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#38bdf8]" />
                      <span>{p.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pl-6">
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Direct Founder Contact Actions */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setConversationModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 transition-all cursor-pointer group"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <a
                  href="mailto:dnyan@swaffy.com"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs sm:text-sm transition-all"
                >
                  <Mail className="w-4 h-4 text-[#38bdf8]" />
                  <span>dnyan@swaffy.com</span>
                </a>
              </div>
            </div>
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
