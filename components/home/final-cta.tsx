"use client"

import React from "react"
import Link from "next/link"
import { ArrowRight, MessageSquare } from "lucide-react"
import { useConversation } from "@/components/site-shell"
import { SWAFFY_CONTACT } from "@/lib/swaffy-data"
import { Reveal } from "@/components/motion-reveal"
import { Button } from "@/components/ui/button"

export function FinalCtaSection() {
  const { openConversation } = useConversation()

  return (
    <section className="py-24 sm:py-32 bg-slate-50 dark:bg-[#090d14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="surface-panel rounded-2xl p-6 sm:p-14 lg:p-16 text-center max-w-4xl mx-auto space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-[#38bdf8]">
              Next Step
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.12] text-balance">
              Your next stage of growth starts with the right systems.
            </h2>

            <p className="text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
              Tell us where your business is today. Let&apos;s figure out what needs to be built
              next.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button
                type="button"
                onClick={() => openConversation()}
                className="w-full sm:w-auto group"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>

              <Button asChild variant="outline" className="w-full sm:w-auto">
                <a
                  href={SWAFFY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>WhatsApp Our Team</span>
                </a>
              </Button>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-3.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
              >
                Contact Page →
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
