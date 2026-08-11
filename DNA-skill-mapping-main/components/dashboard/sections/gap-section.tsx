"use client"

import { motion } from "framer-motion"
import { Check, X, AlertTriangle, Target } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { SectionHeader, GlassCard } from "@/components/dashboard/ui-bits"
import { DREAM_ROLES } from "@/lib/sample-data"
import { computeGap } from "@/lib/analytics"
import { cn } from "@/lib/utils"

export function GapSection() {
  const { data, updateData } = useAuth()
  if (!data) return null

  const gap = computeGap(data, data.targetRole)

  function selectRole(id: string) {
    updateData((prev) => ({ ...prev, targetRole: id }))
  }

  return (
    <div>
      <SectionHeader
        title="Skill Gap Analysis"
        description="Choose a dream role to see how your genome measures up."
      />

      {/* Role selector */}
      <div className="mb-6 flex flex-wrap gap-2">
        {DREAM_ROLES.map((r) => {
          const active = r.id === data.targetRole
          return (
            <button
              key={r.id}
              onClick={() => selectRole(r.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
                active ? "bg-primary/20 text-foreground neon-border" : "glass text-muted-foreground hover:text-foreground",
              )}
            >
              <Target className="h-4 w-4" />
              {r.name}
            </button>
          )
        })}
      </div>

      {/* Match overview */}
      <GlassCard className="mb-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
          <MatchRing value={gap.matchPercent} />
          <div className="flex-1">
            <h3 className="text-lg font-semibold">Overall match</h3>
            <p className="text-sm text-muted-foreground">
              You match {gap.matchPercent}% of the requirements for this role. Focus on your priority skills below to close the gap fastest.
            </p>
            <div className="mt-4 flex gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-[var(--neon-cyan)]/15 px-3 py-1.5 text-sm text-[var(--neon-cyan)]">
                <Check className="h-4 w-4" /> {gap.matching.length} matching
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-destructive/15 px-3 py-1.5 text-sm text-destructive">
                <X className="h-4 w-4" /> {gap.missing.length} missing
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Priority */}
      {gap.priority.length > 0 && (
        <GlassCard className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-[var(--chart-5)]" />
            <h3 className="font-semibold">Priority skills to learn</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {gap.priority.map((p) => (
              <span key={p.name} className="rounded-lg border border-[var(--chart-5)]/40 bg-[var(--chart-5)]/10 px-3 py-1.5 text-sm text-[var(--chart-5)]">
                {p.name} · {p.importance}% importance
              </span>
            ))}
          </div>
        </GlassCard>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Matching */}
        <GlassCard>
          <h3 className="mb-4 flex items-center gap-2 font-semibold">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)]">
              <Check className="h-3.5 w-3.5" />
            </span>
            Strong skills
          </h3>
          <div className="space-y-3">
            {gap.matching.length ? (
              gap.matching.map((m, i) => (
                <motion.div key={m.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="font-medium">{m.name}</span>
                    <span className="text-[var(--neon-cyan)]">{m.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-[var(--neon-cyan)]" style={{ width: `${m.level}%` }} />
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No matching skills yet — start learning the priority skills.</p>
            )}
          </div>
        </GlassCard>

        {/* Missing */}
        <GlassCard>
          <h3 className="mb-4 flex items-center gap-2 font-semibold">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-destructive/15 text-destructive">
              <X className="h-3.5 w-3.5" />
            </span>
            Missing skills
          </h3>
          <div className="space-y-2">
            {gap.missing.length ? (
              gap.missing.map((m, i) => (
                <motion.div
                  key={m.name}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between rounded-lg border border-destructive/30 bg-destructive/[0.07] px-3 py-2 text-sm"
                >
                  <span className="font-medium">{m.name}</span>
                  <span className="text-xs text-muted-foreground">{m.importance}% importance</span>
                </motion.div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No gaps — you&apos;re fully matched for this role!</p>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

function MatchRing({ value }: { value: number }) {
  const r = 50
  const c = 2 * Math.PI * r
  const offset = c - (value / 100) * c
  const color = value >= 70 ? "var(--neon-cyan)" : value >= 40 ? "var(--primary)" : "var(--destructive)"
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--muted)" strokeWidth="10" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-3xl font-semibold">{value}%</div>
          <div className="text-xs text-muted-foreground">match</div>
        </div>
      </div>
    </div>
  )
}
