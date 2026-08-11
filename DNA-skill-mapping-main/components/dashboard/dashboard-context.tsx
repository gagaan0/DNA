"use client"

import { createContext, useContext, useMemo, useState } from "react"

export type Section =
  | "dashboard"
  | "profile"
  | "genome"
  | "gap"
  | "roadmap"
  | "notifications"
  | "chatbot"
  | "settings"

type DashboardCtx = {
  section: Section
  setSection: (s: Section) => void
  sidebarOpen: boolean
  setSidebarOpen: (v: boolean) => void
}

const Ctx = createContext<DashboardCtx | null>(null)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [section, setSection] = useState<Section>("dashboard")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const value = useMemo(
    () => ({ section, setSection, sidebarOpen, setSidebarOpen }),
    [section, sidebarOpen],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useDashboard() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider")
  return ctx
}

export const SECTION_LABELS: Record<Section, string> = {
  dashboard: "Dashboard",
  profile: "Profile",
  genome: "Skill Genome",
  gap: "Skill Gap Analysis",
  roadmap: "Learning Roadmap",
  notifications: "Notifications",
  chatbot: "Chatbot",
  settings: "Settings",
}
