"use client"

import { useState } from "react"
import { Bell, Check, CheckCheck, Info, Sparkles, Trash2, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/components/providers/auth-provider"
import { timeAgo } from "@/lib/time"
import { cn } from "@/lib/utils"
import type { NotificationItem } from "@/lib/types"

const ICONS = {
  info: Info,
  success: Check,
  update: Sparkles,
} as const

export function NotificationBell() {
  const { data, updateData } = useAuth()
  const [open, setOpen] = useState(false)
  const notifications = data?.notifications ?? []
  const unread = notifications.filter((n) => !n.read).length

  function markAllRead() {
    updateData((prev) => ({ ...prev, notifications: prev.notifications.map((n) => ({ ...n, read: true })) }))
  }
  function markRead(id: string) {
    updateData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }))
  }
  function remove(id: string) {
    updateData((prev) => ({ ...prev, notifications: prev.notifications.filter((n) => n.id !== id) }))
  }
  function clearAll() {
    updateData((prev) => ({ ...prev, notifications: [] }))
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-10 w-10 place-items-center rounded-xl bg-card/60 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Notifications"
      >
        <Bell className="h-[18px] w-[18px]" />
        {unread > 0 && (
          <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] font-semibold text-primary-foreground">
            {unread}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} aria-hidden />
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl glass-strong shadow-2xl sm:w-96"
            >
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
                <h3 className="text-sm font-semibold">Notifications</h3>
                <div className="flex items-center gap-2">
                  <button
                    onClick={markAllRead}
                    className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <CheckCheck className="h-3.5 w-3.5" /> Mark all
                  </button>
                  <button
                    onClick={clearAll}
                    className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Clear
                  </button>
                </div>
              </div>

              <div className="max-h-96 overflow-y-auto scrollbar-thin">
                {notifications.length === 0 ? (
                  <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                    You&apos;re all caught up.
                  </div>
                ) : (
                  notifications.map((n) => <Row key={n.id} n={n} onRead={markRead} onRemove={remove} />)
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function Row({
  n,
  onRead,
  onRemove,
}: {
  n: NotificationItem
  onRead: (id: string) => void
  onRemove: (id: string) => void
}) {
  const Icon = ICONS[n.type]
  return (
    <div
      className={cn(
        "group flex gap-3 border-b border-border/40 px-4 py-3 transition-colors hover:bg-card/50",
        !n.read && "bg-primary/[0.06]",
      )}
    >
      <div
        className={cn(
          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg",
          n.type === "success" && "bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)]",
          n.type === "info" && "bg-primary/15 text-primary",
          n.type === "update" && "bg-[var(--neon-purple)]/15 text-[var(--neon-purple)]",
        )}
      >
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-sm font-medium">{n.title}</p>
          {!n.read && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />}
        </div>
        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{n.message}</p>
        <p className="mt-1 text-[11px] text-muted-foreground/70">{timeAgo(n.time)}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-1 opacity-0 transition-opacity group-hover:opacity-100">
        {!n.read && (
          <button onClick={() => onRead(n.id)} className="text-muted-foreground hover:text-foreground" aria-label="Mark as read">
            <Check className="h-3.5 w-3.5" />
          </button>
        )}
        <button onClick={() => onRemove(n.id)} className="text-muted-foreground hover:text-destructive" aria-label="Remove">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
