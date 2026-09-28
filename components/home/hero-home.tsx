"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

interface HeroHomeProps {
  onOpenConversation?: () => void
}

export function HeroHome({ onOpenConversation }: HeroHomeProps) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-36 sm:pt-40 lg:pt-44 pb-20 sm:pb-28 overflow-hidden bg-white">
      {/* Background Soft Organic Radial Orbs and Concentric Rings */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Left Side Luminous Blue Orb & Rings */}
        <div className="absolute top-[25%] -left-[180px] sm:-left-[120px] lg:-left-[80px] w-[500px] sm:w-[620px] lg:w-[700px] h-[500px] sm:h-[620px] lg:h-[700px]">
          {/* Radial glow */}
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(219,234,254,0.75)_0%,rgba(239,246,255,0.4)_45%,rgba(255,255,255,0)_72%)] blur-2xl opacity-90" />
          {/* Concentric subtle outline rings */}
          <div className="absolute inset-6 rounded-full border border-blue-200/35 pointer-events-none" />
          <div className="absolute inset-20 rounded-full border border-blue-100/30 pointer-events-none" />
        </div>

        {/* Right Side Luminous Blue Orb & Concentric Arcs */}
        <div className="absolute -top-[100px] -right-[180px] sm:-right-[100px] lg:-right-[60px] w-[580px] sm:w-[720px] lg:w-[850px] h-[580px] sm:h-[720px] lg:h-[850px]">
          {/* Radial glow */}
          <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(219,234,254,0.7)_0%,rgba(239,246,255,0.35)_45%,rgba(255,255,255,0)_70%)] blur-3xl opacity-85" />
          {/* Layered concentric rings matching ChatGPT image */}
          <div className="absolute inset-2 rounded-full border border-blue-200/35 pointer-events-none" />
          <div className="absolute -inset-10 rounded-full border border-blue-100/30 pointer-events-none" />
          <div className="absolute -inset-24 rounded-full border border-blue-50/25 pointer-events-none" />
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full text-center">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          
          {/* Eyebrow Badge: Exact matching from ChatGPT reference */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f6ff] border border-[#bfdbfe]/80 text-xs sm:text-[13px] font-semibold tracking-wider text-[#1d6cfb] shadow-xs">
            <span className="text-[#1d6cfb] text-base leading-none">•</span>
            <span>GROWTH × TECHNOLOGY × DIGITAL</span>
          </div>

          {/* Headline: Exact 3-line layout and coloring */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-extrabold text-[#0a0f1d] tracking-[-0.035em] leading-[1.08] text-balance max-w-4xl mx-auto">
            We Build Digital<br />
            Systems That Move<br />
            Businesses <span className="text-[#1d6cfb]">Forward.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg text-gray-500 font-normal leading-relaxed max-w-[690px] mx-auto text-pretty">
            SWAFFY combines strategy, technology and creative execution to help ambitious businesses
            attract attention, convert demand and build digital experiences that support real growth.
          </p>

          {/* Dual Action Buttons: Exact pill styling and styling from ChatGPT reference */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <button
              onClick={onOpenConversation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1d6cfb] hover:bg-[#1557d0] text-white font-medium text-sm sm:text-base tracking-normal shadow-lg shadow-blue-500/25 hover:shadow-blue-500/35 transition-all duration-200 hover:scale-[1.02] cursor-pointer group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>

            <Link
              href="/work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-gray-50/80 border border-gray-200/90 hover:border-gray-300 text-gray-900 font-medium text-sm sm:text-base tracking-normal shadow-xs hover:shadow-sm transition-all duration-200 cursor-pointer group"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  )
}
