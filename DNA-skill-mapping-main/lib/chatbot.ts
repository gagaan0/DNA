import type { AppData } from "./types"

function topSkills(data: AppData, n = 3) {
  return [...data.skills].sort((a, b) => b.level - a.level).slice(0, n).map((s) => s.name)
}

function weakSkills(data: AppData, n = 3) {
  return [...data.skills].sort((a, b) => a.level - b.level).slice(0, n).map((s) => s.name)
}

export function generateBotReply(input: string, data: AppData): string {
  const q = input.toLowerCase()
  const name = data.profile.fullName.split(" ")[0]

  if (/(genome|dna|helix|visualis|visualiz)/.test(q)) {
    return `The Skill Genome maps each of your skills as a base pair on a DNA double-helix, ${name}. Each node's size and glow reflect your proficiency (0-100%), and the connecting strands represent how skills reinforce one another. Hover any node to see related technologies and projects. Right now your strongest strands are ${topSkills(data).join(", ")}.`
  }
  if (/(where|stored|storage|data|privacy|save)/.test(q)) {
    return `All of your data lives privately in your own browser using localStorage, ${name}. Nothing is sent to an external server or database, so the platform works fully offline and your profile, skills, roadmap, and chat history persist across refreshes on this device.`
  }
  if (/(gap|missing|dream role|target role)/.test(q)) {
    const weak = weakSkills(data)
    return `Skill Gap Analysis compares your current genome against your target role's required skills. It highlights matching skills in green and missing ones in red, then computes an overall match percentage. To close your biggest gaps, prioritize ${weak.join(", ")} — these have the highest impact on your readiness.`
  }
  if (/(roadmap|learn|path|plan)/.test(q)) {
    const next = data.roadmap[0]
    return `Your roadmap is generated from your skill gaps and career goal of "${data.profile.careerGoal}". Each card lists skills to learn, recommended projects, certifications, and an estimated duration. Your top priority right now is "${next?.title ?? "building core skills"}" (${next?.duration ?? "a few weeks"}).`
  }
  if (/(ai engineer|ml engineer|suggest skill|what skill|recommend)/.test(q)) {
    return `For an AI / ML Engineer path I'd recommend strengthening: Deep Learning, MLOps, Statistics, and advanced Python. You already have a solid base in ${topSkills(data).join(", ")}, so layering production and research skills on top will make you highly competitive.`
  }
  if (/(project|portfolio)/.test(q)) {
    const proj = data.projects[0]
    return `You have ${data.projects.length} projects tracked. Your most relevant is "${proj?.title}" (${proj?.relevance}% relevance) built with ${proj?.technologies.join(", ")}. Strong projects like the AI Resume Analyzer demonstrate end-to-end ML and product skills that recruiters value.`
  }
  if (/(skill|strength|good at|best)/.test(q)) {
    return `Your strongest skills are ${topSkills(data).join(", ")}. The areas with the most room to grow are ${weakSkills(data).join(", ")}. Focusing on the weaker ones will give your genome the most balanced, well-rounded shape.`
  }
  if (/(dashboard|navigate|how to use|feature)/.test(q)) {
    return `The dashboard has everything you need: an overview with live stats, your Profile, the DNA Skill Genome, Skill Gap Analysis, a Learning Roadmap, Notifications, this Chatbot, and Settings. Use the sidebar to switch sections and the top search bar to jump to any skill, project, or roadmap item.`
  }
  if (/(hello|hi|hey|help|what can you)/.test(q)) {
    return `Hi ${name}! I'm your GenomeAI assistant. Ask me about your Skill Genome, where your data is stored, your skill gaps, your roadmap, your projects, or which skills to learn next. Try one of the quick prompts below.`
  }
  return `Great question, ${name}. Based on your genome, your strengths are ${topSkills(data).join(", ")} and your growth areas are ${weakSkills(data).join(", ")}. Ask me about your Skill Genome, data storage, skill gaps, roadmap, or projects and I'll give you tailored guidance.`
}

export const QUICK_PROMPTS = [
  "How does Skill Genome work?",
  "Where is my data stored?",
  "Suggest skills for AI engineer",
  "How does roadmap generation work?",
  "What are my biggest skill gaps?",
]
