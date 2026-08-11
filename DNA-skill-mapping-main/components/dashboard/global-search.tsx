"use client"

import { useMemo, useRef, useState } from "react"
import { Search, Dna, Target, Map, Award, Bell, FolderGit2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "@/components/providers/auth-provider"
import { useDashboard, type Section } from "@/components/dashboard/dashboard-context"
import { Input } from "@/components/ui/input"

type Result = {
  id: string
  label: string
  category: string
  section: Section
  icon: typeof Search
}

export function GlobalSearch() {
  const { data } = useAuth()
  const { setSection } = useDashboard()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const index = useMemo<Result[]>(() => {
    if (!data) return []
    const items: Result[] = []
    data.skills.forEach((s) => items.push({ id: `skill-${s.id}`, label: s.name, category: "Skill", section: "genome", icon: Dna }))
    data.projects.forEach((p) => items.push({ id: `proj-${p.id}`, label: p.title, category: "Project", section: "profile", icon: FolderGit2 }))
    data.certifications.forEach((c) => items.push({ id: `cert-${c.id}`, label: c.name, category: "Certification", section: "profile", icon: Award }))
    data.notifications.forEach((n) => items.push({ id: `notif-${n.id}`, label: n.title, category: "Notification", section: "notifications", icon: Bell }))
    data.roadmap.forEach((r) => items.push({ id: `road-${r.id}`, label: r.title, category: "Roadmap", section: "roadmap", icon: Map }))
    items.push({ id: "gap", label: "Skill Gap Analysis", category: "Tool", section: "gap", icon: Target })
    return items
  }, [data])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return index.filter((i) => i.label.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)).slice(0, 8)
  }, [query, index])

  function choose(r: Result) {
    setSection(r.section)
    setQuery("")
    setOpen(false)
  }

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            blurTimer.current = setTimeout(() => setOpen(false), 150)
          }}
          placeholder="Search skills, projects, roadmap..."
          className="h-10 bg-card/60 pl-9"
          aria-label="Global search"
        />
      </div>

      <AnimatePresence>
        {open && query.trim() && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl glass-strong p-1.5 shadow-2xl"
            onMouseDown={(e) => {
              if (blurTimer.current) clearTimeout(blurTimer.current)
              e.preventDefault()
            }}
          >
            {results.length === 0 ? (
              <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                No results for &ldquo;{query}&rdquo;
              </div>
            ) : (
              results.map((r) => (
                <button
                  key={r.id}
                  onClick={() => choose(r)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-primary/15"
                >
                  <r.icon className="h-4 w-4 text-primary" />
                  <span className="flex-1 truncate">{r.label}</span>
                  <span className="text-xs text-muted-foreground">{r.category}</span>
                </button>
              ))
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
