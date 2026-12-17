"use client"

import React, { useState, useRef, useEffect, useCallback } from "react"
import { usePathname } from "next/navigation"
import {
  X,
  Send,
  RotateCcw,
  Loader2,
  ShieldCheck,
} from "lucide-react"
import { SwaffyLogo } from "@/components/swaffy-logo"
import type { ChatResponse } from "@/lib/chatbot-knowledge"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  suggestions?: string[]
}

function getInitialAssistantMessage(pathname: string): ChatMessage {
  const isSolar = pathname.startsWith("/solar-os")
  const isServices = pathname.startsWith("/services")

  return {
    id: "welcome",
    role: "assistant",
    content: isSolar
      ? "Hi! Ask me anything about Swaffy Solar OS — its 7 orbital portals, 10 modules, availability status, or capabilities."
      : isServices
        ? "Hi! Ask me anything about SWAFFY's 4 service categories, specific capabilities, or how our systems and automation work."
        : "Hi! I'm the SWAFFY Agent. Ask me anything about SWAFFY's website, our services, or Swaffy Solar OS modules — I'll answer directly right here.",
    suggestions: isSolar
      ? [
          "List all Solar OS modules",
          "What is in the Sales & CRM portal?",
          "Tell me about Solar Calculator",
        ]
      : isServices
        ? [
            "List all SWAFFY services",
            "Tell me about AI Calling Agents",
            "What does CRM Development include?",
          ]
        : [
            "What services does SWAFFY offer?",
            "List all Solar OS modules",
            "How can I contact SWAFFY?",
          ],
  }
}

interface SwaffyChatbotProps {
  hidden?: boolean
  isOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function SwaffyChatbot({
  hidden = false,
  isOpen: controlledIsOpen,
  onOpenChange,
}: SwaffyChatbotProps) {
  const pathname = usePathname() ?? "/"

  const [internalIsOpen, setInternalIsOpen] = useState(false)
  const isOpen = controlledIsOpen ?? internalIsOpen
  const setIsOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const value = typeof next === "function" ? next(isOpen) : next
      if (onOpenChange) {
        onOpenChange(value)
      } else {
        setInternalIsOpen(value)
      }
    },
    [isOpen, onOpenChange]
  )

  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    getInitialAssistantMessage(pathname),
  ])

  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isOpen, isLoading])

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 100)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || isLoading) return

      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
      }

      setMessages((prev) => [...prev, userMsg])
      setInput("")
      setIsLoading(true)

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, pathname }),
        })

        if (!res.ok) {
          throw new Error("Request failed")
        }

        const data: ChatResponse = await res.json()
        const assistantMsg: ChatMessage = {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content: data.reply,
          suggestions: data.suggestions,
        }
        setMessages((prev) => [...prev, assistantMsg])
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `error-${Date.now()}`,
            role: "assistant",
            content:
              "Sorry, I could not process that question right now. Please try again.",
            suggestions: ["How can I contact SWAFFY?"],
          },
        ])
      } finally {
        setIsLoading(false)
      }
    },
    [isLoading, pathname]
  )

  const handleReset = () => {
    setMessages([getInitialAssistantMessage(pathname)])
    setInput("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void sendMessage(input)
  }

  if (hidden) return null

  return (
    <div className="fixed inset-x-3 top-[4.5rem] md:inset-auto md:bottom-5 md:right-5 z-40 flex flex-col items-center md:items-end gap-3 pointer-events-none">
      {isOpen && (
        <section
          aria-label="SWAFFY Agent"
          className="pointer-events-auto w-full max-w-[380px] md:max-w-none md:w-[400px] h-[min(440px,calc(100dvh-6rem))] md:h-[540px] md:max-h-[calc(100dvh-6rem)] rounded-2xl border border-slate-200 dark:border-white/[0.14] bg-white dark:bg-[#0b0f17] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-slate-200 dark:border-white/[0.1] bg-slate-50/90 dark:bg-[#101622] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <SwaffyLogo variant="mark" size="sm" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white leading-tight truncate">
                  <span>SWAFFY Agent</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" aria-hidden="true" />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-mono text-sky-600 dark:text-[#38bdf8]">
                  <ShieldCheck className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">Website &amp; Modules Only</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-sm"
          >
            {messages.map((msg, idx) => {
              const isLast = idx === messages.length - 1
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  } gap-2`}
                >
                  <div
                    className={`max-w-[90%] rounded-xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-[#2563eb] text-white rounded-br-sm"
                        : "bg-slate-100 dark:bg-[#131a29] text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-white/[0.08] rounded-bl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Suggested Follow-ups on latest assistant message */}
                  {msg.role === "assistant" &&
                    isLast &&
                    msg.suggestions &&
                    msg.suggestions.length > 0 &&
                    !isLoading && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.suggestions.map((suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => void sendMessage(suggestion)}
                            className="text-left text-[11px] px-2.5 py-1 rounded-full border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#101622] hover:border-blue-500/50 dark:hover:border-[#38bdf8]/50 text-slate-700 dark:text-slate-300 transition-colors cursor-pointer"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              )
            })}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 px-1">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#2563eb]" />
                <span>Finding answer...</span>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-slate-200 dark:border-white/[0.1] bg-slate-50/80 dark:bg-[#101622] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services or Solar OS..."
              maxLength={500}
              className="flex-1 min-w-0 h-9 px-3 rounded-lg bg-white dark:bg-[#0b0f17] border border-slate-200 dark:border-white/[0.12] text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="h-9 w-9 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] disabled:opacity-45 disabled:pointer-events-none text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Button (Desktop/Tablet only; Mobile uses Header button so zero content is hidden) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title={isOpen ? "Close SWAFFY Agent" : "SWAFFY Agent"}
        aria-label={isOpen ? "Close SWAFFY Agent" : "Open SWAFFY Agent"}
        aria-expanded={isOpen}
        className="hidden md:flex pointer-events-auto relative w-14 h-14 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] border border-sky-400/35 text-white shadow-[0_0_28px_rgba(37,99,235,0.55)] hover:shadow-[0_0_36px_rgba(56,189,248,0.65)] items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer group"
      >
        {!isOpen && (
          <span
            className="pointer-events-none absolute -inset-1 rounded-full bg-[#38bdf8]/20 blur-md group-hover:bg-[#38bdf8]/35 transition-colors"
            aria-hidden="true"
          />
        )}
        {isOpen ? (
          <X className="relative w-5 h-5" />
        ) : (
          <div className="relative flex items-center justify-center">
            <img
              src="/swaffy-mark.png"
              alt="SWAFFY Agent"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-contain bg-white p-1 shadow-inner"
            />
            <span
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#2563eb]"
              aria-hidden="true"
            />
          </div>
        )}
      </button>
    </div>
  )
}
