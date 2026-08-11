"use client"

import { motion } from "framer-motion"
import { Dna, FolderGit2, Award, TrendingUp, Activity } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { SectionHeader, StatCard, GlassCard } from "@/components/dashboard/ui-bits"
import { UserAvatar } from "@/components/dashboard/user-avatar"
import { Button } from "@/components/ui/button"
import { averageLevel, categoryBreakdown, computeGap } from "@/lib/analytics"
import { getRole } from "@/lib/analytics"
import { timeAgo } from "@/lib/time"

const ACCENTS = ["var(--neon-blue)", "var(--neon-purple)", "var(--neon-cyan)", "var(--chart-4)", "var(--chart-5)"]

export function OverviewSection() {
  const { data } = useAuth()
  const { setSection } = useDashboard()
  if (!data) return null

  const avg = averageLevel(data.skills)
  const gap = computeGap(data, data.targetRole)
  const breakdown = categoryBreakdown(data.skills)
  const topSkills = [...data.skills].sort((a, b) => b.level - a.level).slice(0, 5)
  const role = getRole(data.targetRole)

  return (
    <div>
      <SectionHeader
        title={`Welcome back, ${data.profile.fullName.split(" ")[0]}`}
        description="Here's a snapshot of your career genome today."
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Skills tracked" value={data.skills.length} icon={Dna} accent="primary" delay={0} />
        <StatCard label="Avg. proficiency" value={`${avg}%`} icon={TrendingUp} accent="cyan" delay={0.05} />
        <StatCard label="Projects" value={data.projects.length} icon={FolderGit2} accent="purple" delay={0.1} />
        <StatCard label="Certifications" value={data.certifications.length} icon={Award} accent="primary" delay={0.15} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Profile card */}
        <GlassCard className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <UserAvatar size={72} className="neon-border" />
            <h3 className="mt-4 text-lg font-semibold">{data.profile.fullName}</h3>
            <p className="text-sm text-muted-foreground">{data.profile.careerGoal}</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{data.profile.bio}</p>
            <Button variant="secondary" size="sm" className="mt-4 w-full" onClick={() => setSection("profile")}>
              View full profile
            </Button>
          </div>
        </GlassCard>

        {/* Top skills */}
        <GlassCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold">Top skills</h3>
            <button className="text-xs text-primary hover:underline" onClick={() => setSection("genome")}>
              View genome
            </button>
          </div>
          <div className="space-y-4">
            {topSkills.map((s, i) => (
              <div key={s.id}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted-foreground">{s.level}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.level}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${ACCENTS[i % ACCENTS.length]}, var(--neon-purple))` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Role readiness */}
        <GlassCard>
          <h3 className="mb-1 font-semibold">Readiness for {role.name}</h3>
          <p className="text-sm text-muted-foreground">Your current match against your target role.</p>
          <div className="mt-5 flex items-center gap-6">
            <RadialGauge value={gap.matchPercent} />
            <div className="flex-1 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Matching skills</span>
                <span className="font-medium text-[var(--neon-cyan)]">{gap.matching.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Missing skills</span>
                <span className="font-medium text-destructive">{gap.missing.length}</span>
              </div>
              <Button size="sm" variant="secondary" className="mt-2 w-full" onClick={() => setSection("gap")}>
                Analyze gaps
              </Button>
            </div>
          </div>
        </GlassCard>

        {/* Category breakdown */}
        <GlassCard>
          <h3 className="mb-4 font-semibold">Skill categories</h3>
          <div className="space-y-3">
            {breakdown.map((b, i) => (
              <div key={b.category}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span>{b.category}</span>
                  <span className="text-muted-foreground">{b.avg}% avg · {b.count}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${b.avg}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08 }}
                    className="h-full rounded-full"
                    style={{ background: ACCENTS[i % ACCENTS.length] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Activity */}
      <GlassCard className="mt-6">
        <div className="mb-4 flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          <h3 className="font-semibold">Recent activity</h3>
        </div>
        <div className="space-y-3">
          {data.notifications.slice(0, 4).map((n) => (
            <div key={n.id} className="flex items-start gap-3 text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <div className="flex-1">
                <span className="font-medium">{n.title}</span>
                <span className="text-muted-foreground"> — {n.message}</span>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{timeAgo(n.time)}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}

function RadialGauge({ value }: { value: number }) {
  const r = 42
  const c = 2 * Math.PI * r
  const offset = c - (value / 100) * c
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} fill="none" stroke="var(--muted)" strokeWidth="8" />
        <motion.circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="url(#gauge)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--neon-blue)" />
            <stop offset="100%" stopColor="var(--neon-purple)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-2xl font-semibold">{value}%</span>
      </div>
    </div>
  )
}
