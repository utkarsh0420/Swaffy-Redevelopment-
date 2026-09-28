"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"

export function FounderPreview() {
  return (
    <section className="py-24 sm:py-32 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-xl">
                <img
                  src="/founder-dnyaneshwar.jpg"
                  alt="Dnyaneshwar Patil — Founder & CEO, SWAFFY"
                  className="w-full object-cover object-top aspect-[4/5]"
                />

                <div className="p-4 sm:p-5 bg-white/95 border-t border-gray-100 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-gray-900">
                        Dnyaneshwar Patil
                      </div>
                      <div className="text-[11px] font-mono text-blue-600 font-medium mt-0.5">
                        Founder & CEO — SWAFFY
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                        Focus
                      </div>
                      <div className="text-[11px] font-mono text-gray-600 font-medium">
                        Growth × Technology
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f6ff] border border-[#bfdbfe]/80 text-xs font-semibold tracking-wider text-[#1d6cfb]">
                <span className="text-[#1d6cfb] text-base leading-none">•</span>
                <span>FOUNDER-LED STEWARDSHIP</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0a0f1d] tracking-tight leading-[1.18] text-balance">
                "Great digital work starts with{" "}
                <span className="text-[#1d6cfb]">understanding the business behind it."</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-gray-500 leading-relaxed font-normal">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-gray-50/80 border border-gray-100 flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                <Check className="w-4 h-4 text-[#1d6cfb] flex-shrink-0" />
                <span>Direct Founder Communication</span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50/80 border border-gray-100 flex items-center gap-2.5 text-xs text-gray-700 font-medium">
                <Check className="w-4 h-4 text-[#1d6cfb] flex-shrink-0" />
                <span>Zero Account-Manager Silos</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 hover:border-gray-300 text-gray-900 text-xs sm:text-sm font-medium tracking-normal shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer group"
              >
                <span>Meet the Founder</span>
                <ArrowRight className="w-4 h-4 text-gray-600 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
