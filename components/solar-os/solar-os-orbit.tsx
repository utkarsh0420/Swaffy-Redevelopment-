"use client"

import React, { useState } from "react"
import {
  Settings,
  BarChart3,
  GitFork,
  Package,
  CreditCard,
  Users,
  Headphones,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  Sparkles,
} from "lucide-react"
import { SwaffyLogo } from "@/components/swaffy-logo"

export interface OrbitPortal {
  id: string
  keyNum: string
  name: string
  viewsCount: number
  icon: React.ComponentType<{ className?: string }>
  accentColor: string
  iconBg: string
  iconText: string
  dotColor: string
  status: "Available"
  summary: string
  subWorkspaces: string[]
  /** Desktop orbital position in percentage (left%, top%) around center (50%, 50%) */
  pos: { left: string; top: string }
  /** Spoke angle in degrees for radial line */
  angle: number
}

export const SOLAR_OS_PORTALS: OrbitPortal[] = [
  {
    id: "company-team",
    keyNum: "1",
    name: "Company & Team",
    viewsCount: 11,
    icon: Settings,
    accentColor: "border-blue-500/40",
    iconBg: "bg-blue-500/15 border-blue-500/30",
    iconText: "text-blue-400",
    dotColor: "bg-blue-400",
    status: "Available",
    summary:
      "Centralized company settings, branch configuration, document templates, and workspace governance.",
    subWorkspaces: [
      "Company Profile & GST",
      "Branch & Territory Setup",
      "Workspace Preferences",
      "Audit & Activity Logs",
    ],
    pos: { left: "50%", top: "9%" },
    angle: -90,
  },
  {
    id: "sales-crm",
    keyNum: "2",
    name: "Sales & CRM",
    viewsCount: 10,
    icon: BarChart3,
    accentColor: "border-indigo-500/40",
    iconBg: "bg-indigo-500/15 border-indigo-500/30",
    iconText: "text-indigo-400",
    dotColor: "bg-indigo-400",
    status: "Available",
    summary:
      "End-to-end solar lead capture, site survey tracking, solar sizing calculator, and quotation pipeline.",
    subWorkspaces: [
      "Lead Intake & Qualification",
      "Solar Sizing Calculator",
      "Proposals & Quotations",
      "Pipeline & Follow-ups",
    ],
    pos: { left: "81%", top: "25%" },
    angle: -38,
  },
  {
    id: "projects-installation",
    keyNum: "3",
    name: "Projects & Installation",
    viewsCount: 4,
    icon: GitFork,
    accentColor: "border-purple-500/40",
    iconBg: "bg-purple-500/15 border-purple-500/30",
    iconText: "text-purple-400",
    dotColor: "bg-purple-400",
    status: "Available",
    summary:
      "Execution milestones from order confirmation through site readiness, installation, and net-metering.",
    subWorkspaces: [
      "Active Project Board",
      "Installation Checklists",
      "DISCOM & Net-Metering",
      "Commissioning Handover",
    ],
    pos: { left: "85%", top: "62%" },
    angle: 16,
  },
  {
    id: "materials-inventory",
    keyNum: "4",
    name: "Materials & Inventory",
    viewsCount: 18,
    icon: Package,
    accentColor: "border-amber-500/40",
    iconBg: "bg-amber-500/15 border-amber-500/30",
    iconText: "text-amber-400",
    dotColor: "bg-amber-400",
    status: "Available",
    summary:
      "Product catalogue, panel/inverter stock levels, BOM allocation, purchase orders, and warehouse tracking.",
    subWorkspaces: [
      "Product & Spec Catalogue",
      "Stock & Warehouse Ledger",
      "BOM & Material Dispatch",
      "Vendor Purchase Orders",
    ],
    pos: { left: "68%", top: "89%" },
    angle: 64,
  },
  {
    id: "billing-payments",
    keyNum: "5",
    name: "Billing & Payments",
    viewsCount: 8,
    icon: CreditCard,
    accentColor: "border-cyan-500/40",
    iconBg: "bg-cyan-500/15 border-cyan-500/30",
    iconText: "text-cyan-400",
    dotColor: "bg-cyan-400",
    status: "Available",
    summary:
      "Milestone invoicing, customer payment schedules, subsidy tracking, and margin/tax controls.",
    subWorkspaces: [
      "Pricing & Margin Rules",
      "Milestone Invoicing",
      "Payment Collection Log",
      "Tax & GST Summaries",
    ],
    pos: { left: "32%", top: "89%" },
    angle: 116,
  },
  {
    id: "team-management",
    keyNum: "6",
    name: "Team Management",
    viewsCount: 10,
    icon: Users,
    accentColor: "border-emerald-500/40",
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
    iconText: "text-emerald-400",
    dotColor: "bg-emerald-400",
    status: "Available",
    summary:
      "Multi-tenant RBAC permissions, sales & field engineer assignments, and team workload visibility.",
    subWorkspaces: [
      "Role-Based Access (RBAC)",
      "Sales & Field Assignments",
      "Attendance & Activity",
      "Approval Workflows",
    ],
    pos: { left: "15%", top: "62%" },
    angle: 164,
  },
  {
    id: "service-amc",
    keyNum: "7",
    name: "Service & AMC",
    viewsCount: 5,
    icon: Headphones,
    accentColor: "border-orange-500/40",
    iconBg: "bg-orange-500/15 border-orange-500/30",
    iconText: "text-orange-400",
    dotColor: "bg-orange-400",
    status: "Available",
    summary:
      "Post-installation support tickets, preventive maintenance schedules, and annual maintenance contracts.",
    subWorkspaces: [
      "AMC Contract Registry",
      "Service Ticket Queue",
      "Preventive Visit Schedule",
      "Warranty & RMA Tracking",
    ],
    pos: { left: "19%", top: "25%" },
    angle: -142,
  },
]

