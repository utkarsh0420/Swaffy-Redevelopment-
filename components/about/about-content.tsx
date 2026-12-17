"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Layers, Cpu, TrendingUp, Workflow, Database } from "lucide-react"
import { useConversation } from "@/components/site-shell"
import { Reveal } from "@/components/motion-reveal"

const INTERSECTION_AREAS = [
  {
    code: "01",
    title: "Business Growth",
    icon: TrendingUp,
    desc: "Performance marketing, search visibility, and conversion architecture designed to generate qualified commercial demand.",
  },
  {
    code: "02",
    title: "Technology",
    icon: Cpu,
    desc: "Websites, web applications, and cloud-ready platforms built with modern engineering rather than fragile plugin stacks.",
  },
  {
    code: "03",
    title: "Automation",
    icon: Workflow,
    desc: "AI workflows, WhatsApp integrations, and lead qualification pipelines that eliminate slow manual handoffs.",
  },
  {
    code: "04",
    title: "Software",
    icon: Layers,
    desc: "Proprietary products like Swaffy Solar OS alongside bespoke internal tools tailored to specialized workflows.",
  },
  {
    code: "05",
    title: "Digital Infrastructure",
    icon: Database,
    desc: "CRMs, lead management systems, tracking pipelines, and reporting dashboards that connect daily operations.",
  },
] as const

const OPERATING_PRINCIPLES = [
  {
    title: "Systems outlast tactics",
    desc: "Campaigns bring short-term spikes. Connected infrastructure—clear positioning, fast web experiences, structured CRM pipelines, and reliable automation—compounds over time.",
  },
  {
    title: "Commercial clarity before code",
    desc: "Technology only creates leverage when it matches how customers buy and how teams actually operate. Every build begins with understanding the business model.",
  },
  {
    title: "Direct execution across client work and own products",
    desc: "We partner with ambitious businesses to build their growth and software infrastructure while developing our own vertical software products, starting with Swaffy Solar OS.",
  },
] as const

export function AboutContent() {
  const { openConversation } = useConversation()

  return (
    <main id="main-content" className="bg-slate-50 dark:bg-[#06080c]">
      {/* Hero */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 border-b border-slate-200 dark:border-white/[0.08] bg-architectural-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
              About Swaffy
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.07] text-balance">
              We believe better businesses are built on{" "}
              <span className="text-gradient-brand">better systems.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              Swaffy is a technology-driven growth and digital solutions company. We help businesses
              attract customers, organize operations, and build the software infrastructure required
              to scale without operational chaos.
            </p>
          </div>
        </div>
      </section>

      {/* The Intersection */}
      <section className="py-20 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl space-y-3 mb-12">
              <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                Where We Operate
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em]">
                Five disciplines unified under one roof.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Most companies separate marketing from software, and software from daily operations.
                Swaffy operates at the intersection of all five so each layer strengthens the next.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {INTERSECTION_AREAS.map((area) => {
              const Icon = area.icon
              return (
                <div key={area.code} className="surface-panel rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-sky-600 dark:text-[#38bdf8]">{area.code}</span>
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] flex items-center justify-center text-slate-600 dark:text-slate-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{area.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{area.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Dual Model: Client Solutions + Own Products */}
      <section className="py-20 sm:py-24 border-b border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#090d14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <Reveal>
                <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                  How Swaffy Is Structured
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em] leading-[1.14]">
                  Client growth systems and our own software products.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  Working closely with real business bottlenecks shapes the technology we build—and
                  building our own software keeps our engineering practical, structured, and
                  outcome-driven.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="surface-panel rounded-2xl p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-sky-600 dark:text-[#38bdf8]">
                    01 · Client Solutions
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Growth, Automation &amp; Custom Engineering
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    We work with businesses to architect customer acquisition funnels, custom
                    websites, AI and WhatsApp automations, CRM setups, and tailored software.
                  </p>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-slate-900 dark:text-[#38bdf8] dark:hover:text-white transition-colors pt-2"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="surface-panel rounded-2xl p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-sky-600 dark:text-[#38bdf8]">
                    02 · Proprietary Products
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">Swaffy Solar OS</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    We are building our own dedicated operating platform for solar businesses—uniting
                    lead capture, site surveys, sizing calculations, pricing, and quotation
                    workflows in one connected workspace.
                  </p>
                </div>
                <Link
                  href="/solar-os"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-slate-900 dark:text-[#38bdf8] dark:hover:text-white transition-colors pt-2"
                >
                  <span>Explore Swaffy Solar OS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Philosophy */}
      <section className="py-20 sm:py-24 border-b border-slate-200 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-3 mb-12">
              <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                Philosophy
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em]">
                Principles that guide every engagement.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {OPERATING_PRINCIPLES.map((item, idx) => (
              <div key={item.title} className="surface-panel rounded-xl p-6 space-y-3">
                <div className="text-xs font-mono text-sky-600 dark:text-[#38bdf8]">0{idx + 1}</div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 surface-panel rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Want to discuss what your business needs next?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tell us what you are building and where your current systems are slowing down.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openConversation()}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors cursor-pointer flex-shrink-0"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
