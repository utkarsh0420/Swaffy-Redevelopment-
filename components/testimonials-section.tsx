"use client"

import React from "react"
import { Star, Quote, CheckCircle, TrendingUp, Sparkles, Building2 } from "lucide-react"

const caseStudies = [
  {
    name: "Mayuresh Kothalkar",
    company: "Guess My College (GMC)",
    role: "Chief Executive Officer",
    metricHighlight: "+300% Organic Surge / +250% Leads",
    timeframe: "60-Day Turnaround",
    narrative:
      "Swaffy completely re-architected our digital acquisition funnel. Traffic tripled and inbound lead velocity surged by 250% within 60 days of launch.",
    rating: 5,
    initials: "MK",
  },
  {
    name: "Jay Somvanshi",
    company: "E-Commerce Plus",
    role: "Marketing Director",
    metricHighlight: "Profitable Ad Scaling & Lower CAC",
    timeframe: "Continuous Scaling",
    narrative:
      "The capital efficiency Swaffy achieved across our paid acquisition campaigns is exceptional. They scaled our customer volume while expanding our net profit margins.",
    rating: 5,
    initials: "JS",
  },
  {
    name: "Bhavesh Bari",
    company: "Portfolio Website",
    role: "Founder & Principal",
    metricHighlight: "Page 1 Google Dominance",
    timeframe: "Compounding Growth",
    narrative:
      "Swaffy took our brand from buried on page 3 to dominating the top of Google search results for our most competitive industry terms.",
    rating: 5,
    initials: "BB",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-[#070b1a] overflow-hidden border-y border-white/5">
      {/* Background Lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a1024] border border-blue-500/30 text-cyan-300 text-xs font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> 02 / PROOF OF IMPACT
          </div>
          <h2 className="section-title font-black text-white text-balance tracking-tight">
            Measurable Outcomes for <br />
            <span className="text-gradient-blue">Market Innovators.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed text-pretty">
            We evaluate our work solely on commercial momentum. Here is how executive leadership describes the tangible
            market advantages unlocked through Swaffy systems.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="glass-panel glass-panel-hover rounded-3xl p-7 sm:p-8 border border-white/10 flex flex-col justify-between relative group"
            >
              {/* Subtle Background Quote Watermark */}
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-cyan-400" />
              </div>

              <div>
                {/* Metric Badge & Rating Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(study.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.4)]" />
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-[11px] font-mono text-cyan-300">
                    <TrendingUp className="w-3 h-3 text-cyan-400" />
                    <span>{study.metricHighlight}</span>
                  </div>
                </div>

                {/* Testimonial Quote */}
                <blockquote className="text-slate-200 text-base sm:text-lg leading-relaxed mb-8 font-normal italic">
                  "{study.narrative}"
                </blockquote>
              </div>

              {/* Client Profile Footer */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 p-0.5 shadow-md flex-shrink-0">
                    <div className="w-full h-full rounded-full bg-[#0a1024] flex items-center justify-center font-bold text-sm text-cyan-300 font-mono">
                      {study.initials}
                    </div>
                  </div>

                  <div>
                    <div className="font-bold text-white text-sm sm:text-base flex items-center gap-1.5">
                      <span>{study.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                    </div>
                    <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <Building2 className="w-3 h-3 text-slate-500" />
                      <span>{study.role}, {study.company}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
