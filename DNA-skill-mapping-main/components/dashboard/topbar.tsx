"use client"

import { Menu } from "lucide-react"
import { useDashboard, SECTION_LABELS } from "@/components/dashboard/dashboard-context"
import { GlobalSearch } from "@/components/dashboard/global-search"
import { NotificationBell } from "@/components/dashboard/notification-bell"
import { useAuth } from "@/components/providers/auth-provider"
import { UserAvatar } from "@/components/dashboard/user-avatar"

export function Topbar() {
  const { section, setSidebarOpen } = useDashboard()
  const { data } = useAuth()

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
        <button
          className="grid h-10 w-10 place-items-center rounded-xl bg-card/60 text-muted-foreground lg:hidden"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="hidden min-w-0 md:block">
          <p className="text-xs text-muted-foreground">Section</p>
          <h1 className="truncate text-base font-semibold">{SECTION_LABELS[section]}</h1>
        </div>

        <div className="flex flex-1 justify-center px-2">
          <GlobalSearch />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <NotificationBell />
          <div className="hidden items-center gap-2 rounded-xl bg-card/60 py-1.5 pl-1.5 pr-3 sm:flex">
            <UserAvatar size={32} />
            <div className="min-w-0">
              <p className="max-w-32 truncate text-sm font-medium leading-tight">{data?.profile.fullName}</p>
              <p className="max-w-32 truncate text-xs leading-tight text-muted-foreground">{data?.profile.careerGoal}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
