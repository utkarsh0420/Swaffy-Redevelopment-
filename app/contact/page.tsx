"use client"

import React, { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Mail, Phone, MapPin, Calendar, Send, CheckCircle2, ArrowRight, Loader2, Sparkles } from "lucide-react"

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Growth & Technology System",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setSuccessMessage(null)
    setErrorMessage(null)

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "53629de3-2da0-4a04-b4fa-bea10777e428",
          subject: "New Client Enquiry - SWAFFY",
          ...formData,
        }),
      })

      const result = await res.json()
      if (result.success) {
        setSuccessMessage("Enquiry received successfully. Our leadership team will review your project and respond within 24 hours.")
        setFormData({
          name: "",
          company: "",
          email: "",
          phone: "",
          service: "Growth & Technology System",
          message: "",
        })
      } else {
        setErrorMessage("Transmission could not be completed. Please try again or email us directly at dnyan@swaffy.com.")
      }
    } catch (error) {
      console.error("Error:", error)
      setErrorMessage("Network error occurred. Please verify your connection or email dnyan@swaffy.com.")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <main className="min-h-screen bg-white text-gray-900 selection:bg-blue-600 selection:text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-36 sm:pt-44 lg:pt-48 pb-16 sm:pb-20 bg-white border-b border-gray-100 overflow-hidden">
        {/* Background Soft Organic Radial Orbs and Concentric Rings */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[20%] -left-[140px] sm:-left-[80px] w-[550px] sm:w-[650px] h-[550px] sm:h-[650px]">
            <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(219,234,254,0.75)_0%,rgba(239,246,255,0.4)_45%,rgba(255,255,255,0)_72%)] blur-2xl opacity-90" />
            <div className="absolute inset-6 rounded-full border border-blue-200/35 pointer-events-none" />
            <div className="absolute inset-20 rounded-full border border-blue-100/30 pointer-events-none" />
          </div>
          <div className="absolute -top-[100px] -right-[100px] w-[600px] sm:w-[750px] h-[600px] sm:h-[750px]">
            <div className="w-full h-full rounded-full bg-[radial-gradient(circle_at_center,rgba(219,234,254,0.7)_0%,rgba(239,246,255,0.35)_45%,rgba(255,255,255,0)_70%)] blur-3xl opacity-85" />
            <div className="absolute inset-2 rounded-full border border-blue-200/35 pointer-events-none" />
            <div className="absolute -inset-10 rounded-full border border-blue-100/30 pointer-events-none" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f0f6ff] border border-[#bfdbfe]/80 text-xs sm:text-[13px] font-semibold tracking-wider text-[#1d6cfb] shadow-xs">
              <span className="text-[#1d6cfb] text-base leading-none">•</span>
              <span>INITIATE ENGAGEMENT</span>
            </div>

            {/* Exact Headline Requirement */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0a0f1d] tracking-[-0.03em] leading-[1.12]">
              Let's Build Something <br />
              <span className="text-[#1d6cfb]">That Matters.</span>
            </h1>

            {/* Exact Supporting Copy Requirement */}
            <p className="text-base sm:text-lg text-gray-500 font-normal leading-relaxed">
              Tell us about your business, project or growth challenge.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="py-20 sm:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left Column: Direct Coordinates & Instant Calendar Booking */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct Channels */}
              <div className="p-7 sm:p-8 rounded-3xl bg-white border border-gray-200 space-y-5">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                  Direct Channels
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  Connect with our leadership team without administrative gatekeepers.
                </p>

                <div className="space-y-3 pt-1">
                  <a
                    href="mailto:dnyan@swaffy.com"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 group-hover:scale-105 transition-transform">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Executive Inbox</div>
                      <div className="text-gray-900 font-semibold text-sm truncate group-hover:text-blue-600 transition-colors">
                        dnyan@swaffy.com
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+919421809738"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 group-hover:scale-105 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Direct Hotline / WhatsApp</div>
                      <div className="text-gray-900 font-semibold text-sm truncate group-hover:text-blue-600 transition-colors">
                        +91 9421809738
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 mt-0.5">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Agency Studio</div>
                      <div className="text-gray-900 font-semibold text-sm">
                        Pune, Maharashtra, India
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Cal.com Booking Card */}
              <div className="p-7 sm:p-8 rounded-3xl bg-white border border-blue-200 shadow-xl space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-gray-600">
                    Live Strategy Windows Available
                  </span>
                </div>

                <h4 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  Schedule a 30-Min Strategy Call
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                  Reserve a direct video consultation to assess your digital system, acquisition strategy, or custom web architecture.
                </p>

                <button
                  onClick={() => window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#1d6cfb] hover:bg-[#1557d0] text-white font-medium text-xs sm:text-sm tracking-normal shadow-md shadow-blue-500/25 transition-all duration-200 hover:scale-[1.01] cursor-pointer group"
                >
                  <span>Open Calendar on Cal.com</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Column: Clean, Single-Step Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-white border border-gray-200 shadow-xl space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 tracking-tight">
                    Project Enquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                    Fill out the brief below and we will get back to you with initial thoughts and next steps.
                  </p>
                </div>

                {successMessage && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-600" />
                    <span>{successMessage}</span>
                  </div>
                )}

                {errorMessage && (
                  <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-gray-600">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-gray-600">
                        Company / Website
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        placeholder="Company name or URL"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 outline-none"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-gray-600">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-gray-600">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 outline-none"
                      />
                    </div>
                  </div>

                  {/* What do you need help with? */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-600">
                      What do you need help with? *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-gray-900 focus:border-blue-600 outline-none"
                    >
                      <option value="Growth & Technology System">Full Growth & Technology System</option>
                      <option value="Custom Web Development">Custom Web Development & Web Apps</option>
                      <option value="Performance Marketing">Performance Marketing & Paid Acquisition</option>
                      <option value="Conversion Optimization">Conversion Rate Optimization (CRO)</option>
                      <option value="Automation & CRM">Automation & CRM Workflows</option>
                      <option value="Growth Strategy">Growth Strategy & Positioning</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-gray-600">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your business, current bottlenecks, and target goals..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-600 outline-none resize-none"
                    />
                  </div>

                  {/* Submit Button (Exact requested label: Send Enquiry →) */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-full bg-[#1d6cfb] hover:bg-[#1557d0] text-white font-medium text-sm tracking-normal shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:scale-[1.01]"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Enquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
