"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Code2, CheckCircle2 } from "lucide-react"

interface CustomWebHomeProps {
  onOpenConversation?: () => void
}

export function CustomWebHome({ onOpenConversation }: CustomWebHomeProps) {
  const capabilities = [
    {
      title: "Websites",
      desc: "Sub-second Next.js digital platforms engineered for brand authority, speed, and conversion.",
    },
    {
      title: "Web Applications",
      desc: "Custom React and Next.js applications featuring interactive client interfaces and tools.",
    },
    {
      title: "Dashboards",
      desc: "Internal analytics, sales monitoring, and operational visibility systems connected to your database.",
    },
    {
      title: "Customer Portals",
      desc: "Frictionless client spaces for onboarding, document management, and status tracking.",
    },
    {
      title: "API Integrations",
      desc: "Custom webhook connectors syncing website interactions to CRMs, payment gateways, and tools.",
    },
    {
      title: "Automation",
      desc: "Automated speed-to-lead routing, WhatsApp Business API dispatches, and workflow triggers.",
    },
  ]

  const handleBuild = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      window.location.href = "/contact"
    }
  }

  return (
    <section className="py-24 sm:py-32 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-xs font-mono text-blue-600">
            <Code2 className="w-3.5 h-3.5" />
            <span>Custom Engineering Capability</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.12]">
            When Your Business Needs <br />
            <span className="text-blue-600">More Than a Template.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-500 font-normal leading-relaxed max-w-2xl">
            Standard site builders break down when you need speed, custom logic, or complex integrations.
            We write clean, typed React and Next.js applications around your exact commercial workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {capabilities.map((cap, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all space-y-2 group"
            >
              <div className="text-[10px] font-mono text-blue-600">
                // 0{idx + 1}
              </div>
              <h3 className="text-lg font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors">
                {cap.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 font-normal leading-relaxed">
                {cap.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="p-8 sm:p-10 rounded-3xl bg-blue-50 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Have a specialized web application or tool in mind?
            </h3>
            <p className="text-xs sm:text-sm text-gray-500">
              Let's scope the technical requirements and architecture together.
            </p>
          </div>

          <button
            onClick={handleBuild}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg shadow-blue-600/25 transition-all cursor-pointer flex-shrink-0 group"
          >
            <span>Discuss a Project</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  )
}
