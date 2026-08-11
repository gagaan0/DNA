"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>
  )
}

export function StatCard({
  label,
  value,
  icon: Icon,
  accent = "primary",
  delay = 0,
}: {
  label: string
  value: string | number
  icon: React.ElementType
  accent?: "primary" | "cyan" | "purple"
  delay?: number
}) {
  const accentClass =
    accent === "cyan"
      ? "bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)]"
      : accent === "purple"
        ? "bg-[var(--neon-purple)]/15 text-[var(--neon-purple)]"
        : "bg-primary/15 text-primary"

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="glass rounded-2xl p-5"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className={cn("grid h-9 w-9 place-items-center rounded-lg", accentClass)}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
    </motion.div>
  )
}

export function GlassCard({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return <div className={cn("glass rounded-2xl p-6", className)}>{children}</div>
}
