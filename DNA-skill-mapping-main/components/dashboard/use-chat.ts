"use client"

import { useCallback, useState } from "react"
import { useAuth } from "@/components/providers/auth-provider"
import { generateBotReply } from "@/lib/chatbot"
import type { ChatMessage } from "@/lib/types"

export function useChat() {
  const { data, updateData } = useAuth()
  const [typing, setTyping] = useState(false)

  const messages = data?.chatHistory ?? []

  const send = useCallback(
    (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || !data) return

      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
        time: new Date().toISOString(),
      }
      updateData((prev) => ({ ...prev, chatHistory: [...prev.chatHistory, userMsg] }))
      setTyping(true)

      const reply = generateBotReply(trimmed, data)
      const delay = Math.min(1400, 500 + reply.length * 4)
      window.setTimeout(() => {
        const botMsg: ChatMessage = {
          id: crypto.randomUUID(),
          role: "assistant",
          content: reply,
          time: new Date().toISOString(),
        }
        updateData((prev) => ({ ...prev, chatHistory: [...prev.chatHistory, botMsg] }))
        setTyping(false)
      }, delay)
    },
    [data, updateData],
  )

  const clear = useCallback(() => {
    updateData((prev) => ({ ...prev, chatHistory: [] }))
  }, [updateData])

  return { messages, typing, send, clear }
}
