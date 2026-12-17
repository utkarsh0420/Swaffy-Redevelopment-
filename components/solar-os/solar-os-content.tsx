"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Sun,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Clock,
  Compass,
} from "lucide-react"
import { useConversation } from "@/components/site-shell"
import { SWAFFY_CONTACT } from "@/lib/swaffy-data"
import { Reveal } from "@/components/motion-reveal"
import { SolarOsOrbit } from "@/components/solar-os/solar-os-orbit"

const SOLAR_PROBLEMS = [
  {
    code: "01",
    title: "Disconnected lead records",
    detail: "Enquiries arrive from ads, referrals, and WhatsApp with no unified record or clear follow-up ownership.",
  },
  {
    code: "02",
    title: "Manual site survey processes",
    detail: "Field roof notes, shading observations, and photos stay trapped in personal phones instead of structured specs.",
  },
  {
    code: "03",
    title: "Repeated calculations",
    detail: "Engineers and sales reps recalculate system capacity, hardware counts, and pricing manually for each prospect.",
  },
  {
    code: "04",
    title: "Scattered customer information",
    detail: "Electricity bills, site documents, and conversation history are spread across chat threads and local folders.",
  },
  {
    code: "05",
    title: "Difficult quotation preparation",
    detail: "Preparing consistent proposals requires copying numbers across spreadsheets, documents, and PDF tools.",
  },
  {
    code: "06",
    title: "Disorganized product and pricing information",
    detail: "Outdated hardware specs and inconsistent pricing sheets lead to margin errors across sales quotes.",
  },
  {
    code: "07",
    title: "Lack of operational visibility",
    detail: "Leadership cannot see which enquiries are surveyed, quoted, stalled, or ready for execution in one place.",
  },
] as const

