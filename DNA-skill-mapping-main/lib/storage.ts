import type { AppData, UserProfile } from "./types"

const KEYS = {
  users: "genomeai:users",
  session: "genomeai:session",
  data: "genomeai:data:",
  demo: "genomeai:demo",
} as const

type StoredUser = {
  profile: UserProfile
}

function isBrowser() {
  return typeof window !== "undefined"
}

/* ---------- Generic helpers ---------- */
export function saveJSON<T>(key: string, value: T): void {
  if (!isBrowser()) return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* ignore quota errors */
  }
}

export function loadJSON<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function removeKey(key: string): void {
  if (!isBrowser()) return
  window.localStorage.removeItem(key)
}

/* ---------- Users / Auth ---------- */
export function getUsers(): Record<string, StoredUser> {
  return loadJSON<Record<string, StoredUser>>(KEYS.users, {})
}

export function registerUser(profile: UserProfile): { ok: boolean; error?: string } {
  const users = getUsers()
  const email = profile.email.toLowerCase()
  if (users[email]) return { ok: false, error: "An account with this email already exists." }
  users[email] = { profile }
  saveJSON(KEYS.users, users)
  return { ok: true }
}

export function verifyLogin(email: string, password: string): { ok: boolean; error?: string } {
  const users = getUsers()
  const user = users[email.toLowerCase()]
  if (!user) return { ok: false, error: "No account found with this email." }
  if (user.profile.password !== password) return { ok: false, error: "Incorrect password." }
  return { ok: true }
}

/* ---------- Session ---------- */
export type Session = { email: string; demo: boolean }

export function getSession(): Session | null {
  return loadJSON<Session | null>(KEYS.session, null)
}

export function setSession(session: Session): void {
  saveJSON(KEYS.session, session)
}

export function clearSession(): void {
  removeKey(KEYS.session)
}

/* ---------- App data (per user) ---------- */
export function dataKeyFor(email: string, demo: boolean): string {
  return demo ? KEYS.demo : KEYS.data + email.toLowerCase()
}

export function saveAppData(session: Session, data: AppData): void {
  saveJSON(dataKeyFor(session.email, session.demo), data)
}

export function loadAppData(session: Session): AppData | null {
  return loadJSON<AppData | null>(dataKeyFor(session.email, session.demo), null)
}

export function clearAppData(session: Session): void {
  removeKey(dataKeyFor(session.email, session.demo))
}
