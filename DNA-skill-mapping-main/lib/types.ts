export type Skill = {
  id: string
  name: string
  level: number // 0-100
  category: "Technical" | "AI/ML" | "Data" | "Soft" | "Tools"
  technologies: string[]
  projects: string[]
}

export type Project = {
  id: string
  title: string
  description: string
  technologies: string[]
  status: "Completed" | "In Progress" | "Planned"
  relevance: number // 0-100
}

export type Certification = {
  id: string
  name: string
  issuer: string
  date: string
}

export type RoadmapItem = {
  id: string
  title: string
  description: string
  skillsToLearn: string[]
  recommendedProjects: string[]
  suggestedCertifications: string[]
  duration: string
  priority: "High" | "Medium" | "Low"
  progress: number
}

export type NotificationItem = {
  id: string
  title: string
  message: string
  time: string
  read: boolean
  type: "info" | "success" | "update"
}

export type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
  time: string
}

export type UserProfile = {
  fullName: string
  email: string
  password: string
  careerGoal: string
  github: string
  linkedin: string
  portfolio: string
  resumeName: string
  avatarSeed: string
  bio: string
}

export type AppData = {
  profile: UserProfile
  skills: Skill[]
  projects: Project[]
  certifications: Certification[]
  interests: string[]
  roadmap: RoadmapItem[]
  notifications: NotificationItem[]
  chatHistory: ChatMessage[]
  targetRole: string
}

export type DreamRole = {
  id: string
  name: string
  requiredSkills: { name: string; importance: number }[]
}
