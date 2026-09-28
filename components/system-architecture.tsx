"use client"

import React, { useState } from "react"
import { Calculator, Zap, Server, Sliders, CheckCircle2, ArrowRight, MessageSquare, PhoneCall, ShieldCheck, Activity, Send } from "lucide-react"

export function SystemArchitecture() {
  // Step 1: Interactive Solar / Commercial Bill & Subsidy Estimator
  const [monthlyBill, setMonthlyBill] = useState<number>(6500)
  const [propertyType, setPropertyType] = useState<"residential" | "commercial">("residential")

  // Dynamic calculations
  const recommendedKw = Math.max(1, Math.round((monthlyBill / 1200) * 10) / 10)
  const subsidyAmount = propertyType === "residential" 
    ? (recommendedKw <= 2 ? 60000 : 78000) 
    : 0
  const annualSavings = Math.round(monthlyBill * 12 * 0.88)
  const lifetimeSavings = Math.round(annualSavings * 25 - (recommendedKw * 55000 - subsidyAmount))

  // Step 2: Interactive Webhook Simulator
  const [testLeadNumber, setTestLeadNumber] = useState("+91 98XXX XXXXX")
  const [simulating, setSimulating] = useState(false)
  const [simulatedComplete, setSimulatedComplete] = useState(false)

  const handleSimulateWebhook = () => {
    setSimulating(true)
    setSimulatedComplete(false)
    setTimeout(() => {
      setSimulating(false)
      setSimulatedComplete(true)
    }, 1200)
  }

  return (
    <section id="architecture" className="relative py-24 sm:py-32 bg-[#0b0f17] border-t border-[#1f2937]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Core System Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            How The SWAFFY Engine{" "}
            <span className="text-gradient-emerald">Eliminates Drop-Off In 3 Steps.</span>
          </h2>

          <p className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed">
            We replace passive forms with active computational engagement, instant webhook routing, and direct cloud telemetry.
            Every component is engineered to convert ad traffic into booked consultations.
          </p>
        </div>

        {/* 3 Interactive Feature Cards */}
        <div className="space-y-8 lg:space-y-10">
          {/* STEP 1: Custom Interactive Estimators */}
          <div className="executive-card p-6 sm:p-10 rounded-3xl border border-[#1f2937] hover:border-emerald-500/40 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                  STEP 01 // FRONTEND ENGAGEMENT
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Custom Interactive Estimators
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
                  Instead of intimidating users with contact forms, we build lightweight Next.js calculators with dynamic sliders.
                  Prospects immediately discover their exact bill savings and government subsidies, unlocking 3.8x higher completion rates.
                </p>

                <ul className="space-y-2 pt-2 text-xs sm:text-sm text-gray-300 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Real-time dynamic calculations on mobile with zero lag</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Instant personalized subsidy output creates high trust</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Captures phone numbers at the peak moment of customer curiosity</span>
                  </li>
                </ul>
              </div>

              {/* Working Live Interactive Estimator Preview */}
              <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#0d1320] border border-[#1f2937] shadow-xl space-y-5">
                <div className="flex items-center justify-between border-b border-[#1f2937] pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>LIVE INTERACTIVE ESTIMATOR DEMO</span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-800">
                    Next.js Active
                  </span>
                </div>

                {/* Property Type Toggle */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                    Property Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPropertyType("residential")}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        propertyType === "residential"
                          ? "bg-emerald-500 text-black shadow-md glow-emerald"
                          : "bg-[#111827] text-gray-400 border border-[#1f2937]"
                      }`}
                    >
                      Residential Home
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyType("commercial")}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        propertyType === "commercial"
                          ? "bg-emerald-500 text-black shadow-md glow-emerald"
                          : "bg-[#111827] text-gray-400 border border-[#1f2937]"
                      }`}
                    >
                      Commercial Enterprise
                    </button>
                  </div>
                </div>

                {/* Dynamic Slider: Monthly Bill */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-300 font-semibold uppercase tracking-wider">Monthly Power Bill</span>
                    <span className="text-emerald-400 font-mono text-base font-bold">
                      ₹{monthlyBill.toLocaleString("en-IN")} / mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1500"
                    max="35000"
                    step="500"
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    className="w-full h-2"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                    <span>₹1,500</span>
                    <span>₹15,000</span>
                    <span>₹35,000+</span>
                  </div>
                </div>

                {/* Computed Output Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-[#111827] border border-[#1f2937]">
                    <div className="text-[10px] text-gray-400 font-mono uppercase">System Capacity</div>
                    <div className="text-lg font-black text-white">{recommendedKw} kW Solar</div>
                    <div className="text-[10px] text-emerald-400 font-medium">Covers ~90% load</div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#111827] border border-emerald-500/30">
                    <div className="text-[10px] text-gray-400 font-mono uppercase">Direct Subsidy</div>
                    <div className="text-lg font-black text-emerald-400">
                      {subsidyAmount > 0 ? `₹${subsidyAmount.toLocaleString("en-IN")}` : "Custom Tax Credit"}
                    </div>
                    <div className="text-[10px] text-gray-400">Govt. Scheme Benefit</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-gradient-to-r from-emerald-950/60 to-cyan-950/60 border border-emerald-500/30 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-emerald-300 uppercase">Est. 25-Year Net ROI</div>
                    <div className="text-base sm:text-lg font-black text-white">
                      ₹{Math.max(100000, lifetimeSavings).toLocaleString("en-IN")}
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-black bg-emerald-400 px-3 py-1.5 rounded-lg shadow-sm">
                    High Purchase Intent
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 2: 15-Second Speed-to-Lead Automation */}
          <div className="executive-card p-6 sm:p-10 rounded-3xl border border-[#1f2937] hover:border-cyan-500/40 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-semibold">
                  STEP 02 // SPEED-TO-LEAD AUTOMATION
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  15-Second Speed-to-Lead Automation
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
                  Lead interest has an expiration date of minutes. We orchestrate Make.com and n8n webhook pipelines
                  that dispatch a personalized WhatsApp quote PDF directly to the buyer's phone within 15 seconds, while simultaneously triggering an automated outbound dialer to the business owner.
                </p>

                <ul className="space-y-2 pt-2 text-xs sm:text-sm text-gray-300 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Instant WhatsApp dispatch with personalized calculations</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Instant priority notification to sales rep / direct dialer</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>Eliminates the 4-hour delay that causes 80% conversion decay</span>
                  </li>
                </ul>
              </div>

              {/* Webhook & WhatsApp Flow Visualizer */}
              <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#0d1320] border border-[#1f2937] shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-[#1f2937] pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400">
                    <Zap className="w-3.5 h-3.5" />
                    <span>MAKE.COM / N8N PIPELINE TELEMETRY</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    200 OK
                  </span>
                </div>

                {/* Flow Sequence Visual */}
                <div className="space-y-3">
                  {/* Step 1 in Flow */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111827] border border-[#1f2937]">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-mono text-xs font-bold flex-shrink-0">
                      01
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white">Lead Submits Estimate</div>
                      <div className="text-[11px] text-gray-400">Next.js Webhook triggered at t = 0.0s</div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400">Latency: 28ms</span>
                  </div>

                  {/* Step 2 in Flow: WhatsApp Dispatch */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111827] border border-cyan-500/30">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>WhatsApp Quote Delivered</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 font-mono">
                          Automated
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400">Personalized PDF proposal sent to customer</div>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-cyan-400">t = 8.4s</span>
                  </div>

                  {/* Step 3 in Flow: Direct Dialer Alert */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-[#111827] border border-emerald-500/30">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                      <PhoneCall className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>Direct Owner Dialer Rings</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 font-mono">
                          Live Bridge
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400">Sales rep connects while prospect holds phone</div>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-emerald-400">t = 14.2s</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleSimulateWebhook}
                    disabled={simulating}
                    className="w-full py-2.5 rounded-xl bg-[#1f2937] hover:bg-[#374151] text-xs font-mono text-cyan-300 border border-cyan-500/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{simulating ? "Executing Cloud Webhook Pipeline..." : simulatedComplete ? "✓ Pipeline Verified: 14.2s Elapsed" : "Simulate 15-Sec Test Pipeline"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 3: Meta Conversions API (CAPI) & Server-Side Telemetry */}
          <div className="executive-card p-6 sm:p-10 rounded-3xl border border-[#1f2937] hover:border-emerald-500/40 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-semibold">
                  STEP 03 // SERVER-SIDE TELEMETRY
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Meta Conversions API (CAPI) & Server-Side Telemetry
                </h3>

                <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
                  Browser-based pixels lose 30–45% of purchase events due to iOS 14.5+ privacy locks, Brave, and ad blockers.
                  We establish direct server-to-server cloud event streaming to Meta and Google, delivering 100% data fidelity back to ad algorithms.
                </p>

                <ul className="space-y-2 pt-2 text-xs sm:text-sm text-gray-300 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>100% immune to iOS privacy blockers and client-side ad blockers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Server-side event match quality score of 9.2/10+</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>Trains Meta's bidding algorithms on actual booked revenue, not empty clicks</span>
                  </li>
                </ul>
              </div>

              {/* Server-Side Telemetry Visualizer */}
              <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-[#0d1320] border border-[#1f2937] shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-[#1f2937] pb-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <Server className="w-3.5 h-3.5" />
                    <span>DIRECT CLOUD TELEMETRY PACKET</span>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800">
                    Bypassing Client Filters
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-[#0b0f17] border border-[#1f2937] font-mono text-xs text-gray-300 space-y-1.5 overflow-x-auto">
                  <div className="text-gray-500">// Direct Server Event Stream</div>
                  <div className="text-emerald-400">
                    POST https://graph.facebook.com/v19.0/[PIXEL_ID]/events
                  </div>
                  <div className="text-gray-400">&#123;</div>
                  <div className="pl-4">
                    <span className="text-cyan-300">"event_name"</span>: <span className="text-emerald-300">"ScheduleConsultation"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-cyan-300">"event_time"</span>: <span className="text-gray-200">1727384920</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-cyan-300">"user_data"</span>: &#123;
                  </div>
                  <div className="pl-8 text-gray-400">
                    "em": ["sha256_hashed_email"],
                  </div>
                  <div className="pl-8 text-gray-400">
                    "ph": ["sha256_hashed_phone"],
                  </div>
                  <div className="pl-8 text-emerald-400">
                    "client_user_agent": "Verified Server Agent"
                  </div>
                  <div className="pl-4">&#125;,</div>
                  <div className="pl-4">
                    <span className="text-cyan-300">"custom_data"</span>: &#123; <span className="text-white">"projected_deal_value": 350000</span> &#125;
                  </div>
                  <div className="text-gray-400">&#125;</div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-[#111827] border border-[#1f2937]">
                    <div className="text-[10px] text-gray-400 font-mono">Client Pixel Tracking</div>
                    <div className="text-sm font-bold text-red-400">~55% Data Lost (iOS/Blockers)</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#111827] border border-emerald-500/30">
                    <div className="text-[10px] text-gray-400 font-mono">SWAFFY Server-Side CAPI</div>
                    <div className="text-sm font-bold text-emerald-400">100% Attribution Accuracy</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
