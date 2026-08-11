import type { AppData, DreamRole, Skill } from "./types"
import { DREAM_ROLES } from "./sample-data"

export function getRole(roleId: string): DreamRole {
  return DREAM_ROLES.find((r) => r.id === roleId) ?? DREAM_ROLES[0]
}

export type GapResult = {
  matching: { name: string; level: number; importance: number }[]
  missing: { name: string; importance: number }[]
  matchPercent: number
  priority: { name: string; importance: number }[]
}

export function computeGap(data: AppData, roleId: string): GapResult {
  const role = getRole(roleId)
  const skillMap = new Map(data.skills.map((s) => [s.name.toLowerCase(), s]))

  const matching: GapResult["matching"] = []
  const missing: GapResult["missing"] = []

  for (const req of role.requiredSkills) {
    const owned = skillMap.get(req.name.toLowerCase())
    if (owned && owned.level >= 40) {
      matching.push({ name: req.name, level: owned.level, importance: req.importance })
    } else if (owned) {
      // owned but weak — counts as partial gap, treat as missing priority
      missing.push({ name: req.name, importance: req.importance })
    } else {
      missing.push({ name: req.name, importance: req.importance })
    }
  }

  const totalImportance = role.requiredSkills.reduce((a, r) => a + r.importance, 0)
  const earned = matching.reduce((a, m) => a + m.importance * (m.level / 100), 0)
  const matchPercent = Math.round((earned / totalImportance) * 100)

  const priority = [...missing].sort((a, b) => b.importance - a.importance).slice(0, 4)

  return { matching, missing, matchPercent, priority }
}

export function categoryBreakdown(skills: Skill[]) {
  const map = new Map<string, { total: number; count: number }>()
  for (const s of skills) {
    const cur = map.get(s.category) ?? { total: 0, count: 0 }
    cur.total += s.level
    cur.count += 1
    map.set(s.category, cur)
  }
  return Array.from(map.entries()).map(([category, v]) => ({
    category,
    avg: Math.round(v.total / v.count),
    count: v.count,
  }))
}

export function averageLevel(skills: Skill[]): number {
  if (!skills.length) return 0
  return Math.round(skills.reduce((a, s) => a + s.level, 0) / skills.length)
}
