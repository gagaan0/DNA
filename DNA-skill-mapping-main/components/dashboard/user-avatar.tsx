"use client"

import { useAuth } from "@/components/providers/auth-provider"
import { cn } from "@/lib/utils"

export function UserAvatar({ size = 36, className }: { size?: number; className?: string }) {
  const { data } = useAuth()
  const name = data?.profile.fullName ?? "User"
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase()

  return (
    <div
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] font-semibold text-primary-foreground",
        className,
      )}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      aria-hidden
    >
      {initials || "U"}
    </div>
  )
}
