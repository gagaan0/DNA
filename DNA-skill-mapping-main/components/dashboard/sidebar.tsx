"use client"

import { motion } from "framer-motion"
import {
  LayoutDashboard,
  User,
  Dna,
  Target,
  Map,
  Bell,
  Bot,
  Settings,
  LogOut,
  X,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { Logo } from "@/components/shared/logo"
import { useDashboard, type Section } from "@/components/dashboard/dashboard-context"
import { useAuth } from "@/components/providers/auth-provider"
import { cn } from "@/lib/utils"

const NAV: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "profile", label: "Profile", icon: User },
  { id: "genome", label: "Skill Genome", icon: Dna },
  { id: "gap", label: "Skill Gap Analysis", icon: Target },
  { id: "roadmap", label: "Learning Roadmap", icon: Map },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "chatbot", label: "Chatbot", icon: Bot },
  { id: "settings", label: "Settings", icon: Settings },
]

export function Sidebar() {
  const { section, setSection, sidebarOpen, setSidebarOpen } = useDashboard()
  const { logout, data, isDemo } = useAuth()
  const router = useRouter()

  const unread = data?.notifications.filter((n) => !n.read).length ?? 0

  function go(id: Section) {
    setSection(id)
    setSidebarOpen(false)
  }

  function handleLogout() {
    logout()
    router.push("/")
  }

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border/60 bg-sidebar/80 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Logo />
          <button
            className="text-muted-foreground lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isDemo && (
          <div className="mx-4 mb-3 rounded-lg border border-[var(--neon-cyan)]/40 bg-[var(--neon-cyan)]/10 px-3 py-2 text-xs text-[var(--neon-cyan)]">
            Demo Mode active
          </div>
        )}

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 scrollbar-thin">
          {NAV.map((item) => {
            const active = section === item.id
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={cn(
                  "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl bg-primary/15 neon-border"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <item.icon className={cn("relative h-[18px] w-[18px]", active && "text-primary")} />
                <span className="relative font-medium">{item.label}</span>
                {item.id === "notifications" && unread > 0 && (
                  <span className="relative ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                    {unread}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        <div className="border-t border-border/60 p-3">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive"
          >
            <LogOut className="h-[18px] w-[18px]" />
            <span className="font-medium">{isDemo ? "Exit Demo Mode" : "Log Out"}</span>
          </button>
        </div>
      </aside>
    </>
  )
}
