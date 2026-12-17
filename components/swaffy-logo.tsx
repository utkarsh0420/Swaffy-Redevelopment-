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
      : theme === "light"
      ? "text-[#17185B]"
      : "text-foreground"

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none flex-shrink-0 ${className}`}>
      {variant === "full" && (
        <span
          className={`font-black tracking-[0.2em] sm:tracking-[0.26em] uppercase ${heights[size]} flex items-center text-base sm:text-xl lg:text-2xl font-sans transition-colors duration-300 ${textColor}`}
        >
          SWAFFY
        </span>
      )}

      {/* Official Swaffy Logo Mark */}
      <img
        src="/swaffy-mark.png"
        alt="Swaffy Logo Mark"
        width={56}
        height={56}
        decoding="async"
        className={`${heights[size]} w-auto aspect-square object-contain bg-white ${
          variant === "mark" ? "rounded-full p-0.5" : "rounded-md"
        } drop-shadow-[0_2px_12px_rgba(37,99,235,0.3)] transition-transform duration-300 group-hover:scale-105 flex-shrink-0`}
      />
    </div>
  )
}
