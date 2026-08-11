"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Dna,
  Target,
  Map,
  Bot,
  ShieldCheck,
  Sparkles,
  FileText,
  Quote,
} from "lucide-react"
import { Github, Linkedin } from "@/components/shared/icons"
import { AnimatedBackground } from "@/components/shared/animated-background"
import { Logo } from "@/components/shared/logo"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/components/providers/auth-provider"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

const FEATURES = [
  { icon: Dna, title: "AI Skill Genome", desc: "Your skills rendered as a living DNA double-helix you can explore node by node." },
  { icon: Target, title: "Skill Gap Analysis", desc: "Compare your genome against any dream role and see exactly what's missing." },
  { icon: Map, title: "Personalized Roadmap", desc: "Curated skills, projects and certifications with realistic timelines." },
  { icon: Bot, title: "AI Career Assistant", desc: "A context-aware chatbot that understands your profile and goals." },
  { icon: Sparkles, title: "Career Intelligence", desc: "Live stats and insights that turn raw data into actionable direction." },
  { icon: ShieldCheck, title: "Private by Design", desc: "Everything runs locally in your browser. Your data never leaves your device." },
]

const SOURCES = [
  { icon: Github, label: "GitHub" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: FileText, label: "Resume" },
  { icon: Sparkles, label: "Skills & Interests" },
]

const TESTIMONIALS = [
  { name: "Priya Sharma", role: "ML Engineer @ Fintech", quote: "The DNA genome made my strengths and gaps obvious in seconds. I landed interviews within weeks." },
  { name: "Daniel Okafor", role: "Full-Stack Developer", quote: "The roadmap felt like a personal mentor. Every recommendation was relevant to my actual goals." },
  { name: "Mei Lin", role: "Final-Year CS Student", quote: "Visually stunning and genuinely useful. It's the most impressive career tool I've used." },
]

export function LandingPage() {
  const router = useRouter()
  const { startDemo } = useAuth()

  function handleDemo() {
    startDemo()
    router.push("/dashboard")
  }

  return (
    <div className="relative min-h-dvh">
      <AnimatedBackground />

      {/* Nav */}
      <header className="sticky top-0 z-40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#about" className="transition-colors hover:text-foreground">About</a>
            <a href="#testimonials" className="transition-colors hover:text-foreground">Testimonials</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild size="sm" className="neon-border">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 text-center md:pt-24">
        <motion.div initial="hidden" animate="show" variants={fadeUp} custom={0}>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-[var(--neon-cyan)]" />
            AI-powered career intelligence
          </span>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={1}
          className="mx-auto mt-6 max-w-4xl text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl"
        >
          Visualize Your Career Like a{" "}
          <span className="gradient-text neon-text">Living Genome</span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={2}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          AI-powered career intelligence and skill mapping platform. Turn your GitHub, LinkedIn,
          resume and skills into a stunning DNA-style skill genome, gap analysis and personalized roadmap.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={3}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button size="lg" className="neon-border w-full sm:w-auto" onClick={handleDemo}>
            Try Demo
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
            <Link href="/signup">Create Free Account</Link>
          </Button>
        </motion.div>

        {/* Data sources */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          custom={4}
          className="mx-auto mt-14 flex max-w-2xl flex-wrap items-center justify-center gap-3"
        >
          {SOURCES.map((s) => (
            <div key={s.label} className="flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-muted-foreground">
              <s.icon className="h-4 w-4 text-primary" />
              {s.label}
            </div>
          ))}
        </motion.div>

        {/* Floating helix preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="relative mx-auto mt-16 h-44 w-full max-w-3xl"
        >
          <HelixPreview />
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading
          eyebrow="Capabilities"
          title="Everything you need to decode your career"
          subtitle="A complete, research-grade toolkit that transforms scattered data into a clear path forward."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              custom={i}
              className="group glass rounded-2xl p-6 transition-all hover:-translate-y-1 hover:neon-border"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary transition-colors group-hover:bg-primary/25">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp}>
            <SectionHeading
              align="left"
              eyebrow="The platform"
              title="Your skills, sequenced like DNA"
              subtitle="GenomeAI treats each capability as a base pair in your professional genome. The result is an intuitive, scientific view of who you are as a builder — and where you're headed next."
            />
            <ul className="mt-8 space-y-4">
              {[
                "Aggregate GitHub, LinkedIn, resume and self-reported skills",
                "Generate an interactive DNA double-helix of your abilities",
                "Identify gaps against real-world target roles",
                "Receive a prioritized, time-boxed learning roadmap",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/20 text-primary">
                    <Sparkles className="h-3 w-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl p-8"
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: "10+", v: "Skill dimensions" },
                { k: "3", v: "Dream-role templates" },
                { k: "100%", v: "Local & private" },
                { k: "Live", v: "Career insights" },
              ].map((stat) => (
                <div key={stat.v} className="rounded-2xl bg-card/60 p-5 text-center">
                  <div className="gradient-text text-3xl font-semibold">{stat.k}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{stat.v}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-6xl px-4 py-20">
        <SectionHeading eyebrow="Loved by builders" title="What people are saying" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              key={t.name}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="glass rounded-2xl p-6"
            >
              <Quote className="h-6 w-6 text-primary/70" />
              <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">{t.quote}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[var(--neon-blue)] to-[var(--neon-purple)] text-xs font-semibold text-primary-foreground">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl glass-strong p-10 text-center md:p-16"
        >
          <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-[var(--neon-purple)] opacity-25 blur-3xl" />
          <div className="absolute -bottom-24 -right-10 h-60 w-60 rounded-full bg-[var(--neon-blue)] opacity-25 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              Ready to sequence your career genome?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
              Start free, explore the demo, and watch your skills come alive.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" className="neon-border w-full sm:w-auto" onClick={handleDemo}>
                Try Demo
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
              <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
                <Link href="/signup">Sign Up Free</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-border/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row">
          <Logo />
          <p>Built as a final-year engineering project — GenomeAI.</p>
        </div>
      </footer>
    </div>
  )
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string
  title: string
  subtitle?: string
  align?: "center" | "left"
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl text-left"}>
      <span className="text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</span>
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{subtitle}</p>}
    </div>
  )
}

function HelixPreview() {
  const pairs = Array.from({ length: 18 })
  return (
    <svg viewBox="0 0 800 160" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--neon-blue)" />
          <stop offset="100%" stopColor="var(--neon-purple)" />
        </linearGradient>
      </defs>
      {pairs.map((_, i) => {
        const x = parseFloat(((i / (pairs.length - 1)) * 800).toFixed(3))
        const y1 = parseFloat((80 + Math.sin((i / pairs.length) * Math.PI * 4) * 50).toFixed(3))
        const y2 = parseFloat((80 - Math.sin((i / pairs.length) * Math.PI * 4) * 50).toFixed(3))
        return (
          <g key={i}>
            <line x1={x} y1={y1} x2={x} y2={y2} stroke="url(#g1)" strokeWidth="1.5" opacity="0.5" />
            <circle cx={x} cy={y1} r="4" fill="var(--neon-cyan)">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" begin={`${i * 0.1}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={x} cy={y2} r="4" fill="var(--neon-purple)">
              <animate attributeName="opacity" values="1;0.4;1" dur="3s" begin={`${i * 0.1}s`} repeatCount="indefinite" />
            </circle>
          </g>
        )
      })}
    </svg>
  )
}
