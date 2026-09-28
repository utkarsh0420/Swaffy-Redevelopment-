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
    <footer className="relative bg-[#fcfdff] border-t border-gray-100 text-gray-500 py-16 sm:py-20 overflow-hidden">
      {/* Ambient background soft glow */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[300px] bg-blue-50/50 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-gray-100">
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block text-left focus:outline-none" aria-label="SWAFFY Home">
              <SwaffyLogo size="md" theme="light" />
            </Link>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/80 border border-blue-200/60 text-xs font-semibold tracking-wider text-[#1d6cfb]">
              <span>•</span>
              <span>GROWTH × TECHNOLOGY × DIGITAL</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 max-w-sm leading-relaxed font-normal">
              A growth and technology agency helping ambitious businesses build a stronger digital presence,
              generate opportunities, and turn attention into measurable business growth.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-gray-900 font-bold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {navLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="hover:text-[#1d6cfb] text-gray-600 transition-colors text-left"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-wider text-gray-900 font-bold">
              Studio Coordinates
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <a
                href="mailto:dnyan@swaffy.com"
                className="flex items-center gap-2.5 text-gray-600 hover:text-[#1d6cfb] transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#1d6cfb]" />
                </div>
                <span>dnyan@swaffy.com</span>
              </a>
              <a
                href="tel:+919421809738"
                className="flex items-center gap-2.5 text-gray-600 hover:text-[#1d6cfb] transition-colors"
              >
                <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-3.5 h-3.5 text-[#1d6cfb]" />
                </div>
                <span>+91 9421809738</span>
              </a>
              <div className="flex items-start gap-2.5 text-gray-600">
                <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1d6cfb]" />
                </div>
                <span>Pune, Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            © {currentYear} SWAFFY. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/about" className="hover:text-[#1d6cfb] text-gray-500 transition-colors">
              Philosophy
            </Link>
            <Link href="/contact" className="hover:text-[#1d6cfb] text-gray-500 transition-colors">
              Consultation
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-gray-200/90 hover:border-gray-300 text-gray-600 hover:text-[#1d6cfb] shadow-xs transition-all ml-2 cursor-pointer"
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
