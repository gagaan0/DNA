"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { SectionHeader, GlassCard } from "@/components/dashboard/ui-bits"
import { DnaHelix } from "@/components/dashboard/dna-helix"

const LEGEND = [
  { label: "Technical", color: "var(--neon-blue)" },
  { label: "AI/ML", color: "var(--neon-purple)" },
  { label: "Data", color: "var(--neon-cyan)" },
  { label: "Soft", color: "var(--chart-4)" },
  { label: "Tools", color: "var(--chart-5)" },
]

export function GenomeSection() {
  const { data } = useAuth()
  if (!data) return null

  return (
    <div>
      <SectionHeader
        title="Skill Genome"
        description="Your skills sequenced as a living DNA double-helix. Hover any base pair to explore details."
      />

      <div className="mb-4 flex flex-wrap gap-3">
        {LEGEND.map((l) => (
          <div key={l.label} className="flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: l.color, boxShadow: `0 0 8px ${l.color}` }} />
            {l.label}
          </div>
        ))}
      </div>

      <GlassCard className="overflow-hidden p-2 sm:p-4">
        <DnaHelix skills={data.skills} />
      </GlassCard>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Node size reflects proficiency · glowing rungs connect paired strands · {data.skills.length} skills sequenced
      </p>
    </div>
  )
}
