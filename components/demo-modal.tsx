"use client"

import React, { useState } from "react"
import { X, Calendar, Send, CheckCircle2, ShieldCheck, Zap, ArrowRight, Loader2 } from "lucide-react"

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    monthlyAdSpend: "₹25k - ₹50k / mo",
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
          subject: "14-Day Pilot Demo Application - SWAFFY",
          ...formData,
        }),
      })

      const result = await res.json()
      if (result.success) {
        setSuccess(true)
      } else {
        setError("Failed to transmit application. Please book directly on Cal.com.")
      }
    } catch (err) {
      setError("Network issue. Please book directly on Cal.com.")
    } finally {
      setLoading(false)
    }
  }

  const openCalDirect = () => {
    window.open("https://cal.com/swaffyteam/30min?overlayCalendar=true", "_blank")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl p-6 sm:p-8 rounded-3xl bg-[#111827] border border-[#1f2937] shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#1f2937] text-gray-400 hover:text-white hover:bg-[#374151] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-emerald-500/15 blur-3xl pointer-events-none" />

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">Application Received</h3>
            <p className="text-sm text-gray-300 max-w-sm mx-auto leading-relaxed">
              Our acquisition architecture team has received your details. We will contact you on WhatsApp within 15 seconds to confirm your pilot slot.
            </p>
            <div className="pt-4">
              <button
                onClick={openCalDirect}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wide glow-emerald"
              >
                <span>Also Reserve Direct Calendar Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-2">
                <Zap className="w-3.5 h-3.5" />
                <span>14-DAY RISK-FREE PILOT</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Schedule a 15-Minute Pipeline Demo
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-normal">
                Direct calendar access with Dnyaneshwar Patil. We demonstrate live interactive estimator funnels and audit your acquisition architecture.
              </p>
            </div>

            {/* Direct Instant Cal.com Option */}
            <div className="p-4 rounded-2xl bg-[#0b0f17] border border-emerald-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>Immediate Calendar Confirmation</span>
                </div>
                <div className="text-[11px] text-gray-400">Skip the form and pick a 15-min slot directly</div>
              </div>
              <button
                type="button"
                onClick={openCalDirect}
                className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs whitespace-nowrap glow-emerald transition-all"
              >
                Open Cal.com &gt;
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="border-t border-[#1f2937] w-full" />
              <span className="bg-[#111827] px-3 text-[10px] uppercase font-mono text-gray-400 whitespace-nowrap">
                Or Submit Inbound Brief
              </span>
              <div className="border-t border-[#1f2937] w-full" />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/40 text-red-300 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0f17] border border-[#1f2937] focus:border-emerald-400 focus:outline-none text-white text-xs"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0f17] border border-[#1f2937] focus:border-emerald-400 focus:outline-none text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1">
                    WhatsApp Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0f17] border border-[#1f2937] focus:border-emerald-400 focus:outline-none text-white text-xs"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1">
                    Current Monthly Ad Spend
                  </label>
                  <select
                    value={formData.monthlyAdSpend}
                    onChange={(e) => setFormData({ ...formData, monthlyAdSpend: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0f17] border border-[#1f2937] focus:border-emerald-400 focus:outline-none text-white text-xs"
                  >
                    <option value="Under ₹25k / mo">Under ₹25,000 / mo</option>
                    <option value="₹25k - ₹50k / mo">₹25,000 - ₹50,000 / mo</option>
                    <option value="₹50k - ₹1.5L / mo">₹50,000 - ₹1,50,000 / mo</option>
                    <option value="₹1.5L+ / mo">Over ₹1,50,000 / mo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-1">
                  Product / Website URL & Core Bottleneck
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. acme-solar.in - Our lead ads get clicks but forms convert poorly..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0b0f17] border border-[#1f2937] focus:border-emerald-400 focus:outline-none text-white text-xs resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs uppercase tracking-wider glow-emerald transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Transmitting Application...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Pilot Application</span>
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
