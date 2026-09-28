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
          ? "py-3.5 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm"
          : "py-5 sm:py-6 bg-white/80 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
            aria-label="SWAFFY Home"
          >
            <SwaffyLogo size="md" theme="light" />
          </Link>

          <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium tracking-wide transition-colors relative py-1 ${
                    isActive ? "text-gray-900 font-semibold" : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-gray-900 rounded-full" />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center">
            <button
              onClick={handleStartConversation}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-gray-50 border border-gray-200/90 hover:border-gray-300 text-gray-900 text-sm font-medium tracking-normal shadow-sm hover:shadow transition-all duration-200 cursor-pointer group"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-3.5 h-3.5 text-gray-700 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl bg-gray-100 text-gray-600 hover:text-gray-900 focus:outline-none"
              aria-label="Toggle navigation"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[62px] bg-white/98 backdrop-blur-2xl border-b border-gray-100 p-6 shadow-lg animate-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-wider text-blue-600 pb-1 border-b border-gray-100">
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
                    isActive ? "text-blue-600 font-bold" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="pt-3">
              <button
                onClick={handleStartConversation}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm tracking-wide shadow-lg transition-all cursor-pointer"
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
