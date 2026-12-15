"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Menu, X } from "lucide-react"
import { SwaffyLogo } from "@/components/swaffy-logo"
import { NAV_LINKS } from "@/lib/swaffy-data"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  onOpenConversation?: () => void
}

export function Header({ onOpenConversation }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen])

  const handleStartConversation = () => {
    setIsMenuOpen(false)
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      window.location.href = "/contact"
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? "bg-[#06080c]/90 backdrop-blur-xl border-b border-white/[0.08]"
          : "bg-[#06080c]/95 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#2563eb] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 lg:gap-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none group flex-shrink-0"
          aria-label="SWAFFY Home"
        >
          <SwaffyLogo size="sm" theme="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2.5 lg:px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors relative ${
                  isActive
                    ? "text-white bg-white/[0.06]"
                    : "text-slate-400 hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {link.label}
                  {link.href === "/solar-os" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" aria-hidden="true" />
                  )}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button type="button" onClick={handleStartConversation} className="group">
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="md:hidden min-w-[44px] min-h-[44px]"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#06080c]/[0.98] backdrop-blur-2xl border-b border-white/10 px-4 py-5 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                    isActive
                      ? "bg-white/[0.07] text-white"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.href === "/solar-os" && (
                    <span className="text-xs font-mono uppercase tracking-wider text-[#38bdf8]">
                      Product
                    </span>
                  )}
                </Link>
              )
            })}
            <div className="pt-3 mt-2 border-t border-white/[0.08]">
              <Button type="button" onClick={handleStartConversation} className="w-full">
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
