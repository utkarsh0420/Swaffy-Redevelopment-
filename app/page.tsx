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
    <main className="min-h-screen bg-white text-gray-900">
      <Header onOpenConversation={handleOpenConversation} />
      <HeroHome onOpenConversation={handleOpenConversation} />
      <TrustStrip />
      <ProblemSolution />
      <GrowthSystem />
      <WhatWeDo />
      <CustomWebHome onOpenConversation={handleOpenConversation} />
      <WorkPreview />
      <FounderPreview />
      <PilotCta onOpenConversation={handleOpenConversation} />
      <Footer />
      <ConversationModal
        isOpen={conversationModalOpen}
        onClose={() => setConversationModalOpen(false)}
      />
    </main>
  )
}
