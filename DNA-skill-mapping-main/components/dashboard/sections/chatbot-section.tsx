"use client"

import { Trash2 } from "lucide-react"
import { SectionHeader } from "@/components/dashboard/ui-bits"
import { ChatPanel } from "@/components/dashboard/chat-panel"
import { useChat } from "@/components/dashboard/use-chat"

export function ChatbotSection() {
  const { clear, messages } = useChat()

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <SectionHeader
          title="AI Assistant"
          description="Ask GenomeAI about your skills, roadmap, gaps, and how the platform works."
        />
        {messages.length > 0 && (
          <button
            onClick={clear}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Trash2 className="size-4" />
            Clear chat
          </button>
        )}
      </div>

      <div className="flex h-[min(620px,70dvh)] flex-col overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-sm">
        <ChatPanel className="flex-1 overflow-hidden" />
      </div>
    </div>
  )
}
