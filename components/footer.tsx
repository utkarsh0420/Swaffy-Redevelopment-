"use client"

import React from "react"
import Link from "next/link"
import { Mail, Phone, MapPin, ArrowUp, MessageSquare } from "lucide-react"
import { SwaffyLogo } from "@/components/swaffy-logo"
import { NAV_LINKS, SWAFFY_CONTACT } from "@/lib/swaffy-data"
import { Button } from "@/components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-slate-100 dark:bg-[#06080c] border-t border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-slate-200 dark:border-white/[0.08]">
          {/* Brand & Positioning */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-block focus:outline-none" aria-label="SWAFFY Home">
              <SwaffyLogo size="sm" theme="adaptive" />
            </Link>

            <p className="text-xs font-mono tracking-wide text-sky-600 dark:text-[#38bdf8]">
              Growth · Systems · Technology
            </p>

            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              We don&apos;t just help businesses get attention. We build the systems that turn
              attention into growth—combining acquisition, automation, and custom software.
            </p>
          </div>

          {/* Company Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 font-semibold">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-slate-900 dark:hover:text-white transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 font-semibold">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services#growth" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Growth & Acquisition
                </Link>
              </li>
              <li>
                <Link href="/services#development" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Digital Development
                </Link>
              </li>
              <li>
                <Link href="/services#automation-ai" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Automation & AI
                </Link>
              </li>
              <li>
                <Link href="/services#business-systems" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Business Systems
                </Link>
              </li>
              <li>
                <Link href="/solar-os" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  Swaffy Solar OS
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-slate-200 font-semibold">
              Direct Contact
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${SWAFFY_CONTACT.email}`}
                className="flex items-center gap-2.5 hover:text-slate-900 dark:hover:text-white transition-colors min-w-0"
              >
                <Mail className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] flex-shrink-0" />
                <span className="break-all sm:break-normal">{SWAFFY_CONTACT.email}</span>
              </a>
              <a
                href={SWAFFY_CONTACT.phoneHref}
                className="flex items-center gap-2.5 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] flex-shrink-0" />
                <span>{SWAFFY_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={SWAFFY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] flex-shrink-0" />
                <span>WhatsApp Business</span>
              </a>
              <div className="flex items-start gap-2.5 text-slate-600 dark:text-slate-400">
                <MapPin className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] mt-0.5 flex-shrink-0" />
                <span>{SWAFFY_CONTACT.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 text-center sm:text-left">
          <div>© {currentYear} SWAFFY. All rights reserved.</div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link href="/solar-os" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">
              Swaffy Solar OS
            </Link>
            <Link href="/contact" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors">
              Start an Enquiry
            </Link>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
