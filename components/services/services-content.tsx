"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, MessageSquare } from "lucide-react"
import { SERVICE_CATEGORIES, SWAFFY_CONTACT } from "@/lib/swaffy-data"
import { useConversation } from "@/components/site-shell"
import { Reveal } from "@/components/motion-reveal"

const CATEGORY_TO_ENQUIRY_MAP: Record<string, string> = {
  growth: "Growth & Customer Acquisition",
  development: "Website / Web Application Development",
  "automation-ai": "AI Automation & WhatsApp Workflows",
  "business-systems": "CRM & Business Systems",
}

export function ServicesContent() {
  const { openConversation } = useConversation()

  return (
    <main id="main-content" className="bg-slate-50 dark:bg-[#06080c]">
      {/* Page Hero */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 border-b border-slate-200 dark:border-white/[0.08] bg-architectural-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
              Services & Capabilities
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.08]">
              Acquisition, software, automation, and business systems—built as one architecture.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Every service at Swaffy is structured around three questions: what operational or
              commercial problem exists, what we actually engineer and ship, and what outcome it
              improves.
            </p>

            {/* Quick Category Jump Bar */}
            <nav
              aria-label="Service Categories"
              className="pt-3 flex flex-wrap items-center gap-2"
            >
              {SERVICE_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#0b0f17] dark:hover:bg-[#111724] border border-slate-200 dark:border-white/[0.1] text-xs font-medium text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white transition-colors shadow-xs dark:shadow-none"
                >
                  <span className="font-mono text-sky-600 dark:text-[#38bdf8] mr-1.5">{cat.code}</span>
                  {cat.title}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Four Structured Service Categories */}
      <div className="divide-y divide-slate-200 dark:divide-white/[0.08]">
        {SERVICE_CATEGORIES.map((category) => (
          <section
            key={category.id}
            id={category.id}
            className="py-20 sm:py-24 scroll-mt-20 sm:scroll-mt-24"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                  <div className="max-w-2xl space-y-3">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                      Category {category.code} · {category.subtitle}
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-[-0.02em]">
                      {category.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openConversation({
                        service: CATEGORY_TO_ENQUIRY_MAP[category.id],
                        heading: `Discuss ${category.title}`,
                        subheading: `Tell us what you want to solve within ${category.title.toLowerCase()}.`,
                      })
                    }
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#0b0f17] dark:hover:bg-[#111724] border border-slate-200 dark:border-white/[0.12] text-xs sm:text-sm font-semibold text-slate-900 dark:text-white transition-colors cursor-pointer flex-shrink-0 group shadow-xs dark:shadow-none"
                  >
                    <span>Discuss {category.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.services.map((service) => (
                  <div
                    key={service.id}
                    className="surface-panel-interactive rounded-xl p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                        {service.name}
                      </h3>

                      <div className="space-y-3 text-sm">
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                            Problem It Solves
                          </div>
                          <p className="text-slate-600 dark:text-slate-300/90 leading-relaxed text-[13px]">
                            {service.problem}
                          </p>
                        </div>

                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-sky-600 dark:text-[#38bdf8] mb-1">
                            What Swaffy Delivers
                          </div>
                          <p className="text-slate-800 dark:text-slate-200 leading-relaxed text-[13px]">
                            {service.delivery}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-white/[0.1] space-y-3">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                          Target Outcome
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{service.outcome}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          openConversation({
                            service: CATEGORY_TO_ENQUIRY_MAP[category.id],
                            heading: `Enquire: ${service.name}`,
                            subheading: `Share your goals for ${service.name} and we'll map the right scope.`,
                            subject: `Service Enquiry — ${service.name}`,
                          })
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-slate-900 dark:text-[#38bdf8] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Scope {service.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Services CTA */}
      <section className="py-20 sm:py-24 border-t border-slate-200 dark:border-white/[0.08] bg-slate-100/70 dark:bg-[#090d14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="surface-panel rounded-2xl p-6 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
                Custom Architecture
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                Not sure which combination of growth, automation, and software fits first?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Start with a direct conversation. We review your current customer journey, tools,
                and bottlenecks before recommending what to build.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => openConversation()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={SWAFFY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-slate-50 dark:bg-[#06080c] dark:hover:bg-[#111724] border border-slate-200 dark:border-white/[0.12] text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/solar-os"
                className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-sky-600 hover:text-slate-900 dark:text-[#38bdf8] dark:hover:text-white transition-colors"
              >
                Explore Solar OS →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