export function SolarOsContent() {
  const { openConversation } = useConversation()

  const openDemoModal = (portalName?: string) => {
    openConversation({
      service: portalName ? `Swaffy Solar OS — ${portalName}` : "Swaffy Solar OS — Demo Request",
      heading: portalName
        ? `Walkthrough: ${portalName}`
        : "Request a Swaffy Solar OS Walkthrough",
      subheading:
        "See all 7 live orbital portals in action, explore what is available today, and align on upcoming enhancements in active development.",
      subject: portalName ? `Swaffy Solar OS — ${portalName}` : "Swaffy Solar OS — Demo Request",
    })
  }

  return (
    <main id="main-content" className="bg-slate-50 dark:bg-[#06080c]">
      {/* SaaS Product Hero */}
      <section className="pt-28 sm:pt-36 pb-20 sm:pb-24 border-b border-slate-200 dark:border-white/[0.08] bg-architectural-grid relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-500/40 dark:via-[#38bdf8]/40 to-transparent"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white dark:bg-[#0b0f17] border border-slate-200 dark:border-white/[0.12] text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8] shadow-xs dark:shadow-none">
              <Sun className="w-3.5 h-3.5" />
              <span>Swaffy Solar OS · Product</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.07] text-balance">
              Swaffy Solar OS — The operating system for{" "}
              <span className="text-gradient-brand">solar businesses.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-200 font-medium leading-relaxed max-w-3xl">
              From the first lead to the final installation. Manage your solar business in one
              connected workspace.
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Developed in-house by Swaffy to replace fragmented spreadsheets, scattered customer
              notes, manual calculations, and inconsistent quotation workflows across solar
              installation companies.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => openDemoModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors cursor-pointer group"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <a
                href={SWAFFY_CONTACT.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#0b0f17] dark:hover:bg-[#111724] border border-slate-200 dark:border-white/[0.12] text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white text-sm font-medium transition-colors shadow-xs dark:shadow-none"
              >
                <Calendar className="w-4 h-4 text-sky-600 dark:text-[#38bdf8]" />
                <span>Talk to Our Team</span>
              </a>

              <a
                href={SWAFFY_CONTACT.whatsappSolarHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#0b0f17] dark:hover:bg-[#111724] border border-slate-200 dark:border-white/[0.12] text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white text-sm font-medium transition-colors shadow-xs dark:shadow-none"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Honest Development Status Banner */}
            <div className="pt-4">
              <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0b0f17] border border-slate-200 dark:border-white/[0.08] text-xs text-slate-600 dark:text-slate-300 shadow-xs dark:shadow-none">
                <span className="inline-flex items-center gap-1.5 font-mono text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                  Core modules available today
                </span>
                <span className="text-slate-400 dark:text-slate-600 hidden sm:inline">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-sky-600 dark:text-[#38bdf8]">
                  <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                  Workflow &amp; quotation layers in active development
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 7-Portal Constellation Orbit */}
      <SolarOsOrbit onRequestDemo={(portalName) => openDemoModal(portalName)} />

      {/* The Operational Problems Solar Companies Face */}
      <section className="py-20 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-3 mb-12">
              <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                Why We Are Building Solar OS
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em]">
                Solar operations break down between disconnected tools.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Most solar businesses do not struggle from lack of demand—they lose speed and
                accuracy when every stage lives in a different spreadsheet, chat thread, or file.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLAR_PROBLEMS.map((problem) => (
              <div key={problem.code} className="surface-panel rounded-xl p-5 space-y-2.5">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">FRICTION {problem.code}</div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{problem.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
                  {problem.detail}
                </p>
              </div>
            ))}
            <div className="surface-panel rounded-xl p-5 flex flex-col justify-between bg-blue-50/70 dark:bg-[#131c2e] border-sky-500/35 dark:border-[#38bdf8]/35">
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-sky-600 dark:text-[#38bdf8]">THE SOLAR OS APPROACH</div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  One structured data model from enquiry to execution.
                </h3>
              </div>
              <button
                type="button"
                onClick={() => openDemoModal()}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-slate-900 dark:text-[#38bdf8] dark:hover:text-white transition-colors cursor-pointer"
              >
                <span>Request Early Walkthrough</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Rollout Status: Available Today vs In Development vs Planned */}
      <section className="py-20 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-3 mb-12">
              <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                Product Transparency
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em]">
                Clear separation between what is built today and what is in development.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Swaffy Solar OS is under active engineering. When you request a walkthrough, we
                show the live foundation honestly and align on upcoming workflow releases.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/[0.08]">
                <span className="text-sm font-bold text-slate-900 dark:text-white">Available Today</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/30 dark:border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 flex-shrink-0 whitespace-nowrap">
                  Core Foundation
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Lead Management &amp; enquiry intake tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Customer Management &amp; site profiles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Solar Calculator &amp; capacity sizing logic</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Product Catalogue &amp; Pricing Management</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Team &amp; Role Management controls</span>
                </li>
              </ul>
            </div>

            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/[0.08]">
                <span className="text-sm font-bold text-slate-900 dark:text-white">In Active Development</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-sky-500/30 dark:border-[#38bdf8]/25 bg-sky-500/10 dark:bg-[#38bdf8]/10 text-sky-700 dark:text-[#38bdf8] flex-shrink-0 whitespace-nowrap">
                  Current Sprint
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] mt-0.5 flex-shrink-0" />
                  <span>Structured Site Survey mobile &amp; field capture</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] mt-0.5 flex-shrink-0" />
                  <span>Automated Proposals &amp; Quotation generation</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] mt-0.5 flex-shrink-0" />
                  <span>Connected Sales Operations &amp; Business Workspace views</span>
                </li>
              </ul>
            </div>

            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-white/[0.08]">
                <span className="text-sm font-bold text-slate-900 dark:text-white">Planned Roadmap</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 flex-shrink-0 whitespace-nowrap">
                  Upcoming
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-slate-500 dark:text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>End-to-end Project Operations &amp; installation tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-slate-500 dark:text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>Automated Business Workflows &amp; approval triggers</span>
                </li>
                <li className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-slate-500 dark:text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>WhatsApp &amp; AI lead qualification integrations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product CTA */}
      <section className="py-20 sm:py-24 bg-slate-50 dark:bg-[#06080c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="surface-panel rounded-2xl p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                Swaffy Solar OS
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                Run a cleaner solar operation from enquiry to installation.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Request a live walkthrough with our product team or discuss deploying Solar OS for
                your solar business.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => openDemoModal()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/contact?service=Swaffy+Solar+OS+%E2%80%94+Demo+Request"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#06080c] dark:hover:bg-[#111724] border border-slate-200 dark:border-white/[0.12] text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors"
              >
                <span>Talk to Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
