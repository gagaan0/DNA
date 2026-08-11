"use client"

import { useRouter } from "next/navigation"
import { Database, RefreshCw, Trash2, LogOut, Sparkles, ShieldCheck } from "lucide-react"
import { useAuth } from "@/components/providers/auth-provider"
import { SectionHeader, GlassCard } from "@/components/dashboard/ui-bits"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export function SettingsSection() {
  const { data, updateData, isDemo, loadDemoData, clearDemoData, logout } = useAuth()
  const router = useRouter()
  const [name, setName] = useState(data?.profile.fullName ?? "")
  const [goal, setGoal] = useState(data?.profile.careerGoal ?? "")
  const [saved, setSaved] = useState(false)

  if (!data) return null

  function saveProfile() {
    updateData((prev) => ({ ...prev, profile: { ...prev.profile, fullName: name, careerGoal: goal } }))
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  function handleLogout() {
    logout()
    router.push("/")
  }

  return (
    <div>
      <SectionHeader title="Settings" description="Manage your profile, demo data and session." />

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <h3 className="mb-4 font-semibold">Profile details</h3>
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="set-name">Full name</Label>
              <Input id="set-name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="set-goal">Career goal</Label>
              <Input id="set-goal" value={goal} onChange={(e) => setGoal(e.target.value)} />
            </div>
            <Button onClick={saveProfile} className="neon-border">
              {saved ? "Saved!" : "Save changes"}
            </Button>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-4 flex items-center gap-2">
            <Database className="h-4 w-4 text-primary" />
            <h3 className="font-semibold">Demo data</h3>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Populate the dashboard with a rich professional sample, or reset it to a clean slate to add your own information.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={loadDemoData}>
              <RefreshCw className="mr-1 h-4 w-4" /> Load demo data
            </Button>
            <Button variant="secondary" size="sm" onClick={clearDemoData}>
              <Trash2 className="mr-1 h-4 w-4" /> Clear data
            </Button>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[var(--neon-cyan)]" />
            <h3 className="font-semibold">Privacy</h3>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            GenomeAI runs entirely in your browser. Your profile, skills, roadmap and chat history stay on this device and persist across refreshes — nothing is uploaded to a server.
          </p>
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-[var(--neon-cyan)]/10 px-3 py-2 text-sm text-[var(--neon-cyan)]">
            <Sparkles className="h-4 w-4" /> 100% local & private
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="mb-3 font-semibold">Session</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {isDemo ? "You're exploring in demo mode." : `Signed in as ${data.profile.email}.`}
          </p>
          <Button variant="secondary" size="sm" className="mt-4 text-destructive hover:bg-destructive/15" onClick={handleLogout}>
            <LogOut className="mr-1 h-4 w-4" /> {isDemo ? "Exit demo mode" : "Log out"}
          </Button>
        </GlassCard>
      </div>
    </div>
  )
}
