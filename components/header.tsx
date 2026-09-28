"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, Menu, X } from "lucide-react"
import { SwaffyLogo } from "@/components/swaffy-logo"

interface HeaderProps {
  onOpenConversation?: () => void
}

export function Header({ onOpenConversation }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ]

  const handleStartConversation = () => {
    if (onOpenConversation) {
      onOpenConversation()
    } else {
      window.location.href = "/contact"
    }
    setIsMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3.5 bg-[#07090e]/90 backdrop-blur-xl border-b border-white/5 shadow-2xl"
          : "py-5 sm:py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* SWAFFY Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
            aria-label="SWAFFY Home"
          >
            <SwaffyLogo size="md" theme="dark" />
          </Link>

          {/* Desktop 5-Link Navigation */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs lg:text-[13px] font-medium tracking-wide transition-colors relative py-1 ${
                    isActive ? "text-white font-semibold" : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#38bdf8] rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={handleStartConversation}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 hover:border-white text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-black group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle navigation"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[62px] bg-[#07090e]/98 backdrop-blur-2xl border-b border-white/10 p-6 shadow-2xl animate-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#38bdf8] pb-1 border-b border-white/5">
              // Navigation
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-left text-base font-medium py-1 transition-colors ${
                    isActive ? "text-[#38bdf8] font-bold" : "text-slate-200 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="pt-3">
              <button
                onClick={handleStartConversation}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm tracking-wide shadow-lg transition-all cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
