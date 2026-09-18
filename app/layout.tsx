import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Swaffy - Digital Marketing Agency | SEO, PPC & Social Media Experts",
  description:
    "Transform your digital presence with Swaffy. Expert digital marketing services including SEO, PPC, social media marketing, and web design. Get results that matter.",
  keywords: "digital marketing, SEO, PPC, social media marketing, web design, online marketing, digital agency",
  authors: [{ name: "Swaffy Digital Marketing Agency" }],
  creator: "Swaffy",
  publisher: "Swaffy",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swaffy.com",
    title: "Swaffy - Digital Marketing Agency",
    description: "Transform your digital presence with expert marketing services",
    siteName: "Swaffy",
  },
  twitter: {
    card: "summary_large_image",
    title: "Swaffy - Digital Marketing Agency",
    description: "Transform your digital presence with expert marketing services",
  },
  viewport: "width=device-width, initial-scale=1",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
