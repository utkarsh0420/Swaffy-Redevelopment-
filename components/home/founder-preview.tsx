"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

export function FounderPreview() {
  return (
    <section className="py-24 sm:py-32 bg-[#07090e] border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Portrait & Minimal Metadata */}
          <div className="lg:col-span-5 relative">
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d111a] shadow-2xl">
                <img
                  src="/founder-dnyaneshwar.jpg"
                  alt="Dnyaneshwar Patil — Founder & CEO, SWAFFY"
                  className="w-full object-cover object-top aspect-[4/5] filter contrast-[1.02] brightness-[0.98]"
                />

                {/* Minimal Metadata Label */}
                <div className="p-4 sm:p-5 bg-[#0d111a]/95 border-t border-white/10 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
                        Dnyaneshwar Patil
                      </div>
                      <div className="text-[11px] font-mono text-[#38bdf8] font-medium mt-0.5">
                        Founder & CEO — SWAFFY
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                        Focus
                      </div>
                      <div className="text-[11px] font-mono text-slate-300 font-medium">
                        Growth × Technology
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Message & Philosophy */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#38bdf8] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                <span>Founder-Led Stewardship</span>
              </div>

              {/* Exact Headline Requirement */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.18] text-balance">
                "Great digital work starts with{" "}
                <span className="text-gradient-brand">understanding the business behind it."</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              <p>
                Too many agencies operate in fragmented silos. An ad team drives traffic to a page that cannot convert.
                A designer builds an aesthetic layout that ignores customer friction. A developer writes code
                without understanding unit economics.
              </p>
              <p>
                At SWAFFY, we reject that separation. We believe that strategy, modern web engineering, and acquisition
                must work as a unified discipline. Every engagement is guided directly by senior leadership.
              </p>
            </div>

            {/* Credibility Anchors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#0d111a] border border-white/5 flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                <Check className="w-4 h-4 text-[#38bdf8] flex-shrink-0" />
                <span>Direct Founder Communication</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0d111a] border border-white/5 flex items-center gap-2.5 text-xs text-slate-300 font-medium">
                <Check className="w-4 h-4 text-[#38bdf8] flex-shrink-0" />
                <span>Zero Account-Manager Silos</span>
              </div>
            </div>

            {/* CTA to About Page */}
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 hover:border-white text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer group"
              >
                <span>Meet the Founder</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
