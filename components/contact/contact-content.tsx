"use client"

import React, { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Send,
  CheckCircle2,
  ArrowRight,
  Loader2,
  MessageSquare,
} from "lucide-react"
import { ALL_ENQUIRY_SERVICES, SWAFFY_CONTACT } from "@/lib/swaffy-data"

export function ContactContent() {
  const searchParams = useSearchParams()
  const preselectedService = searchParams.get("service")

  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: ALL_ENQUIRY_SERVICES[0] as string,
    message: "",
  })

  useEffect(() => {
    if (
      preselectedService &&
      ALL_ENQUIRY_SERVICES.includes(preselectedService as (typeof ALL_ENQUIRY_SERVICES)[number])
    ) {
      setFormData((prev) => ({ ...prev, service: preselectedService }))
    }
  }, [preselectedService])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setSuccessMessage(null)
    setErrorMessage(null)

    try {
      const res = await fetch(SWAFFY_CONTACT.web3formsUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: SWAFFY_CONTACT.web3formsAccessKey,
          subject: `New Enquiry — ${formData.service} | SWAFFY`,
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        }),
      })

      const result = await res.json()
      if (result.success) {
        setSuccessMessage(
          "Your enquiry has been received. Our team will review your project details and follow up directly."
        )
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          service: ALL_ENQUIRY_SERVICES[0],
          message: "",
        })
      } else {
        setErrorMessage(
          `Transmission could not be completed. Please try again or email ${SWAFFY_CONTACT.email}.`
        )
      }
    } catch {
      setErrorMessage(
        `Network error occurred. Please check your connection or email ${SWAFFY_CONTACT.email}.`
      )
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <main id="main-content" className="bg-slate-50 dark:bg-[#06080c]">
      {/* Hero */}
      <section className="pt-28 sm:pt-36 pb-14 sm:pb-16 border-b border-slate-200 dark:border-white/[0.08] bg-architectural-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
              Contact Swaffy
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.08]">
              Let&apos;s talk about what you&apos;re building.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Whether you&apos;re looking to grow your business, automate operations or develop a
              custom technology solution, we&apos;d like to understand your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Verified Direct Channels */}
            <div className="lg:col-span-5 space-y-5">
              <div className="surface-panel rounded-2xl p-5 sm:p-7 space-y-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Direct Contact</h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Reach our team directly via email, phone, WhatsApp, or schedule a calendar window.
                </p>

                <div className="space-y-2.5 pt-1">
                  <a
                    href={`mailto:${SWAFFY_CONTACT.email}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 dark:bg-[#090d14] border border-slate-200 dark:border-white/[0.12] hover:border-sky-500/50 dark:hover:border-[#38bdf8]/50 transition-colors group min-w-0 overflow-hidden"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 dark:bg-[#2563eb]/15 border border-blue-500/25 dark:border-[#2563eb]/30 flex items-center justify-center text-sky-600 dark:text-[#38bdf8] flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-sky-600 dark:group-hover:text-[#38bdf8] transition-colors">
                        {SWAFFY_CONTACT.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={SWAFFY_CONTACT.phoneHref}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 dark:bg-[#090d14] border border-slate-200 dark:border-white/[0.12] hover:border-sky-500/50 dark:hover:border-[#38bdf8]/50 transition-colors group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-500/10 dark:bg-[#2563eb]/15 border border-blue-500/25 dark:border-[#2563eb]/30 flex items-center justify-center text-sky-600 dark:text-[#38bdf8] flex-shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Phone
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-sky-600 dark:group-hover:text-[#38bdf8] transition-colors">
                        {SWAFFY_CONTACT.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={SWAFFY_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 dark:bg-[#090d14] border border-slate-200 dark:border-white/[0.12] hover:border-emerald-500/45 transition-colors group min-w-0 overflow-hidden"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 flex-shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        WhatsApp
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                        Message on WhatsApp ({SWAFFY_CONTACT.phoneDisplay})
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 dark:bg-[#090d14] border border-slate-200 dark:border-white/[0.12]">
                    <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center text-sky-600 dark:text-[#38bdf8] flex-shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Location
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {SWAFFY_CONTACT.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cal.com Booking Card */}
              <div className="surface-panel rounded-2xl p-5 sm:p-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-sky-600 dark:text-[#38bdf8]">
                  <Calendar className="w-4 h-4" />
                  <span>Direct Calendar</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Schedule a 30-Minute Call</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Book a dedicated call to review your acquisition funnel, automation goals, custom
                  software scope, or Swaffy Solar OS.
                </p>
                <a
                  href={SWAFFY_CONTACT.calUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs sm:text-sm font-semibold transition-colors group"
                >
                  <span>Open Cal.com Scheduling</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right: Enquiry Form (Preserved Web3Forms Integration) */}
            <div className="lg:col-span-7">
              <div className="surface-panel rounded-2xl p-5 sm:p-9 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Project Enquiry</h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Share what you are looking to build and we will respond with clear next steps.
                  </p>
                </div>

                {successMessage && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-sm flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                    <span>{successMessage}</span>
                  </div>
                )}

                {errorMessage && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-sm"
                  >
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="text-[11px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-company"
                        className="text-[11px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        Company
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        placeholder="Company name or website"
                        className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="text-[11px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="text-[11px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-service"
                      className="text-[11px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300"
                    >
                      Service Required *
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                      className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-4 py-3 text-base sm:text-sm text-slate-900 dark:text-white focus:border-[#2563eb] outline-none"
                    >
                      {ALL_ENQUIRY_SERVICES.map((svc) => (
                        <option key={svc} value={svc}>
                          {svc}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="text-[11px] font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your business, current bottlenecks, or what you want to build..."
                      className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg p-4 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 px-6 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white font-semibold text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
