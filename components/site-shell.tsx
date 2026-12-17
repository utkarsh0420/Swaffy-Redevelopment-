"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ConversationModal } from "@/components/conversation-modal"
import { SwaffyChatbot } from "@/components/swaffy-chatbot"

export type EnquiryContext = {
  service?: string
  heading?: string
  subheading?: string
  subject?: string
}

interface ConversationContextValue {
  openConversation: (options?: EnquiryContext) => void
  closeConversation: () => void
}

const ConversationContext = createContext<ConversationContextValue | null>(null)

export function useConversation() {
  const ctx = useContext(ConversationContext)
  if (!ctx) {
    throw new Error("useConversation must be used within SiteShell")
  }
  return ctx
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext>({})

  const openConversation = useCallback((options?: EnquiryContext) => {
    setIsChatOpen(false)
    setEnquiryContext(options ?? {})
    setIsOpen(true)
  }, [])

  const closeConversation = useCallback(() => {
    setIsOpen(false)
  }, [])

  return (
    <ConversationContext.Provider value={{ openConversation, closeConversation }}>
      <div className="min-h-screen min-h-dvh flex flex-col bg-background text-foreground selection:bg-[#2563eb] selection:text-white overflow-x-clip">
        <Header
          onOpenConversation={() => openConversation()}
          isChatOpen={isChatOpen}
          onToggleChat={() => setIsChatOpen((prev) => !prev)}
        />
        <div className="flex-1 min-w-0">{children}</div>
        <Footer />
        <ConversationModal
          isOpen={isOpen}
          onClose={closeConversation}
          initialService={enquiryContext.service}
          heading={enquiryContext.heading}
          subheading={enquiryContext.subheading}
          subject={enquiryContext.subject}
        />
        <SwaffyChatbot
          hidden={isOpen}
          isOpen={isChatOpen}
          onOpenChange={setIsChatOpen}
        />
      </div>
    </ConversationContext.Provider>
  )
}
