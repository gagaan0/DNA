"use client"

import { Globe, FileText, Mail, Target, Award, FolderGit2 } from "lucide-react"
import { Github, Linkedin } from "@/components/shared/icons"
import { motion } from "framer-motion"
import { useAuth } from "@/components/providers/auth-provider"
import { SectionHeader, GlassCard } from "@/components/dashboard/ui-bits"
import { UserAvatar } from "@/components/dashboard/user-avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const STATUS_STYLES: Record<string, string> = {
  Completed: "bg-[var(--neon-cyan)]/15 text-[var(--neon-cyan)] border-[var(--neon-cyan)]/30",
  "In Progress": "bg-primary/15 text-primary border-primary/30",
  Planned: "bg-[var(--neon-purple)]/15 text-[var(--neon-purple)] border-[var(--neon-purple)]/30",
}

export function ProfileSection() {
  const { data } = useAuth()
  if (!data) return null
  const p = data.profile

  const links = [
    { icon: Github, label: "GitHub", href: p.github },
    { icon: Linkedin, label: "LinkedIn", href: p.linkedin },
    { icon: Globe, label: "Portfolio", href: p.portfolio },
  ].filter((l) => l.href)

  return (
    <div>
      <SectionHeader title="Profile" description="Your professional identity and project portfolio." />

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <UserAvatar size={88} className="neon-border" />
            <h3 className="mt-4 text-xl font-semibold">{p.fullName}</h3>
            <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Mail className="h-3.5 w-3.5" /> {p.email}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1.5 text-sm text-primary">
              <Target className="h-4 w-4" /> {p.careerGoal}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.bio}</p>

            <div className="mt-5 flex w-full flex-col gap-2">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-lg bg-card/60 px-3 py-2 text-sm transition-colors hover:bg-primary/15"
                >
                  <l.icon className="h-4 w-4 text-primary" />
                  <span className="flex-1 truncate text-left">{l.label}</span>
                </a>
              ))}
              <div className="flex items-center gap-3 rounded-lg bg-card/60 px-3 py-2 text-sm">
                <FileText className="h-4 w-4 text-primary" />
                <span className="flex-1 truncate text-left">{p.resumeName}</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="lg:col-span-2">
          {/* Interests + certs */}
          <div className="grid gap-6 sm:grid-cols-2">
            <GlassCard>
              <h3 className="mb-3 font-semibold">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {data.interests.length ? (
                  data.interests.map((i) => (
                    <Badge key={i} variant="secondary" className="bg-secondary/80">
                      {i}
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No interests added yet.</p>
                )}
              </div>
            </GlassCard>

            <GlassCard>
              <div className="mb-3 flex items-center gap-2">
                <Award className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Certifications</h3>
              </div>
              <div className="space-y-2">
                {data.certifications.length ? (
                  data.certifications.map((c) => (
                    <div key={c.id} className="rounded-lg bg-card/60 px-3 py-2 text-sm">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.issuer} · {c.date}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No certifications added yet.</p>
                )}
              </div>
            </GlassCard>
          </div>

          {/* Projects */}
          <GlassCard className="mt-6">
            <div className="mb-4 flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-primary" />
              <h3 className="font-semibold">Projects</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {data.projects.map((proj, i) => (
                <motion.div
                  key={proj.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="rounded-xl border border-border/60 bg-card/50 p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium">{proj.title}</h4>
                    <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-[11px]", STATUS_STYLES[proj.status])}>
                      {proj.status}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{proj.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.technologies.map((t) => (
                      <span key={t} className="rounded-md bg-secondary/70 px-2 py-0.5 text-[11px] text-secondary-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${proj.relevance}%` }} />
                    </div>
                    <span className="text-[11px] text-muted-foreground">{proj.relevance}% relevance</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
