"use client"

import React from "react"
import Link from "next/link"
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react"
import { SwaffyLogo } from "@/components/swaffy-logo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <footer className="relative bg-[#07090e] border-t border-white/5 text-slate-400 py-16 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/5">
          {/* Column 1: Brand & Positioning */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block text-left focus:outline-none" aria-label="SWAFFY Home">
              <SwaffyLogo size="md" theme="dark" />
            </Link>

            <div className="text-xs font-mono text-[#38bdf8] font-medium tracking-wide">
              Growth × Technology × Digital
            </div>

            <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed font-normal">
              A growth and technology agency helping ambitious businesses build a stronger digital presence,
              generate opportunities, and turn attention into measurable business growth.
            </p>

            <div className="pt-2 flex items-center gap-2 font-mono text-[11px] text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Production Systems Operational</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-slate-200 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {navLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors text-left"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Studio Coordinates */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-slate-200 font-semibold">
              Studio Coordinates
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <a
                href="mailto:dnyan@swaffy.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#38bdf8]" />
                <span>dnyan@swaffy.com</span>
              </a>
              <a
                href="tel:+919421809738"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38bdf8]" />
                <span>+91 9421809738</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-[#38bdf8] mt-0.5 flex-shrink-0" />
                <span>Pune, Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {currentYear} SWAFFY. All rights reserved.
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/about" className="hover:text-slate-300 transition-colors">
              Philosophy
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Consultation
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#0d111a] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white transition-all ml-2 cursor-pointer"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
