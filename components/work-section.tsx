"use client"

import React, { useState } from "react"
import {
  ExternalLink,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  ArrowRight,
  Sparkles,
  Edit3,
} from "lucide-react"

interface WorkSectionProps {
  onOpenConversation?: () => void
}

export function WorkSection({ onOpenConversation }: WorkSectionProps) {
  const [activeProject, setActiveProject] = useState<number>(0)

  const projects = [
    {
      id: "gmc",
      client: "Guess My College (GMC)",
      category: "Higher Education Platform",
      deliverables: ["Custom Web Application", "Inbound Funnel", "Speed-to-Lead Routing"],
      challenge:
        "Student candidates faced fragmented college discovery with high bounce rates on unoptimized catalog pages. Inquiries were lost due to delayed manual follow-up.",
      strategy:
        "Architected an intent-driven college recommendation experience with progressive discovery filters, paired with automated qualification workflows for admissions counselors.",
      execution:
        "Engineered a high-speed Next.js platform featuring dynamic search parameters, step-based admissions inquiry forms, and instant webhook routing to lead managers.",
      outcome:
        "Significantly expanded verified student discovery traffic, tripled high-intent application volume, and reduced initial counselor response time to under two minutes.",
      status: "Verified Client Engagement",
      tag: "EDUCATION TECHNOLOGY",
    },
    {
      id: "ecommerce-plus",
      client: "E-Commerce Plus",
      category: "Direct-to-Consumer Growth",
      deliverables: ["Performance Marketing", "Conversion Optimization", "Server-Side CAPI"],
      challenge:
        "Rising cost-per-acquisition (CAC) and inconsistent attribution on standard ad platforms were eating away at commercial operating margins.",
      strategy:
        "Re-engineered paid acquisition campaigns from broad traffic ads into targeted creative matrices directed to fast, dedicated single-product conversion funnels.",
      execution:
        "Deployed customized conversion pages with frictionless mobile checkouts, integrated server-side Meta Conversions API (CAPI), and executed structured offer split-testing.",
      outcome:
        "Restored profitable unit economics, lowered customer acquisition costs, and unlocked scalable ad budgets without margin erosion.",
      status: "Verified Client Engagement",
      tag: "DTC ACQUISITION",
    },
    {
      id: "executive-brand",
      client: "Executive Advisory Platform",
      category: "Advisory & Venture Brand",
      deliverables: ["Bespoke Web Platform", "Search Positioning", "Calendar Integration"],
      challenge:
        "An established advisory firm lacked a digital home that matched their caliber, causing prospective institutional partners to question technological competence.",
      strategy:
        "Designed an editorial, high-authority brand platform highlighting deep domain knowledge, case artifacts, and frictionless executive consultation booking.",
      execution:
        "Crafted a minimalist Next.js web experience with precision typography, edge-cached speed, and direct integration with executive scheduling calendars.",
      outcome:
        "Elevated corporate market perception, captured top Google search placement for primary advisory terms, and streamlined partner consultations.",
      status: "Verified Client Engagement",
      tag: "ENTERPRISE BRAND",
    },
    {
      id: "cms-slot",
      client: "Enterprise Growth System",
      category: "Client Engagement [CMS Slot]",
      deliverables: ["Custom Digital Infrastructure", "Growth Engine", "Workflow Automation"],
      challenge:
        "[UPDATE IN CMS — Describe the core commercial friction, market obstacle, or technical bottleneck the client faced prior to engagement.]",
      strategy:
        "[UPDATE IN CMS — Describe the strategic framework, channel selection, or operational architecture designed to resolve the problem.]",
      execution:
        "[UPDATE IN CMS — Detail the specific technical deliverables, custom software, ad campaigns, or automation pipelines deployed.]",
      outcome:
        "[UPDATE IN CMS — Document the verified business outcomes, revenue expansion, or operational efficiency improvements achieved.]",
      status: "Editable CMS Template",
      tag: "CASE STUDY PLACEHOLDER",
      isPlaceholder: true,
    },
  ]

  const handleStartProject = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      const el = document.getElementById("contact")
      if (el) el.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="work" className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[350px] bg-[#2563eb]/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-14 border-b border-white/5">
          <div className="space-y-4 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
              <span>Selected Engagements & Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Real Businesses. <span className="text-gradient-brand">Real Systems.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              We evaluate our work solely on commercial momentum. Every project is documented through the rigorous
              lens of Challenge, Strategy, Execution, and Outcome.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400">
              Verified Case Studies ({projects.filter((p) => !p.isPlaceholder).length})
            </span>
          </div>
        </div>

        {/* Project Selector Tabs */}
        <div className="py-6 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-white/5">
          {projects.map((proj, idx) => (
            <button
              key={idx}
              onClick={() => setActiveProject(idx)}
              className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                activeProject === idx
                  ? "bg-[#2563eb] text-white shadow-md shadow-[#2563eb]/30"
                  : "bg-[#0d111a] text-slate-300 hover:text-white hover:bg-white/5 border border-white/5"
              }`}
            >
              {proj.isPlaceholder && <Edit3 className="w-3 h-3 text-[#38bdf8]" />}
              <span>{proj.client}</span>
            </button>
          ))}
        </div>

        {/* Active Project Full Editorial Presentation */}
        {(() => {
          const current = projects[activeProject]
          return (
            <div className="mt-10 rounded-3xl bg-[#0d111a] border border-white/10 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
              {/* Top Meta Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-semibold text-[#38bdf8]">
                      {current.tag}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-xs text-slate-400">{current.category}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {current.client}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {current.deliverables.map((d, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* 4-Column Editorial Matrix: Challenge -> Strategy -> Execution -> Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-b border-white/5">
                {/* 1. Challenge */}
                <div className="space-y-2.5 p-5 rounded-2xl bg-[#07090e] border border-white/5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-rose-400 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span>01 / The Challenge</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {current.challenge}
                  </p>
                </div>

                {/* 2. Strategy */}
                <div className="space-y-2.5 p-5 rounded-2xl bg-[#07090e] border border-white/5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#38bdf8] font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                    <span>02 / The Strategy</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {current.strategy}
                  </p>
                </div>

                {/* 3. Execution */}
                <div className="space-y-2.5 p-5 rounded-2xl bg-[#07090e] border border-white/5">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    <span>03 / The Execution</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {current.execution}
                  </p>
                </div>

                {/* 4. Outcome */}
                <div className="space-y-2.5 p-5 rounded-2xl bg-[#07090e] border border-[#2563eb]/30">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>04 / The Outcome</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal font-medium">
                    {current.outcome}
                  </p>
                </div>
              </div>

              {/* Bottom Verification & CTA Bar */}
              <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-[#38bdf8]" />
                  <span>{current.status}</span>
                </div>

                <button
                  onClick={handleStartProject}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#38bdf8] hover:text-white transition-colors cursor-pointer group"
                >
                  <span>Discuss a similar project for your business</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )
        })()}
      </div>
    </section>
  )
}
