"use client"

import React, { useState } from "react"
import { Header } from "@/components/header"
import { HeroHome } from "@/components/home/hero-home"
import { TrustStrip } from "@/components/home/trust-strip"
import { ProblemSolution } from "@/components/home/problem-solution"
import { GrowthSystem } from "@/components/home/growth-system"
import { WhatWeDo } from "@/components/home/what-we-do"
import { CustomWebHome } from "@/components/home/custom-web-home"
import { WorkPreview } from "@/components/home/work-preview"
import { FounderPreview } from "@/components/home/founder-preview"
import { PilotCta } from "@/components/home/pilot-cta"
import { Footer } from "@/components/footer"
import { ConversationModal } from "@/components/conversation-modal"

export default function HomePage() {
  const [conversationModalOpen, setConversationModalOpen] = useState(false)

  const handleOpenConversation = () => {
    setConversationModalOpen(true)
  }

  return (
    <main className="min-h-screen bg-[#07090e] text-slate-100 selection:bg-[#2563eb] selection:text-white">
      {/* Navigation (5-page architecture + CTA) */}
      <Header onOpenConversation={handleOpenConversation} />

      {/* 1. Hero: We Build Digital Systems That Move Businesses Forward */}
      <HeroHome onOpenConversation={handleOpenConversation} />

      {/* 2. Trust / Positioning: Strategy. Technology. Execution. */}
      <TrustStrip />

      {/* 3. Problem → Solution: Where Growth Breaks Down — And How We Fix It */}
      <ProblemSolution />

      {/* 4. SWAFFY Growth System: We Build The System Around The Growth Opportunity */}
      <GrowthSystem />

      {/* 5. Services / Capabilities: Everything Working Toward One Outcome */}
      <WhatWeDo />

      {/* 6. Custom Web Development: When Your Business Needs More Than a Template */}
      <CustomWebHome onOpenConversation={handleOpenConversation} />

      {/* 7. Selected Work: GMC, E-Commerce Plus, Executive Brand */}
      <WorkPreview />

      {/* 8. Founder: Great digital work starts with understanding the business behind it */}
      <FounderPreview />

      {/* 9. Commercial Offer / 14-Day Pilot: See What Your Business Could Look Like With the Right System Behind It */}
      <PilotCta onOpenConversation={handleOpenConversation} />

      {/* 10. Minimal Agency Footer */}
      <Footer />

      {/* Interactive 14-Day Pilot / Conversation Modal */}
      <ConversationModal
        isOpen={conversationModalOpen}
        onClose={() => setConversationModalOpen(false)}
      />
    </main>
  )
}
