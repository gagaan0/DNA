"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { useAuth } from "@/components/providers/auth-provider"
import { DashboardProvider, useDashboard } from "@/components/dashboard/dashboard-context"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { AnimatedBackground } from "@/components/shared/animated-background"
import { ChatWidget } from "@/components/dashboard/chat-widget"
import { OverviewSection } from "@/components/dashboard/sections/overview-section"
import { ProfileSection } from "@/components/dashboard/sections/profile-section"
import { GenomeSection } from "@/components/dashboard/sections/genome-section"
import { GapSection } from "@/components/dashboard/sections/gap-section"
import { RoadmapSection } from "@/components/dashboard/sections/roadmap-section"
import { NotificationsSection } from "@/components/dashboard/sections/notifications-section"
import { ChatbotSection } from "@/components/dashboard/sections/chatbot-section"
import { SettingsSection } from "@/components/dashboard/sections/settings-section"

export function DashboardShell() {
  const { ready, session } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (ready && !session) router.replace("/login")
  }, [ready, session, router])

  if (!ready || !session) {
    return (
      <div className="grid min-h-dvh place-items-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <DashboardProvider>
      <DashboardInner />
    </DashboardProvider>
  )
}

function DashboardInner() {
  const { section } = useDashboard()

  return (
    <div className="relative min-h-dvh">
      <AnimatedBackground />
      <Sidebar />
      <div className="lg:pl-72">
        <Topbar />
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {section === "dashboard" && <OverviewSection />}
              {section === "profile" && <ProfileSection />}
              {section === "genome" && <GenomeSection />}
              {section === "gap" && <GapSection />}
              {section === "roadmap" && <RoadmapSection />}
              {section === "notifications" && <NotificationsSection />}
              {section === "chatbot" && <ChatbotSection />}
              {section === "settings" && <SettingsSection />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <ChatWidget />
    </div>
  )
}
