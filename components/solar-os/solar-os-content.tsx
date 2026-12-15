"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Sun,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Clock,
  Compass,
  Users,
  Calculator,
  Package,
  BadgeIndianRupee,
  FileText,
  TrendingUp,
  Shield,
  LayoutGrid,
  ClipboardList,
} from "lucide-react"
import { useConversation } from "@/components/site-shell"
import { SWAFFY_CONTACT, type ModuleStatus } from "@/lib/swaffy-data"
import { Reveal } from "@/components/motion-reveal"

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

interface ProductModuleView {
  id: string
  num: string
  name: string
  status: ModuleStatus
  icon: React.ComponentType<{ className?: string }>
  headline: string
  replaces: string
  description: string
  structure: { label: string; value: string }[]
  connectedTo: string[]
}

const WORKSPACE_MODULES: ProductModuleView[] = [
  {
    id: "lead-management",
    num: "01",
    name: "Lead Management",
    status: "Available",
    icon: Users,
    headline: "Capture and organize every solar enquiry from first touch.",
    replaces: "Scattered WhatsApp chats, call logs, and ad-hoc spreadsheets",
    description:
      "A structured intake layer for residential, commercial, and industrial prospects with source attribution, qualification status, and assigned ownership.",
    structure: [
      { label: "Record Fields", value: "Contact, Location, Segment, Lead Source, Assigned Owner" },
      { label: "Stage Flow", value: "New Enquiry → Qualified → Survey Scheduled → Quoted" },
      { label: "Context Stored", value: "Monthly bill range, property type, follow-up notes" },
    ],
    connectedTo: ["Site Surveys", "Sales Operations"],
  },
  {
    id: "site-surveys",
    num: "02",
    name: "Site Surveys",
    status: "In Development",
    icon: ClipboardList,
    headline: "Standardized field data capture linked directly to customer records.",
    replaces: "Paper checklists, unorganized phone photos, and verbal handoffs",
    description:
      "Captures roof geometry, usable area, shading constraints, and electrical connection details in a structured template ready for system sizing.",
    structure: [
      { label: "Field Inputs", value: "Roof Type, Usable Area, Orientation, Shading Notes" },
      { label: "Electrical Context", value: "Sanctioned Load, Phase Type, Meter Location" },
      { label: "Handoff Target", value: "Feeds directly into Solar Calculator sizing inputs" },
    ],
    connectedTo: ["Lead Management", "Solar Calculator"],
  },
  {
    id: "solar-calculator",
    num: "03",
    name: "Solar Calculator",
    status: "Available",
    icon: Calculator,
    headline: "Consistent system sizing without repeated spreadsheet math.",
    replaces: "Manual Excel formulas copied per enquiry",
    description:
      "Standardizes capacity recommendations and component pairing using customer electricity consumption, tariff inputs, and product specifications.",
    structure: [
      { label: "Inputs", value: "Monthly Units / Bill, Roof Capacity, System Type" },
      { label: "Outputs", value: "Recommended kW Capacity, Module Count, Inverter Sizing" },
      { label: "Consistency", value: "Shared engineering baseline across the entire team" },
    ],
    connectedTo: ["Product Catalogue", "Pricing Management", "Proposals & Quotations"],
  },
  {
    id: "product-catalogue",
    num: "04",
    name: "Product Catalogue",
    status: "Available",
    icon: Package,
    headline: "Centralized hardware specifications for modules, inverters, and BOS.",
    replaces: "Outdated PDF datasheets shared across chat groups",
    description:
      "Maintains approved panels, inverters, structures, and accessories with accurate wattage, warranty, and technical metadata.",
    structure: [
      { label: "Categories", value: "Solar Modules, Inverters, Mounting Structures, BOS" },
      { label: "Attributes", value: "Brand, Capacity, Technology, Warranty Terms" },
      { label: "Usage", value: "Selectable directly inside calculator and quote builders" },
    ],
    connectedTo: ["Solar Calculator", "Pricing Management"],
  },
  {
    id: "pricing-management",
    num: "05",
    name: "Pricing Management",
    status: "Available",
    icon: BadgeIndianRupee,
    headline: "Controlled pricing schedules and margin baselines in one place.",
    replaces: "Conflicting pricing spreadsheets across sales reps",
    description:
      "Defines standardized component pricing, installation tiers, and tax structures so quotes stay accurate and commercially consistent.",
    structure: [
      { label: "Controls", value: "Hardware Costing, Installation Rates, Tax Structures" },
      { label: "Tiering", value: "Residential, Commercial, and Custom Capacity Rules" },
      { label: "Governance", value: "Admin-managed baselines to protect project margins" },
    ],
    connectedTo: ["Product Catalogue", "Proposals & Quotations"],
  },
  {
    id: "proposals-quotations",
    num: "06",
    name: "Proposals & Quotations",
    status: "In Development",
    icon: FileText,
    headline: "Structured client quotations built directly from verified system specs.",
    replaces: "Manual Word/Canva edits and error-prone copy-paste PDFs",
    description:
      "Compiles customer details, calculated capacity, selected catalogue components, and approved pricing into consistent, versioned proposals.",
    structure: [
      { label: "Auto-Populated", value: "Customer Profile, kW Sizing, Hardware Specs, Pricing" },
      { label: "Versioning", value: "Revision history tied to each customer opportunity" },
      { label: "Commercial Focus", value: "Clear scope, deliverables, and payment milestones" },
    ],
    connectedTo: ["Solar Calculator", "Pricing Management", "Sales Operations"],
  },
  {
    id: "sales-operations",
    num: "07",
    name: "Sales Operations",
    status: "In Development",
    icon: TrendingUp,
    headline: "Pipeline visibility from qualified enquiry through deal approval.",
    replaces: "Status updates buried in daily standup calls and spreadsheets",
    description:
      "Tracks active opportunities across survey, quotation, negotiation, and sign-off stages so no qualified solar buyer stalls unnoticed.",
    structure: [
      { label: "Pipeline View", value: "Enquiry → Survey → Proposal Sent → Approved" },
      { label: "Accountability", value: "Clear next-action dates and assigned sales owners" },
      { label: "Visibility", value: "Active deal breakdown by stage and segment" },
    ],
    connectedTo: ["Lead Management", "Proposals & Quotations", "Business Workspace"],
  },
  {
    id: "team-role-management",
    num: "08",
    name: "Team & Role Management",
    status: "Available",
    icon: Shield,
    headline: "Clear workspace permissions for leadership, sales, and field teams.",
    replaces: "Shared logins and unrestricted spreadsheets",
    description:
      "Separates administrative pricing control from sales and field survey workflows so every team member sees what they need.",
    structure: [
      { label: "Roles", value: "Business Admin, Sales Executive, Site Survey Engineer" },
      { label: "Boundaries", value: "Protected pricing controls and scoped record access" },
      { label: "Auditability", value: "Clear attribution on surveys, quotes, and updates" },
    ],
    connectedTo: ["Business Workspace"],
  },
  {
    id: "business-workspace",
    num: "09",
    name: "Business Workspace",
    status: "In Development",
    icon: LayoutGrid,
    headline: "One connected operating environment for solar installation companies.",
    replaces: "Five disconnected tools stitched together manually",
    description:
      "Unites customer profiles, surveys, calculations, catalogues, quotes, and upcoming project execution workflows inside one coherent system.",
    structure: [
      { label: "Core Data", value: "Unified Customer & Property Record Across All Stages" },
      { label: "Workflow Continuity", value: "Zero re-entry between enquiry, sizing, and quoting" },
      { label: "Planned Next", value: "Post-sale installation tracking & automated workflows" },
    ],
    connectedTo: ["Lead Management", "Sales Operations", "Team & Role Management"],
  },
]

