"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Menu, X } from "lucide-react"
import { SwaffyLogo } from "@/components/swaffy-logo"
import { NAV_LINKS } from "@/lib/swaffy-data"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/ui/theme-toggle"

interface HeaderProps {
  onOpenConversation?: () => void
  isChatOpen?: boolean
  onToggleChat?: () => void
}

export function Header({ onOpenConversation, isChatOpen = false, onToggleChat }: HeaderProps) {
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
          ? "bg-white/90 dark:bg-[#090d14]/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/[0.08]"
          : "bg-white/95 dark:bg-[#090d14]/95 backdrop-blur-sm border-b border-transparent"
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
          <SwaffyLogo size="sm" theme="adaptive" />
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
                    ? "text-slate-900 bg-slate-900/[0.06] dark:text-white dark:bg-white/[0.06]"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-900/[0.04] dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.03]"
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

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Button type="button" onClick={handleStartConversation} className="group">
            <span>Start a Conversation</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          {onToggleChat && (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsMenuOpen(false)
                onToggleChat()
              }}
              title={isChatOpen ? "Close SWAFFY Agent" : "Open SWAFFY Agent"}
              aria-label={isChatOpen ? "Close SWAFFY Agent" : "Open SWAFFY Agent"}
              aria-expanded={isChatOpen}
              className={`relative h-[44px] px-3 gap-1.5 text-xs font-medium ${
                isChatOpen
                  ? "border-[#2563eb] bg-[#2563eb]/10 text-[#2563eb] dark:text-[#38bdf8]"
                  : ""
              }`}
            >
              {isChatOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <>
                  <span className="relative flex items-center">
                    <img
                      src="/swaffy-mark.png"
                      alt=""
                      width={20}
                      height={20}
                      className="w-5 h-5 rounded-full object-contain bg-white p-0.5"
                    />
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-white dark:ring-[#090d14]"
                      aria-hidden="true"
                    />
                  </span>
                  <span>Agent</span>
                </>
              )}
            </Button>
          )}
          <ThemeToggle />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[44px]"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/[0.98] dark:bg-[#06080c]/[0.98] backdrop-blur-2xl border-b border-slate-200 dark:border-white/10 px-4 py-5 max-h-[calc(100dvh-4rem)] overflow-y-auto">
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
                      ? "bg-slate-900/[0.06] text-slate-900 dark:bg-white/[0.07] dark:text-white"
                      : "text-slate-700 hover:bg-slate-900/[0.04] hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.04] dark:hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.href === "/solar-os" && (
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0284c7] dark:text-[#38bdf8]">
                      Product
                    </span>
                  )}
                </Link>
              )
            })}
            <div className="pt-3 mt-2 border-t border-slate-200 dark:border-white/[0.08]">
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
