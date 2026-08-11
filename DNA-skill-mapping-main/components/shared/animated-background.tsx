"use client"

import { motion } from "framer-motion"

/**
 * Futuristic animated background: grid, drifting neon orbs and subtle particles.
 * Purely decorative — pointer-events disabled.
 */
export function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Neon orbs */}
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[var(--neon-blue)] opacity-20 blur-3xl animate-float-slow" />
      <div
        className="absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-[var(--neon-purple)] opacity-20 blur-3xl animate-float-slow"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[var(--neon-cyan)] opacity-15 blur-3xl animate-float-slow"
        style={{ animationDelay: "6s" }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-primary/60"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={{ y: [0, -24, 0], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: p.d, repeat: Number.POSITIVE_INFINITY, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  )
}

const PARTICLES = Array.from({ length: 28 }).map((_, i) => ({
  x: (i * 37) % 100,
  y: (i * 53) % 100,
  d: 5 + ((i * 7) % 6),
  delay: (i % 10) * 0.4,
}))
