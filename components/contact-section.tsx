"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Calendar, Send, CheckCircle2, Clock, ArrowRight, Loader2, MessageSquare } from "lucide-react"

export function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    budget: "",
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
          subject: "New Client Project Inquiry - SWAFFY",
          ...formData,
        }),
      })

      const result = await res.json()
      if (result.success) {
        setSuccessMessage("Brief received successfully. Our senior team will review your requirements and respond within 24 hours.")
        setFormData({
          name: "",
          email: "",
          company: "",
          service: "",
          budget: "",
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
    <section id="contact" className="relative py-24 sm:py-32 bg-[#07090e] overflow-hidden border-t border-white/5">
      {/* Ambient Lighting */}
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#2563eb]/10 blur-[160px] rounded-full pointer-events-none -z-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#38bdf8]">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Initiate Engagement</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15] text-balance">
            Start a <span className="text-gradient-brand">Conversation.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed text-pretty">
            We partner with an intentionally selective roster of businesses each quarter to guarantee partner-level
            attention and maximum velocity. Submit your brief below or reserve a direct consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Cal.com */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Channel Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#0d111a] border border-white/10 space-y-5">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Direct Channels</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                Prefer direct communication? Connect directly with our leadership team without gatekeepers.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href="mailto:dnyan@swaffy.com"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#07090e] border border-white/5 hover:border-[#2563eb]/40 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="h-5 w-5 text-[#38bdf8]" />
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
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#07090e] border border-white/5 hover:border-[#2563eb]/40 transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="h-5 w-5 text-[#38bdf8]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Direct Phone / WhatsApp</div>
                    <div className="text-white font-semibold text-sm truncate group-hover:text-[#38bdf8] transition-colors">
                      +91 9421809738
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#07090e] border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-[#2563eb]/10 border border-[#2563eb]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="h-5 w-5 text-[#38bdf8]" />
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

            {/* Cal.com Scheduling Integration */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#0d111a] border border-[#2563eb]/30 shadow-xl">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-300">
                  Open For Client Consultation
                </span>
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-white mb-2 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#38bdf8]" />
                Schedule 30-Min Strategy Call
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 font-normal">
                Direct calendar access with our leadership team. We analyze your commercial requirements and outline a concrete action plan.
              </p>

              <Button
                className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-[#2563eb]/30 flex items-center justify-center gap-2 group transition-all cursor-pointer"
                onClick={() => window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")}
              >
                <span>Reserve Strategy Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right Column: Project Brief Form (Web3Forms Preserved) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl bg-[#0d111a] border border-white/10 shadow-2xl">
              <div className="mb-7">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Submit Project Brief</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 font-normal leading-relaxed">
                  Provide context regarding your product, existing acquisition channels, and target commercial objectives.
                </p>
              </div>

              {successMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400" />
                  <span>{successMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-300 text-sm">
                  {errorMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-slate-200 text-xs font-mono uppercase tracking-wider">
                      Your Full Name *
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                      className="bg-[#07090e] border-white/10 focus:border-[#2563eb] text-white rounded-xl h-11 px-4 placeholder:text-slate-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-slate-200 text-xs font-mono uppercase tracking-wider">
                      Business Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="rahul@company.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      className="bg-[#07090e] border-white/10 focus:border-[#2563eb] text-white rounded-xl h-11 px-4 placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <Label htmlFor="company" className="text-slate-200 text-xs font-mono uppercase tracking-wider">
                      Company / Website
                    </Label>
                    <Input
                      id="company"
                      type="text"
                      placeholder="e.g. Acme Health / acme.com"
                      value={formData.company}
                      onChange={(e) => handleChange("company", e.target.value)}
                      className="bg-[#07090e] border-white/10 focus:border-[#2563eb] text-white rounded-xl h-11 px-4 placeholder:text-slate-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="service" className="text-slate-200 text-xs font-mono uppercase tracking-wider">
                      Primary Service Requirement
                    </Label>
                    <Select value={formData.service} onValueChange={(value) => handleChange("service", value)}>
                      <SelectTrigger className="bg-[#07090e] border-white/10 focus:border-[#2563eb] text-white rounded-xl h-11 px-4">
                        <SelectValue placeholder="Select service area" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0d111a] border-white/10 text-white">
                        <SelectItem value="growth-strategy">Growth Strategy</SelectItem>
                        <SelectItem value="performance-marketing">Performance Marketing</SelectItem>
                        <SelectItem value="cro">Conversion Optimization (CRO)</SelectItem>
                        <SelectItem value="custom-web">Custom Web Development</SelectItem>
                        <SelectItem value="automation">Automation & Business Systems</SelectItem>
                        <SelectItem value="analytics">Analytics & Tracking</SelectItem>
                        <SelectItem value="full-system">Full Growth System (All)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="budget" className="text-slate-200 text-xs font-mono uppercase tracking-wider">
                    Target Budget / Scope
                  </Label>
                  <Select value={formData.budget} onValueChange={(value) => handleChange("budget", value)}>
                    <SelectTrigger className="bg-[#07090e] border-white/10 focus:border-[#2563eb] text-white rounded-xl h-11 px-4">
                      <SelectValue placeholder="Select engagement scope" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0d111a] border-white/10 text-white">
                      <SelectItem value="seed">Early Growth ($2,500 - $5,000 / month)</SelectItem>
                      <SelectItem value="growth">Scaling ($5,000 - $10,000 / month)</SelectItem>
                      <SelectItem value="scale">Enterprise ($10,000 - $25,000+ / month)</SelectItem>
                      <SelectItem value="custom-project">Custom One-Off Infrastructure Build</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-slate-200 text-xs font-mono uppercase tracking-wider">
                    Project Context & Objectives *
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Outline your current bottlenecks, target commercial goals, and timeline..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    required
                    rows={4}
                    className="bg-[#07090e] border-white/10 focus:border-[#2563eb] text-white rounded-xl p-4 placeholder:text-slate-500 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-sm sm:text-base py-3.5 h-auto rounded-xl shadow-lg shadow-[#2563eb]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Transmitting Project Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Transmit Project Brief</span>
                      <Send className="w-4 h-4 ml-1" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
