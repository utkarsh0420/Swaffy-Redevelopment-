"use client"

import React from "react"

interface SwaffyLogoProps {
  className?: string
  variant?: "full" | "mark"
  theme?: "light" | "dark" | "adaptive"
  size?: "sm" | "md" | "lg" | "xl"
}

export function SwaffyLogo({
  className = "",
  variant = "full",
  theme = "adaptive",
  size = "md",
}: SwaffyLogoProps) {
  const heights = {
    sm: "h-6 sm:h-7",
    md: "h-8 sm:h-9",
    lg: "h-10 sm:h-11",
    xl: "h-12 sm:h-14",
  }

  const textColor =
    theme === "dark"
      ? "text-white"
      : "text-[#0a0f1d]"

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none flex-shrink-0 ${className}`}>
      {variant === "full" && (
        <span
          className={`font-black tracking-[0.22em] sm:tracking-[0.26em] uppercase ${heights[size]} flex items-center text-lg sm:text-xl lg:text-2xl font-sans transition-colors duration-300 ${textColor}`}
        >
          SWAFFY
        </span>
      )}

      {/* Official Swaffy Dual-Swoosh 'S' Mark */}
      <svg
        viewBox="0 0 100 100"
        className={`${heights[size]} w-auto aspect-square drop-shadow-[0_2px_8px_rgba(29,108,251,0.2)] transition-transform duration-300 group-hover:scale-105 flex-shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Swaffy Logo Mark"
      >
        <defs>
          <linearGradient id="swaffyBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="swaffyLowerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>

        {/* Top/Left Azure Swoosh */}
        <path
          d="M 10 65 C 10 38 28 14 48 10 C 36 28 35 48 46 62 C 41 68 33 70 26 69 C 18 68 13 65 10 65 Z"
          fill="url(#swaffyBlueGrad)"
        />
        {/* Bottom/Right Royal Blue Swoosh */}
        <path
          d="M 90 35 C 90 62 72 86 52 90 C 64 72 65 52 54 38 C 59 32 67 30 74 31 C 82 32 87 35 90 35 Z"
          fill="url(#swaffyLowerGrad)"
        />
      </svg>
    </div>
  )
}
