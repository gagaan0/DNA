"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { AnimatedBackground } from "@/components/shared/animated-background"
import { Logo } from "@/components/shared/logo"

export function AuthShell({
  title,
  subtitle,
  children,
  wide = false,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
  wide?: boolean
}) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      <AnimatedBackground />
      <header className="mx-auto w-full max-w-6xl px-4 py-5">
        <Link href="/" aria-label="Back to home">
          <Logo />
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`glass-strong w-full rounded-3xl p-7 md:p-9 ${wide ? "max-w-2xl" : "max-w-md"}`}
        >
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </motion.div>
      </main>
    </div>
  )
}
