import type React from "react"
import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteShell } from "@/components/site-shell"
import { SWAFFY_CONTACT } from "@/lib/swaffy-data"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(SWAFFY_CONTACT.siteUrl),
  title: {
    default: "SWAFFY — Technology-Driven Growth, Systems & Software Company",
    template: "%s | SWAFFY",
  },
  description:
    "SWAFFY combines customer acquisition, sales automation, CRM infrastructure, and custom software development to build the systems behind sustainable business growth. Creators of Swaffy Solar OS.",
  keywords: [
    "Digital Growth Agency",
    "Performance Marketing Agency",
    "Website Development",
    "Business Automation",
    "AI Automation Solutions",
    "CRM Development",
    "Custom Software Development",
    "Solar Business Management Software",
    "Solar CRM",
    "Solar Lead Management Software",
  ],
  authors: [{ name: "SWAFFY", url: SWAFFY_CONTACT.siteUrl }],
  creator: "SWAFFY",
  publisher: "SWAFFY",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SWAFFY_CONTACT.siteUrl,
    title: "SWAFFY — Technology-Driven Growth, Systems & Software Company",
    description:
      "From customer acquisition to intelligent automation and custom technology, Swaffy helps businesses build, operate and scale with confidence.",
    siteName: "SWAFFY",
  },
  twitter: {
    card: "summary_large_image",
    title: "SWAFFY — Technology-Driven Growth, Systems & Software Company",
    description:
      "We don't just help businesses get attention. We build the systems that turn attention into growth.",
  },
  icons: {
    icon: "/swaffy-mark.png",
    apple: "/swaffy-mark.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#090d14",
  width: "device-width",
  initialScale: 1,
}

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SWAFFY",
  url: SWAFFY_CONTACT.siteUrl,
  email: SWAFFY_CONTACT.email,
  telephone: SWAFFY_CONTACT.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  description:
    "Technology-driven growth and digital solutions company building customer acquisition engines, CRM & automation infrastructure, custom software, and Swaffy Solar OS.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`font-sans ${GeistSans.variable} ${GeistMono.variable} bg-background text-foreground antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Suspense
            fallback={
              <div className="min-h-screen bg-background text-muted-foreground flex items-center justify-center text-xs font-mono">
                Loading SWAFFY...
              </div>
            }
          >
            <SiteShell>{children}</SiteShell>
          </Suspense>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
