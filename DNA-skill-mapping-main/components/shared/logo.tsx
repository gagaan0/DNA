import { cn } from "@/lib/utils"

export function Logo({ className, withText = true }: { className?: string; withText?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] neon-border">
        <DnaMark className="h-5 w-5 text-primary-foreground" />
      </div>
      {withText && (
        <span className="text-lg font-semibold tracking-tight">
          Genome<span className="gradient-text">AI</span>
        </span>
      )}
    </div>
  )
}

export function DnaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M7 3c0 4 10 6 10 10S7 17 7 21"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M17 3c0 4-10 6-10 10s10 6 10 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M8.5 6.5h7M9 9.5h6M9 14.5h6M8.5 17.5h7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}