interface SolarOsOrbitProps {
  onRequestDemo: (portalName?: string) => void
}

export function SolarOsOrbit({ onRequestDemo }: SolarOsOrbitProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [filterMode, setFilterMode] = useState<"all" | "available" | "in-dev">("all")

  const activePortal = SOLAR_OS_PORTALS.find((p) => p.id === selectedId) ?? null

  const clearSelection = () => {
    setSelectedId(null)
  }

  return (
    <section className="py-20 sm:py-24 border-b border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#070b12] relative overflow-hidden">
      {/* Subtle radial glow behind orbit */}
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-[#2563eb]/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start lg:items-center">
          {/* Header Block */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-sky-600 dark:text-[#38bdf8]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              <span>LIVE WORKSPACE · SOLAR OS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.1] text-slate-900 dark:text-white">
              Select Your
              <span className="block font-normal text-slate-500 dark:text-slate-400 mt-1">
                Workspace Portal
              </span>
            </h2>

            <div className="w-10 h-1 rounded-full bg-[#2563eb]" />
          </div>

          {/* Inspector Card, Filter Pills & Active Dev Note */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 order-3 lg:order-none space-y-6">

            {/* Active Portal / Operations Overview Card */}
            <div className="rounded-2xl bg-white dark:bg-[#0c121e]/95 border border-slate-200 dark:border-white/[0.1] p-5 sm:p-6 space-y-4 shadow-sm dark:shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
              {activePortal ? (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${activePortal.iconBg} ${activePortal.iconText}`}
                      >
                        <activePortal.icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                          {activePortal.name}
                        </h3>
                        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          {activePortal.viewsCount} live views · Key {activePortal.keyNum}
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/10 border border-emerald-500/30 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-300 flex-shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      Available
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activePortal.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {activePortal.subWorkspaces.map((sub) => (
                      <div
                        key={sub}
                        className="px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-[#080c14] border border-slate-200 dark:border-white/[0.07] text-[11px] text-slate-700 dark:text-slate-300 truncate"
                      >
                        {sub}
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/[0.07]">
                    <button
                      type="button"
                      onClick={clearSelection}
                      className="text-xs font-mono text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      ← Back to all 7 portals
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestDemo(activePortal.name)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-slate-900 dark:text-[#38bdf8] dark:hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Walkthrough {activePortal.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      Solar OS Operations
                    </h3>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200">
                      7 Portals
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Point at or click any orbital module to inspect live sub-workspaces and
                    operational views across your solar business.
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 border border-emerald-500/30 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="w-3 h-3" />
                      Ready to Use
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-blue-500/10 dark:bg-[#2563eb]/15 border border-blue-500/30 dark:border-[#2563eb]/35 text-blue-700 dark:text-[#38bdf8]">
                      <Shield className="w-3 h-3" />
                      Multi-Tenant RBAC
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  filterMode === "all"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-[#090d14] font-semibold"
                    : "bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-white/[0.1] text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                All Modules (7)
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("available")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  filterMode === "available"
                    ? "bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-semibold"
                    : "bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-white/[0.1] text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                Available to Use
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("in-dev")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  filterMode === "in-dev"
                    ? "bg-sky-500/15 dark:bg-[#38bdf8]/20 border border-sky-500/40 dark:border-[#38bdf8]/40 text-sky-700 dark:text-[#38bdf8] font-semibold"
                    : "bg-white dark:bg-[#0c121e] border border-slate-200 dark:border-white/[0.1] text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                Ongoing Updates
              </button>
            </div>

            {/* Explicit Note: Available to use + ongoing development */}
            <div className="rounded-xl bg-white dark:bg-[#0c121e]/80 border border-sky-500/25 dark:border-[#38bdf8]/20 p-3.5 flex items-start gap-3">
              {filterMode === "in-dev" ? (
                <Sparkles className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] mt-0.5 flex-shrink-0" />
              ) : (
                <Clock className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] mt-0.5 flex-shrink-0" />
              )}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-900 dark:text-white">
                  All 7 orbital services are live and available to use today.
                </span>{" "}
                Additional sub-modules and deeper workflow automations are under active
                development—you can still use every portal right now while new capabilities roll
                out seamlessly.
              </p>
            </div>
          </div>

          {/* Right Column: Constellation Orbit (Desktop & Mobile Orbit) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 order-2 lg:order-none">
            {/* Desktop Orbital Constellation */}
            <div className="hidden md:block relative w-full max-w-[660px] mx-auto aspect-[1.08/1]">
              {/* Outer Dashed Ring */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[78%] rounded-full border border-dashed border-[#38bdf8]/25 pointer-events-none"
                aria-hidden="true"
              />
              {/* Inner Subtle Ring */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[48%] h-[48%] rounded-full border border-slate-300 dark:border-white/[0.14] pointer-events-none"
                aria-hidden="true"
              />

              {/* Radial Spokes */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {SOLAR_OS_PORTALS.map((portal) => {
                  const rad = (portal.angle * Math.PI) / 180
                  const x1 = 200 + Math.cos(rad) * 68
                  const y1 = 200 + Math.sin(rad) * 68
                  const x2 = 200 + Math.cos(rad) * 155
                  const y2 = 200 + Math.sin(rad) * 155
                  const isActive = selectedId === portal.id
                  return (
                    <line
                      key={portal.id}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="currentColor"
                      className={
                        isActive
                          ? "text-sky-500/75 dark:text-[#38bdf8]/65"
                          : "text-slate-300 dark:text-white/[0.09]"
                      }
                      strokeWidth={isActive ? "1.6" : "1"}
                    />
                  )
                })}
              </svg>

              {/* Center Constellation Hub */}
              <button
                type="button"
                onClick={clearSelection}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-white dark:bg-[#090e18] border border-sky-500/50 dark:border-[#38bdf8]/50 shadow-lg dark:shadow-[0_0_45px_rgba(37,99,235,0.28)] flex flex-col items-center justify-center gap-1.5 z-10 cursor-pointer hover:border-sky-600 dark:hover:border-[#38bdf8]/80 transition-all"
                aria-label="Solar OS Constellation Hub"
              >
                <div className="p-1 rounded-lg bg-slate-50 dark:bg-[#0d1524] border border-slate-200 dark:border-white/10">
                  <SwaffyLogo variant="mark" size="sm" />
                </div>
                <div className="text-center leading-tight">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Solar OS</div>
                  <div className="text-[9px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    CONSTELLATION HUB
                  </div>
                </div>
              </button>

              {/* 7 Orbital Portal Nodes */}
              {SOLAR_OS_PORTALS.map((portal) => {
                const Icon = portal.icon
                const isSelected = selectedId === portal.id
                const isDimmed = filterMode === "in-dev"
                return (
                  <button
                    key={portal.id}
                    type="button"
                    onClick={() => setSelectedId(isSelected ? null : portal.id)}
                    style={{ left: portal.pos.left, top: portal.pos.top }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 min-w-[138px] xl:min-w-[164px] px-2.5 py-2 xl:px-3 xl:py-2.5 rounded-xl border text-left transition-all duration-200 cursor-pointer flex items-center gap-2 xl:gap-2.5 backdrop-blur-md ${
                      isSelected
                        ? `bg-white dark:bg-[#121b2e] ${portal.accentColor} shadow-lg dark:shadow-[0_8px_28px_rgba(37,99,235,0.25)] scale-[1.04]`
                        : "bg-white/95 dark:bg-[#0c121e]/95 border-slate-200 dark:border-white/[0.11] hover:border-slate-300 dark:hover:border-white/[0.25] hover:bg-slate-50 dark:hover:bg-[#11192b] shadow-xs dark:shadow-none"
                    } ${isDimmed ? "opacity-70" : "opacity-100"}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${portal.iconBg} ${portal.iconText}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                        {portal.name}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        {portal.viewsCount} views
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Mobile Compact Orbital Constellation */}
            <div className="md:hidden space-y-5">
              <div className="relative w-full max-w-[340px] mx-auto aspect-square">
                {/* Outer Dashed Ring */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78%] h-[78%] rounded-full border border-dashed border-[#38bdf8]/25 pointer-events-none"
                  aria-hidden="true"
                />
                {/* Inner Subtle Ring */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[48%] h-[48%] rounded-full border border-slate-300 dark:border-white/[0.14] pointer-events-none"
                  aria-hidden="true"
                />

                {/* Radial Spokes */}
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {SOLAR_OS_PORTALS.map((portal) => {
                    const rad = (portal.angle * Math.PI) / 180
                    const x1 = 200 + Math.cos(rad) * 52
                    const y1 = 200 + Math.sin(rad) * 52
                    const x2 = 200 + Math.cos(rad) * 154
                    const y2 = 200 + Math.sin(rad) * 154
                    const isActive = selectedId === portal.id
                    return (
                      <line
                        key={portal.id}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="currentColor"
                        className={
                          isActive
                            ? "text-sky-500/75 dark:text-[#38bdf8]/70"
                            : "text-slate-300 dark:text-white/[0.12]"
                        }
                        strokeWidth={isActive ? "1.8" : "1"}
                      />
                    )
                  })}
                </svg>

                {/* Center Constellation Hub */}
                <button
                  type="button"
                  onClick={clearSelection}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-white dark:bg-[#090e18] border border-sky-500/50 dark:border-[#38bdf8]/50 shadow-md dark:shadow-[0_0_32px_rgba(37,99,235,0.28)] flex flex-col items-center justify-center gap-0.5 z-10 cursor-pointer active:scale-95 transition-transform"
                  aria-label="Solar OS Constellation Hub"
                >
                  <SwaffyLogo variant="mark" size="sm" />
                  <div className="text-[10px] font-bold text-slate-900 dark:text-white leading-none mt-0.5">Solar OS</div>
                </button>

                {/* 7 Compact Orbital Nodes */}
                {SOLAR_OS_PORTALS.map((portal) => {
                  const Icon = portal.icon
                  const isSelected = selectedId === portal.id
                  const isDimmed = filterMode === "in-dev"
                  const rad = (portal.angle * Math.PI) / 180
                  const leftPct = `${(50 + 39 * Math.cos(rad)).toFixed(2)}%`
                  const topPct = `${(50 + 39 * Math.sin(rad)).toFixed(2)}%`
                  return (
                    <button
                      key={portal.id}
                      type="button"
                      onClick={() => setSelectedId(isSelected ? null : portal.id)}
                      style={{ left: leftPct, top: topPct }}
                      aria-label={portal.name}
                      aria-pressed={isSelected}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer backdrop-blur-md ${
                        isSelected
                          ? `bg-white dark:bg-[#121b2e] ${portal.accentColor} shadow-md dark:shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-110`
                          : "bg-white/95 dark:bg-[#0c121e]/95 border-slate-200 dark:border-white/[0.16] active:scale-95 shadow-xs dark:shadow-none"
                      } ${isDimmed ? "opacity-70" : "opacity-100"}`}
                    >
                      <Icon className={`w-4 h-4 ${portal.iconText}`} />
                    </button>
                  )
                })}
              </div>

              {/* Quick-Tap Named Portal Chips */}
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {SOLAR_OS_PORTALS.map((portal) => {
                  const isSelected = selectedId === portal.id
                  const isDimmed = filterMode === "in-dev"
                  return (
                    <button
                      key={portal.id}
                      type="button"
                      onClick={() => setSelectedId(isSelected ? null : portal.id)}
                      className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? `bg-white dark:bg-[#121b2e] ${portal.accentColor} text-slate-900 dark:text-white shadow-xs dark:shadow-none`
                          : "bg-white dark:bg-[#0c121e] border-slate-200 dark:border-white/[0.1] text-slate-600 dark:text-slate-300"
                      } ${isDimmed ? "opacity-70" : "opacity-100"}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${portal.dotColor}`} />
                      <span>{portal.name}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