const STATUS_BADGE: Record<ModuleStatus, { label: string; classes: string }> = {
  Available: {
    label: "Available Today",
    classes: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
  },
  "In Development": {
    label: "In Active Development",
    classes: "text-[#38bdf8] bg-[#38bdf8]/10 border-[#38bdf8]/25",
  },
  Planned: {
    label: "Planned Roadmap",
    classes: "text-slate-300 bg-white/[0.05] border-white/[0.12]",
  },
}

export function SolarOsContent() {
  const { openConversation } = useConversation()
  const [activeModuleIdx, setActiveModuleIdx] = useState(0)
  const activeModule = WORKSPACE_MODULES[activeModuleIdx]
  const ActiveIcon = activeModule.icon

  const openDemoModal = () => {
    openConversation({
      service: "Swaffy Solar OS — Demo Request",
      heading: "Request a Swaffy Solar OS Walkthrough",
      subheading:
        "See what is available today, inspect the modules in active development, and discuss how Solar OS fits your solar operations.",
      subject: "Swaffy Solar OS — Demo Request",
    })
  }

  return (
    <main id="main-content" className="bg-[#06080c]">
      {/* SaaS Product Hero */}
      <section className="pt-28 sm:pt-36 pb-20 sm:pb-24 border-b border-white/[0.08] bg-architectural-grid relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/40 to-transparent"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#0b0f17] border border-white/[0.12] text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
              <Sun className="w-3.5 h-3.5" />
              <span>Swaffy Solar OS · Product</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-[-0.03em] leading-[1.07] text-balance">
              Swaffy Solar OS — The operating system for{" "}
              <span className="text-gradient-brand">solar businesses.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed max-w-3xl">
              From the first lead to the final installation. Manage your solar business in one
              connected workspace.
            </p>

            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl">
              Developed in-house by Swaffy to replace fragmented spreadsheets, scattered customer
              notes, manual calculations, and inconsistent quotation workflows across solar
              installation companies.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={openDemoModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors cursor-pointer group"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <a
                href={SWAFFY_CONTACT.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0b0f17] hover:bg-[#111724] border border-white/[0.12] text-slate-200 hover:text-white text-sm font-medium transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#38bdf8]" />
                <span>Talk to Our Team</span>
              </a>

              <a
                href={SWAFFY_CONTACT.whatsappSolarHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0b0f17] hover:bg-[#111724] border border-white/[0.12] text-slate-200 hover:text-white text-sm font-medium transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Honest Development Status Banner */}
            <div className="pt-4">
              <div className="inline-flex flex-wrap items-center gap-2.5 sm:gap-3 px-4 py-2.5 rounded-xl bg-[#0b0f17] border border-white/[0.08] text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-mono text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                  Core modules available today
                </span>
                <span className="text-slate-600 hidden sm:inline">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[#38bdf8]">
                  <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                  Workflow &amp; quotation layers in active development
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Operational Problems Solar Companies Face */}
      <section className="py-20 sm:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-3 mb-12">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
                Why We Are Building Solar OS
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                Solar operations break down between disconnected tools.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Most solar businesses do not struggle from lack of demand—they lose speed and
                accuracy when every stage lives in a different spreadsheet, chat thread, or file.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLAR_PROBLEMS.map((problem) => (
              <div key={problem.code} className="surface-panel rounded-xl p-5 space-y-2.5">
                <div className="text-[11px] font-mono text-slate-400">FRICTION {problem.code}</div>
                <h3 className="text-base font-semibold text-white">{problem.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                  {problem.detail}
                </p>
              </div>
            ))}
            <div className="surface-panel rounded-xl p-5 flex flex-col justify-between bg-[#131c2e] border-[#38bdf8]/35">
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-[#38bdf8]">THE SOLAR OS APPROACH</div>
                <h3 className="text-base font-semibold text-white">
                  One structured data model from enquiry to execution.
                </h3>
              </div>
              <button
                type="button"
                onClick={openDemoModal}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38bdf8] hover:text-white transition-colors cursor-pointer"
              >
                <span>Request Early Walkthrough</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 9-Module Product Blueprint Explorer */}
      <section className="py-20 sm:py-24 border-b border-white/[0.08] bg-[#090d14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-3 mb-12">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
                System Modules &amp; Architecture Blueprint
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                Nine connected modules designed around solar workflows.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Inspect each module below to see its data structure, the manual friction it
                replaces, and its current build status.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Module Selector List */}
            <div
              className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
              role="tablist"
              aria-label="Swaffy Solar OS Modules"
            >
              {WORKSPACE_MODULES.map((mod, idx) => {
                const Icon = mod.icon
                const isSelected = idx === activeModuleIdx
                const badge = STATUS_BADGE[mod.status]
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveModuleIdx(idx)}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-[#162033] border-[#38bdf8]/55"
                        : "bg-[#101622] border-white/[0.13] hover:border-white/[0.22] hover:bg-[#141c2b]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center border flex-shrink-0 ${
                          isSelected
                            ? "bg-[#2563eb]/15 border-[#2563eb]/40 text-[#38bdf8]"
                            : "bg-white/[0.03] border-white/[0.08] text-slate-400"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-white truncate">
                          <span className="font-mono text-slate-500 mr-2">{mod.num}</span>
                          {mod.name}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border flex-shrink-0 whitespace-nowrap ${badge.classes}`}
                    >
                      {mod.status === "In Development" ? "In Dev" : mod.status}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Active Module Architectural Blueprint Panel */}
            <div className="lg:col-span-7 surface-panel rounded-2xl p-4 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2563eb]/15 border border-[#2563eb]/35 flex items-center justify-center text-[#38bdf8]">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                      Module {activeModule.num} · System Specification
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {activeModule.name}
                    </h3>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center self-start sm:self-center text-[11px] font-mono px-2.5 py-1 rounded border flex-shrink-0 whitespace-nowrap ${
                    STATUS_BADGE[activeModule.status].classes
                  }`}
                >
                  {STATUS_BADGE[activeModule.status].label}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-base font-semibold text-slate-100">{activeModule.headline}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{activeModule.description}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#090d14] border border-white/[0.12]">
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                  Manual Friction Replaced
                </div>
                <div className="text-xs sm:text-sm text-slate-200">{activeModule.replaces}</div>
              </div>

              <div className="space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#38bdf8]">
                  Module Data &amp; Workflow Structure
                </div>
                <div className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.12] bg-[#090d14]">
                  {activeModule.structure.map((row) => (
                    <div
                      key={row.label}
                      className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs"
                    >
                      <span className="font-mono text-slate-400">{row.label}</span>
                      <span className="text-slate-200 sm:text-right">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.06]">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
                  <span>Connects to:</span>
                  {activeModule.connectedTo.map((target) => (
                    <span
                      key={target}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-slate-300 whitespace-nowrap"
                    >
                      {target}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={openDemoModal}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38bdf8] hover:text-white transition-colors cursor-pointer flex-shrink-0"
                >
                  <span>Request Demo of {activeModule.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Rollout Status: Available Today vs In Development vs Planned */}
      <section className="py-20 sm:py-24 border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-3 mb-12">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
                Product Transparency
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                Clear separation between what is built today and what is in development.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Swaffy Solar OS is under active engineering. When you request a walkthrough, we
                show the live foundation honestly and align on upcoming workflow releases.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                <span className="text-sm font-bold text-white">Available Today</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 flex-shrink-0 whitespace-nowrap">
                  Core Foundation
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Lead Management &amp; enquiry intake tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Customer Management &amp; site profiles</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Solar Calculator &amp; capacity sizing logic</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Product Catalogue &amp; Pricing Management</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>Team &amp; Role Management controls</span>
                </li>
              </ul>
            </div>

            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                <span className="text-sm font-bold text-white">In Active Development</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#38bdf8] flex-shrink-0 whitespace-nowrap">
                  Current Sprint
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#38bdf8] mt-0.5 flex-shrink-0" />
                  <span>Structured Site Survey mobile &amp; field capture</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#38bdf8] mt-0.5 flex-shrink-0" />
                  <span>Automated Proposals &amp; Quotation generation</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[#38bdf8] mt-0.5 flex-shrink-0" />
                  <span>Connected Sales Operations &amp; Business Workspace views</span>
                </li>
              </ul>
            </div>

            <div className="surface-panel rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                <span className="text-sm font-bold text-white">Planned Roadmap</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/15 bg-white/[0.05] text-slate-300 flex-shrink-0 whitespace-nowrap">
                  Upcoming
                </span>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>End-to-end Project Operations &amp; installation tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>Automated Business Workflows &amp; approval triggers</span>
                </li>
                <li className="flex items-start gap-2">
                  <Compass className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                  <span>WhatsApp &amp; AI lead qualification integrations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product CTA */}
      <section className="py-20 sm:py-24 bg-[#06080c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="surface-panel rounded-2xl p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8]">
                Swaffy Solar OS
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Run a cleaner solar operation from enquiry to installation.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Request a live walkthrough with our product team or discuss deploying Solar OS for
                your solar business.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={openDemoModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Request a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/contact?service=Swaffy+Solar+OS+%E2%80%94+Demo+Request"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#06080c] hover:bg-[#111724] border border-white/[0.12] text-slate-200 text-sm font-medium transition-colors"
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
