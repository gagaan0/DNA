"use client"

import { motion } from "framer-motion"
import { Clock, BookOpen, FolderGit2, Award, Flame } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { SectionHeader, GlassCard } from "@/components/dashboard/ui-bits"
import { cn } from "@/lib/utils"
import type { RoadmapItem } from "@/lib/types"

const PRIORITY_STYLES: Record<RoadmapItem["priority"], string> = {
  High: "bg-destructive/15 text-destructive border-destructive/30",
  Medium: "bg-[var(--chart-5)]/15 text-[var(--chart-5)] border-[var(--chart-5)]/30",
  Low: "bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)] border-[var(--neon-cyan)]/30",
}

export function RoadmapSection() {
  const { data, updateData } = useAuth()
  if (!data) return null

  function setProgress(id: string, progress: number) {
    updateData((prev) => ({
      ...prev,
      roadmap: prev.roadmap.map((r) => (r.id === id ? { ...r, progress } : r)),
    }))
  }

  return (
    <div>
      <SectionHeader
        title="Learning Roadmap"
        description={`A personalized path toward your goal: ${data.profile.careerGoal}.`}
      />

      <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-border/60 sm:before:left-1/2">
        {data.roadmap.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="relative pl-12 sm:pl-0"
          >
            {/* timeline dot */}
            <span className="absolute left-2.5 top-3 z-10 grid h-4 w-4 place-items-center rounded-full bg-primary ring-4 ring-background sm:left-1/2 sm:-translate-x-1/2">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />
            </span>

            <div className={cn("sm:w-[calc(50%-2rem)]", i % 2 === 0 ? "sm:mr-auto sm:pr-8" : "sm:ml-auto sm:pl-8")}>
              <GlassCard className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className={cn("inline-block rounded-full border px-2 py-0.5 text-[11px]", PRIORITY_STYLES[item.priority])}>
                      <Flame className="mr-1 inline h-3 w-3" />
                      {item.priority} priority
                    </span>
                    <h3 className="mt-2 font-semibold">{item.title}</h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> {item.duration}
                  </div>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>

                <div className="mt-4 space-y-3 text-sm">
                  <RoadmapList icon={BookOpen} label="Skills to learn" items={item.skillsToLearn} color="var(--neon-blue)" />
                  <RoadmapList icon={FolderGit2} label="Recommended projects" items={item.recommendedProjects} color="var(--neon-purple)" />
                  <RoadmapList icon={Award} label="Certifications" items={item.suggestedCertifications} color="var(--neon-cyan)" />
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{item.progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.progress}%` }}
                      transition={{ duration: 0.7 }}
                      className="h-full rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-purple)]"
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={item.progress}
                    onChange={(e) => setProgress(item.id, Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--primary)]"
                    aria-label={`Update progress for ${item.title}`}
                  />
                </div>
              </GlassCard>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function RoadmapList({
  icon: Icon,
  label,
  items,
  color,
}: {
  icon: React.ElementType
  label: string
  items: string[]
  color: string
}) {
  if (!items.length) return null
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Icon className="h-3.5 w-3.5" style={{ color }} />
        {label}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <span key={it} className="rounded-md bg-card/70 px-2 py-0.5 text-xs">
            {it}
          </span>
        ))}
      </div>
    </div>
  )
}
