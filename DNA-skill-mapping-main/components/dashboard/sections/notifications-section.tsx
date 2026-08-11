"use client"

import { Check, CheckCheck, Info, Sparkles, Trash2, Bell } from "lucide-react"
import { motion } from "framer-motion"
import { useAuth } from "@/components/providers/auth-provider"
import { SectionHeader, GlassCard } from "@/components/dashboard/ui-bits"
import { Button } from "@/components/ui/button"
import { timeAgo } from "@/lib/time"
import { cn } from "@/lib/utils"

const ICONS = { info: Info, success: Check, update: Sparkles } as const

export function NotificationsSection() {
  const { data, updateData } = useAuth()
  if (!data) return null
  const notifications = data.notifications

  function markAllRead() {
    updateData((prev) => ({ ...prev, notifications: prev.notifications.map((n) => ({ ...n, read: true })) }))
  }
  function clearAll() {
    updateData((prev) => ({ ...prev, notifications: [] }))
  }
  function toggleRead(id: string) {
    updateData((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n)),
    }))
  }

  return (
    <div>
      <SectionHeader title="Notifications" description="Stay on top of your career intelligence updates." />

      <div className="mb-4 flex gap-2">
        <Button variant="secondary" size="sm" onClick={markAllRead}>
          <CheckCheck className="mr-1 h-4 w-4" /> Mark all read
        </Button>
        <Button variant="secondary" size="sm" onClick={clearAll}>
          <Trash2 className="mr-1 h-4 w-4" /> Clear all
        </Button>
      </div>

      {notifications.length === 0 ? (
        <GlassCard className="grid place-items-center py-16 text-center">
          <Bell className="h-10 w-10 text-muted-foreground/50" />
          <p className="mt-3 font-medium">You&apos;re all caught up</p>
          <p className="text-sm text-muted-foreground">New notifications will appear here.</p>
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {notifications.map((n, i) => {
            const Icon = ICONS[n.type]
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => toggleRead(n.id)}
                className={cn(
                  "flex cursor-pointer items-start gap-4 rounded-2xl glass p-4 transition-colors hover:bg-card/70",
                  !n.read && "neon-border",
                )}
              >
                <span
                  className={cn(
                    "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
                    n.type === "success" && "bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)]",
                    n.type === "info" && "bg-primary/15 text-primary",
                    n.type === "update" && "bg-[var(--neon-purple)]/15 text-[var(--neon-purple)]",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">{n.message}</p>
                  <p className="mt-1 text-xs text-muted-foreground/70">{timeAgo(n.time)}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
