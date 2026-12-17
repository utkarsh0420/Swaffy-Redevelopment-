"use client"

import React, { useState, useEffect } from "react"
import { X, Calendar, Send, CheckCircle2, ArrowRight, Loader2, MessageSquare } from "lucide-react"
import { ALL_ENQUIRY_SERVICES, SWAFFY_CONTACT } from "@/lib/swaffy-data"

interface ConversationModalProps {
  isOpen: boolean
  onClose: () => void
  initialService?: string
  heading?: string
  subheading?: string
  subject?: string
}

export function ConversationModal({
  isOpen,
  onClose,
  initialService,
  heading,
  subheading,
  subject,
}: ConversationModalProps) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: initialService || ALL_ENQUIRY_SERVICES[0],
    notes: "",
  })

  useEffect(() => {
    if (isOpen) {
      setSuccess(false)
      setError(null)
      setFormData((prev) => ({
        ...prev,
        service: initialService || ALL_ENQUIRY_SERVICES[0],
      }))
    }
  }, [isOpen, initialService])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const res = await fetch(SWAFFY_CONTACT.web3formsUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: SWAFFY_CONTACT.web3formsAccessKey,
          subject: subject || `New SWAFFY Enquiry — ${formData.service}`,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.service,
          message: formData.notes,
        }),
      })

      const result = await res.json()
      if (result.success) {
        setSuccess(true)
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: initialService || ALL_ENQUIRY_SERVICES[0],
          notes: "",
        })
      } else {
        setError(
          `Unable to submit right now. Please book directly on Cal.com or email ${SWAFFY_CONTACT.email}.`
        )
      }
    } catch {
      setError(
        `Network error. Please book directly on Cal.com or email ${SWAFFY_CONTACT.email}.`
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 dark:bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="conversation-modal-title"
      onClick={onClose}
    >
      <div className="min-h-full flex items-center justify-center p-3 sm:p-6">
        <div
          className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-[#0b0f17] border border-slate-200 dark:border-white/12 p-5 sm:p-8 shadow-2xl text-left my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.1] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Close enquiry dialog"
          >
            <X className="w-4 h-4" />
          </button>

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 id="conversation-modal-title" className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Enquiry Received
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you. Our team has received your project details and will review them before responding via email or phone.
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <a
                href={SWAFFY_CONTACT.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule a Call</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-slate-900 dark:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="pr-8">
              <div className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8] mb-1.5">
                Start a Conversation
              </div>
              <h3 id="conversation-modal-title" className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                {heading || "Tell us what you are building."}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                {subheading ||
                  "Share your business goals, bottlenecks, or software requirements and our team will respond directly."}
              </p>
            </div>

            {/* Direct Fast Paths: Cal.com & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={SWAFFY_CONTACT.calUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 hover:border-[#2563eb]/50 transition-colors group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Calendar className="w-4 h-4 text-sky-600 dark:text-[#38bdf8] flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">Book Strategy Call</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">30-min Cal.com window</div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </a>

              <a
                href={SWAFFY_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 hover:border-emerald-500/40 transition-colors group"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">Chat on WhatsApp</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{SWAFFY_CONTACT.phoneDisplay}</div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </a>
            </div>

            <div className="relative flex items-center justify-center py-1">
              <div className="border-t border-slate-200 dark:border-white/[0.08] w-full" />
              <span className="bg-white dark:bg-[#0b0f17] px-3 text-[10px] font-mono uppercase tracking-wider text-slate-500 absolute">
                Or send a brief
              </span>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-300 text-xs">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label htmlFor="modal-name" className="text-[11px] font-mono text-slate-700 dark:text-slate-300 uppercase">
                    Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-3.5 py-2.5 text-base sm:text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="modal-company" className="text-[11px] font-mono text-slate-700 dark:text-slate-300 uppercase">
                    Company / Website
                  </label>
                  <input
                    id="modal-company"
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Company name or URL"
                    className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-3.5 py-2.5 text-base sm:text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label htmlFor="modal-email" className="text-[11px] font-mono text-slate-700 dark:text-slate-300 uppercase">
                    Business Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-3.5 py-2.5 text-base sm:text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="modal-phone" className="text-[11px] font-mono text-slate-700 dark:text-slate-300 uppercase">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-3.5 py-2.5 text-base sm:text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="modal-service" className="text-[11px] font-mono text-slate-700 dark:text-slate-300 uppercase">
                  Area of Interest *
                </label>
                <select
                  id="modal-service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg px-3.5 py-2.5 text-base sm:text-xs text-slate-900 dark:text-white focus:border-[#2563eb] outline-none"
                >
                  {ALL_ENQUIRY_SERVICES.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="modal-notes" className="text-[11px] font-mono text-slate-700 dark:text-slate-300 uppercase">
                  Project Details *
                </label>
                <textarea
                  id="modal-notes"
                  required
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Describe what you want to build, automate, or grow..."
                  className="w-full bg-slate-50 dark:bg-[#06080c] border border-slate-200 dark:border-white/10 rounded-lg p-3 text-base sm:text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#2563eb] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-60 text-white font-semibold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Enquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Send Enquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        )}
        </div>
      </div>
    </div>
  )
}
