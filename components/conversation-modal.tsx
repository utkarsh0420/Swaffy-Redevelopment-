"use client"

import React, { useState } from "react"
import { X, Calendar, Send, CheckCircle2, ShieldCheck, ArrowRight, Loader2, Sparkles } from "lucide-react"

interface ConversationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ConversationModal({ isOpen, onClose }: ConversationModalProps) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "14-Day Growth Pilot",
    notes: "",
  })

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "53629de3-2da0-4a04-b4fa-bea10777e428",
          subject: "SWAFFY 14-Day Pilot Application",
          ...formData,
        }),
      })

      const result = await res.json()
      if (result.success) {
        setSuccess(true)
      } else {
        setError("Failed to transmit request. Please schedule directly via Cal.com.")
      }
    } catch (err) {
      setError("Network issue. Please schedule directly via Cal.com.")
    } finally {
      setLoading(false)
    }
  }

  const openCalDirect = () => {
    window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl rounded-3xl bg-[#0d111a] border border-white/10 p-6 sm:p-8 shadow-2xl text-left overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Ambient Radial */}
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#2563eb]/10 blur-[100px] rounded-full pointer-events-none -z-10" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              14-Day Pilot Request Received
            </h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Our leadership team will review your business details and reach out within 24 hours to schedule our initial diagnostic conversation.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono tracking-wider uppercase transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-[#38bdf8] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>THE SWAFFY 14-DAY PILOT</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Start Your 14-Day Pilot.
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Connect directly with SWAFFY leadership to map out your highest-impact opportunity and begin our focused 14-day engagement.
              </p>
            </div>

            {/* Direct Booking Fast Path */}
            <div className="p-4 rounded-2xl bg-[#07090e] border border-[#2563eb]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#38bdf8]" />
                  <span>Immediate Calendar Access</span>
                </div>
                <div className="text-[11px] text-slate-400">
                  Select a live 30-min strategy window directly on Cal.com
                </div>
              </div>
              <button
                onClick={openCalDirect}
                className="px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-md shadow-[#2563eb]/20 cursor-pointer flex-shrink-0"
              >
                <span>Open Calendar</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-white/5 w-full" />
              <span className="bg-[#0d111a] px-3 text-[10px] font-mono uppercase tracking-wider text-slate-400 absolute">
                Or submit a pilot brief
              </span>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-slate-300 uppercase">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Rahul Sharma"
                    className="w-full bg-[#07090e] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-slate-300 uppercase">Business Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rahul@company.com"
                    className="w-full bg-[#07090e] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-slate-300 uppercase">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#07090e] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-slate-300 uppercase">Company / Website</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="acme.com"
                    className="w-full bg-[#07090e] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-slate-300 uppercase">Current Business Bottlenecks & Goals</label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Outline the current challenge you want to address in the 14-day pilot..."
                  className="w-full bg-[#07090e] border border-white/10 rounded-xl p-3 text-xs text-white placeholder:text-slate-500 focus:border-[#2563eb] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-[#2563eb]/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Application...</span>
                  </>
                ) : (
                  <>
                    <span>Submit 14-Day Pilot Request</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
