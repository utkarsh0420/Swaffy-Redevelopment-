"use client"

import React from "react"

export function TrustStrip() {
  return (
    <section className="py-12 sm:py-16 bg-[#07090e] border-y border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-12">
          {/* Three Bold Anchors (Exact prompt requirement) */}
          <div className="flex items-center space-x-3 sm:space-x-4 text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
            <span>Strategy.</span>
            <span className="text-[#38bdf8]">•</span>
            <span>Technology.</span>
            <span className="text-[#38bdf8]">•</span>
            <span>Execution.</span>
          </div>

          {/* Short Copy (Exact prompt requirement) */}
          <div className="max-w-xl">
            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed">
              We bring strategy, creative thinking and technology together instead of treating them as separate disciplines.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
