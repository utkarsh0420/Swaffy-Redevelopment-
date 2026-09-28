import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SWAFFY — Growth & Technology Agency | Digital Systems That Move Businesses Forward",
  description:
    "SWAFFY combines growth strategy, performance marketing, and custom web development to help ambitious businesses attract attention, convert demand, and build digital experiences that actually move the business forward.",
  keywords:
    "Growth Agency, Digital Growth, Performance Marketing, Custom Web Development, Web Development Agency, Digital Strategy, Conversion Optimization, Business Automation, React Next.js Engineering, Analytics & Tracking",
  authors: [{ name: "Dnyaneshwar Patil", url: "https://swaffy.com" }],
  creator: "SWAFFY",
  publisher: "SWAFFY",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swaffy.com",
    title: "SWAFFY — Growth & Technology Agency",
    description:
      "We combine growth strategy, performance marketing, and custom technology to build digital systems that move businesses forward.",
    siteName: "SWAFFY",
  },
  twitter: {
    card: "summary_large_image",
    title: "SWAFFY — Growth & Technology Agency",
    description:
      "We combine growth strategy, performance marketing, and custom technology to build digital systems that move businesses forward.",
  },
  icons: {
    icon: "/swaffy-logo.svg",
    apple: "/swaffy-logo.png",
  },
}

export const viewport = {
  themeColor: "#07090e",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} bg-[#07090e] text-slate-100 antialiased`}>
        <Suspense fallback={<div className="min-h-screen bg-[#07090e] text-slate-400 p-8">Loading SWAFFY...</div>}>
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
