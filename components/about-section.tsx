"use client"

import React from "react"
import { Users, Target, Award, TrendingUp, Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react"
import Image from "next/image"

const stats = [
  {
    icon: Users,
    number: "20+",
    label: "Strategic Partnerships",
    subtext: "High-growth enterprises scaling through Swaffy infrastructure",
  },
  {
    icon: Target,
    number: "250%",
    label: "Average Verified ROI",
    subtext: "Documented client return on ad spend and growth investment",
  },
  {
    icon: Award,
    number: "3+",
    label: "Industry Honors Won",
    subtext: "Recognized for creative performance and technical excellence",
  },
  {
    icon: TrendingUp,
    number: "0.5M+",
    label: "Qualified Leads Delivered",
    subtext: "Commercial buyer demand channeled directly into client pipelines",
  },
]

export function AboutSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#050813] overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute top-1/4 left-0 w-[550px] h-[550px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Agency Manifesto & Founder Spotlight */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a1024] border border-blue-500/30 text-cyan-300 text-xs font-mono tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> 03 / THE MANIFESTO
              </div>
              <h2 className="section-title font-black text-white text-balance tracking-tight">
                Vanity Metrics Don't Pay Salaries. <br />
                <span className="text-gradient-blue">Predictable Pipeline Does.</span>
              </h2>
              <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed text-pretty">
                The modern digital landscape is littered with vanity metrics: impressions that don't convert, clicks
                that bounce, and generic branding with zero commercial intent. At Swaffy, we operate with a singular
                philosophy: every rupee and dollar invested must be held strictly accountable to enterprise revenue.
              </p>
            </div>

            {/* Founder Spotlight Card */}
            <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-white/15 shadow-2xl flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden group">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-cyan-400/40 shadow-[0_0_20px_rgba(56,189,248,0.25)] flex-shrink-0">
                <Image
                  src="/founder.jpg"
                  alt="Dnyaneshwar Patil - Founder & CEO of Swaffy"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-cyan-300 text-xs font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Executive Leadership
                </div>
                <h3 className="text-xl font-bold text-white tracking-tight">Dnyaneshwar Patil</h3>
                <p className="text-xs sm:text-sm font-semibold text-cyan-400 font-mono">Founder & Chief Executive Officer</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1 italic font-normal">
                  "Growth is not an accident. It is an engineering discipline. We build systems that make revenue expansion
                  inevitable."
                </p>
              </div>

              <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
            </div>

            {/* Three Strategic Tenets */}
            <div className="space-y-3.5 pt-1">
              <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">Algorithmic Intent Targeting</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    Campaigns calibrated on deep buyer psychology, exhaustive search data, and unit economics.
                  </p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">Unvarnished P&L Transparency</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    Real-time reporting dashboards with zero obscured metrics. You see exact CAC and net cash return.
                  </p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-2xl border border-white/10 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">Direct Growth Engineering</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    No junior account handoffs. You partner directly with experienced acquisition engineers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 2x2 Metric Matrix */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={index}
                  className="glass-panel glass-panel-hover p-6 rounded-3xl border border-white/10 flex flex-col justify-between group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0e1730] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-cyan-400/40 transition-transform">
                    <Icon className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <div className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-1.5 group-hover:text-cyan-300 transition-colors">
                      {stat.number}
                    </div>
                    <div className="font-bold text-slate-200 text-sm sm:text-base mb-1.5">{stat.label}</div>
                    <div className="text-xs text-slate-400 leading-relaxed font-normal">
                      {stat.subtext}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
