"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AlertCircle, Loader2, Upload, Check } from "lucide-react"
import { AuthShell } from "@/components/auth/auth-shell"
import { TagInput } from "@/components/auth/tag-input"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/components/providers/auth-provider"
import type { UserProfile } from "@/lib/types"

export function SignupForm() {
  const router = useRouter()
  const { signup } = useAuth()

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [careerGoal, setCareerGoal] = useState("")
  const [github, setGithub] = useState("")
  const [linkedin, setLinkedin] = useState("")
  const [portfolio, setPortfolio] = useState("")
  const [bio, setBio] = useState("")
  const [resumeName, setResumeName] = useState("")
  const [skills, setSkills] = useState<string[]>([])
  const [interests, setInterests] = useState<string[]>([])
  const [certifications, setCertifications] = useState<string[]>([])

  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    if (password.length < 4) {
      setError("Password must be at least 4 characters.")
      return
    }
    setLoading(true)
    setTimeout(() => {
      const profile: UserProfile = {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        careerGoal: careerGoal.trim() || "Software Engineer",
        github: github.trim(),
        linkedin: linkedin.trim(),
        portfolio: portfolio.trim(),
        resumeName: resumeName || "resume.pdf",
        avatarSeed: fullName.trim() || email,
        bio: bio.trim() || "Aspiring technologist building a standout career genome.",
      }
      const res = signup(profile, { skills, interests, certifications })
      if (!res.ok) {
        setError(res.error ?? "Unable to create account.")
        setLoading(false)
        return
      }
      router.push("/dashboard")
    }, 400)
  }

  return (
    <AuthShell
      wide
      title="Create your account"
      subtitle="Tell us about yourself so we can sequence your career genome."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && (
          <div className="flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="fullName" label="Full Name" required value={fullName} onChange={setFullName} placeholder="Ada Lovelace" />
          <Field id="email" label="Email" type="email" required value={email} onChange={setEmail} placeholder="you@example.com" />
          <Field id="password" label="Password" type="password" required value={password} onChange={setPassword} placeholder="••••••••" />
          <Field id="careerGoal" label="Career Goal" value={careerGoal} onChange={setCareerGoal} placeholder="ML Engineer" />
          <Field id="github" label="GitHub Link" value={github} onChange={setGithub} placeholder="https://github.com/you" />
          <Field id="linkedin" label="LinkedIn Link" value={linkedin} onChange={setLinkedin} placeholder="https://linkedin.com/in/you" />
        </div>

        <Field id="portfolio" label="Portfolio Link" value={portfolio} onChange={setPortfolio} placeholder="https://yoursite.dev" />

        {/* Resume upload */}
        <div className="flex flex-col gap-2">
          <Label htmlFor="resume">Resume Upload</Label>
          <input
            ref={fileRef}
            id="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => setResumeName(e.target.files?.[0]?.name ?? "")}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-3 rounded-lg border border-dashed border-input bg-input/20 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
          >
            {resumeName ? <Check className="h-4 w-4 text-[var(--neon-cyan)]" /> : <Upload className="h-4 w-4" />}
            {resumeName || "Click to upload your resume (PDF, DOC)"}
          </button>
        </div>

        <TagInput id="skills" label="Skills" placeholder="Type a skill and press Enter" value={skills} onChange={setSkills} />
        <TagInput id="certifications" label="Certifications" placeholder="Add a certification and press Enter" value={certifications} onChange={setCertifications} />
        <TagInput id="interests" label="Interests" placeholder="Add an interest and press Enter" value={interests} onChange={setInterests} />

        <div className="flex flex-col gap-2">
          <Label htmlFor="bio">Short Bio</Label>
          <Textarea id="bio" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="A sentence or two about you..." rows={3} />
        </div>

        <Button type="submit" size="lg" className="neon-border mt-1" disabled={loading}>
          {loading && <Loader2 className="mr-1 h-4 w-4 animate-spin" />}
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {label} {required && <span className="text-primary">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}
