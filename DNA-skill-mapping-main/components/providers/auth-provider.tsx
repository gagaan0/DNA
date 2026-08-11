"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react"
import type { AppData, UserProfile } from "@/lib/types"
import {
  clearAppData,
  clearSession,
  getSession,
  loadAppData,
  registerUser,
  saveAppData,
  setSession,
  verifyLogin,
  type Session,
} from "@/lib/storage"
import { buildDemoData, emptyDataForProfile } from "@/lib/sample-data"

type AuthState = {
  ready: boolean
  session: Session | null
  data: AppData | null
  isDemo: boolean
  login: (email: string, password: string) => { ok: boolean; error?: string }
  signup: (
    profile: UserProfile,
    extras: { skills?: string[]; interests?: string[]; certifications?: string[] },
  ) => { ok: boolean; error?: string }
  startDemo: () => void
  loadDemoData: () => void
  clearDemoData: () => void
  logout: () => void
  updateData: (updater: (prev: AppData) => AppData) => void
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [session, setSessionState] = useState<Session | null>(null)
  const [data, setData] = useState<AppData | null>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Hydrate session on mount
  useEffect(() => {
    const s = getSession()
    if (s) {
      const d = loadAppData(s)
      if (d) {
        setSessionState(s)
        setData(d)
      } else if (s.demo) {
        const demo = buildDemoData()
        saveAppData(s, demo)
        setSessionState(s)
        setData(demo)
      } else {
        clearSession()
      }
    }
    setReady(true)
  }, [])

  // Persist data (debounced) whenever it changes
  useEffect(() => {
    if (!session || !data) return
    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      saveAppData(session, data)
    }, 250)
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current)
    }
  }, [session, data])

  const login = useCallback((email: string, password: string) => {
    const res = verifyLogin(email, password)
    if (!res.ok) return res
    const s: Session = { email: email.toLowerCase(), demo: false }
    let d = loadAppData(s)
    if (!d) {
      d = buildDemoData()
      saveAppData(s, d)
    }
    setSession(s)
    setSessionState(s)
    setData(d)
    return { ok: true }
  }, [])

  const signup: AuthState["signup"] = useCallback((profile, extras) => {
    const res = registerUser(profile)
    if (!res.ok) return res
    const s: Session = { email: profile.email.toLowerCase(), demo: false }
    const d = emptyDataForProfile(profile, extras)
    saveAppData(s, d)
    setSession(s)
    setSessionState(s)
    setData(d)
    return { ok: true }
  }, [])

  const startDemo = useCallback(() => {
    const s: Session = { email: "demo", demo: true }
    const d = buildDemoData()
    saveAppData(s, d)
    setSession(s)
    setSessionState(s)
    setData(d)
  }, [])

  const loadDemoData = useCallback(() => {
    if (!session) return
    const d = buildDemoData()
    saveAppData(session, d)
    setData(d)
  }, [session])

  const clearDemoData = useCallback(() => {
    if (!session) return
    const fresh: AppData = {
      ...buildDemoData(),
      skills: [],
      projects: [],
      certifications: [],
      roadmap: [],
      notifications: [],
      chatHistory: [],
    }
    saveAppData(session, fresh)
    setData(fresh)
  }, [session])

  const logout = useCallback(() => {
    if (session?.demo) clearAppData(session)
    clearSession()
    setSessionState(null)
    setData(null)
  }, [session])

  const updateData = useCallback((updater: (prev: AppData) => AppData) => {
    setData((prev) => (prev ? updater(prev) : prev))
  }, [])

  const value = useMemo<AuthState>(
    () => ({
      ready,
      session,
      data,
      isDemo: !!session?.demo,
      login,
      signup,
      startDemo,
      loadDemoData,
      clearDemoData,
      logout,
      updateData,
    }),
    [ready, session, data, login, signup, startDemo, loadDemoData, clearDemoData, logout, updateData],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
