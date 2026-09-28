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
    <main className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-[#2563eb] selection:text-white">
      <Header />

      {/* Hero Section */}
      <section className="pt-36 sm:pt-44 pb-16 sm:pb-20 bg-[#07090e] border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#2563eb]/10 blur-[180px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Initiate Engagement</span>
            </div>

            {/* Exact Headline Requirement */}
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Let's Build Something <br />
              <span className="text-gradient-brand">That Matters.</span>
            </h1>

            {/* Exact Supporting Copy Requirement */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Tell us about your business, project or growth challenge.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="py-20 sm:py-28 bg-[#07090e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left Column: Direct Coordinates & Instant Calendar Booking */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct Channels */}
              <div className="p-7 sm:p-8 rounded-3xl bg-[#0d111a] border border-white/10 space-y-5">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Direct Channels
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Connect with our leadership team without administrative gatekeepers.
                </p>

                <div className="space-y-3 pt-1">
                  <a
                    href="mailto:dnyan@swaffy.com"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#07090e] border border-white/5 hover:border-[#2563eb]/40 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 text-[#38bdf8] group-hover:scale-105 transition-transform">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Executive Inbox</div>
                      <div className="text-white font-semibold text-sm truncate group-hover:text-[#38bdf8] transition-colors">
                        dnyan@swaffy.com
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+919421809738"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#07090e] border border-white/5 hover:border-[#2563eb]/40 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 text-[#38bdf8] group-hover:scale-105 transition-transform">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Direct Hotline / WhatsApp</div>
                      <div className="text-white font-semibold text-sm truncate group-hover:text-[#38bdf8] transition-colors">
                        +91 9421809738
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#07090e] border border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 text-[#38bdf8] mt-0.5">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Agency Studio</div>
                      <div className="text-white font-semibold text-sm">
                        Pune, Maharashtra, India
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Cal.com Booking Card */}
              <div className="p-7 sm:p-8 rounded-3xl bg-[#0d111a] border border-[#2563eb]/30 shadow-xl space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
                    Live Strategy Windows Available
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-[#38bdf8]" />
                  Schedule a 30-Min Strategy Call
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  Reserve a direct video consultation to assess your digital system, acquisition strategy, or custom web architecture.
                </p>

                <button
                  onClick={() => window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#2563eb]/20 transition-all cursor-pointer group"
                >
                  <span>Open Calendar on Cal.com</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Column: Clean, Single-Step Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-[#0d111a] border border-white/10 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Project Enquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Fill out the brief below and we will get back to you with initial thoughts and next steps.
                  </p>
                </div>

                {successMessage && (
                  <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
                    <span>{successMessage}</span>
                  </div>
                )}

                {errorMessage && (
                  <div className="p-4 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm">
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-[#07090e] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                        Company / Website
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => handleChange("company", e.target.value)}
                        placeholder="Company name or URL"
                        className="w-full bg-[#07090e] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-[#07090e] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#07090e] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                      />
                    </div>
                  </div>

                  {/* What do you need help with? */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                      What do you need help with? *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                      className="w-full bg-[#07090e] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:border-[#2563eb] outline-none"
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
                    <label className="text-xs font-mono uppercase tracking-wider text-slate-300">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your business, current bottlenecks, and target goals..."
                      className="w-full bg-[#07090e] border border-white/10 rounded-xl p-4 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none resize-none"
                    />
                  </div>

                  {/* Submit Button (Exact requested label: Send Enquiry →) */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 flex items-center justify-center gap-2 cursor-pointer transition-all duration-200"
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
