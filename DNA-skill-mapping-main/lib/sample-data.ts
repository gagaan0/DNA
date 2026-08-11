import type { AppData, DreamRole, Skill } from "./types"

export const SAMPLE_SKILLS: Skill[] = [
  {
    id: "react",
    name: "React",
    level: 88,
    category: "Technical",
    technologies: ["Next.js", "Redux", "TypeScript"],
    projects: ["Skill Intelligence Dashboard", "AI Portfolio Tracker"],
  },
  {
    id: "python",
    name: "Python",
    level: 82,
    category: "Technical",
    technologies: ["FastAPI", "Pandas", "NumPy"],
    projects: ["AI Resume Analyzer", "Smart Career Recommendation System"],
  },
  {
    id: "sql",
    name: "SQL",
    level: 74,
    category: "Data",
    technologies: ["PostgreSQL", "BigQuery"],
    projects: ["Skill Intelligence Dashboard"],
  },
  {
    id: "ml",
    name: "Machine Learning",
    level: 70,
    category: "AI/ML",
    technologies: ["scikit-learn", "TensorFlow"],
    projects: ["Smart Career Recommendation System"],
  },
  {
    id: "node",
    name: "Node.js",
    level: 78,
    category: "Technical",
    technologies: ["Express", "Prisma"],
    projects: ["AI Portfolio Tracker"],
  },
  {
    id: "ai",
    name: "AI",
    level: 68,
    category: "AI/ML",
    technologies: ["LLMs", "Prompt Engineering"],
    projects: ["AI Resume Analyzer"],
  },
  {
    id: "leadership",
    name: "Leadership",
    level: 65,
    category: "Soft",
    technologies: ["Mentoring", "Agile"],
    projects: ["Skill Intelligence Dashboard"],
  },
  {
    id: "communication",
    name: "Communication",
    level: 80,
    category: "Soft",
    technologies: ["Technical Writing", "Presentations"],
    projects: ["AI Portfolio Tracker"],
  },
  {
    id: "d3",
    name: "D3.js",
    level: 60,
    category: "Tools",
    technologies: ["SVG", "Data Viz"],
    projects: ["Skill Intelligence Dashboard"],
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    level: 85,
    category: "Soft",
    technologies: ["Algorithms", "System Design"],
    projects: ["Smart Career Recommendation System"],
  },
]

export const DREAM_ROLES: DreamRole[] = [
  {
    id: "ml-engineer",
    name: "ML Engineer",
    requiredSkills: [
      { name: "Python", importance: 95 },
      { name: "Machine Learning", importance: 95 },
      { name: "AI", importance: 85 },
      { name: "SQL", importance: 70 },
      { name: "Problem Solving", importance: 80 },
      { name: "Deep Learning", importance: 85 },
      { name: "MLOps", importance: 70 },
      { name: "Statistics", importance: 75 },
    ],
  },
  {
    id: "fullstack",
    name: "Full Stack Developer",
    requiredSkills: [
      { name: "React", importance: 90 },
      { name: "Node.js", importance: 88 },
      { name: "SQL", importance: 80 },
      { name: "TypeScript", importance: 82 },
      { name: "Problem Solving", importance: 78 },
      { name: "Communication", importance: 70 },
      { name: "DevOps", importance: 65 },
      { name: "System Design", importance: 75 },
    ],
  },
  {
    id: "data-scientist",
    name: "Data Scientist",
    requiredSkills: [
      { name: "Python", importance: 92 },
      { name: "SQL", importance: 88 },
      { name: "Machine Learning", importance: 88 },
      { name: "Statistics", importance: 85 },
      { name: "Data Visualization", importance: 78 },
      { name: "Communication", importance: 72 },
      { name: "Problem Solving", importance: 80 },
      { name: "Deep Learning", importance: 70 },
    ],
  },
]

export const INTEREST_OPTIONS = [
  "Artificial Intelligence",
  "Web Development",
  "Data Science",
  "Cloud Computing",
  "Cybersecurity",
  "Product Design",
  "Robotics",
  "Open Source",
]

function now(offsetMin = 0): string {
  return new Date(Date.now() - offsetMin * 60000).toISOString()
}

export function buildDemoData(): AppData {
  return {
    profile: {
      fullName: "Dr. Aria Nakamura",
      email: "aria.nakamura@genome.ai",
      password: "demo",
      careerGoal: "Lead ML Engineer",
      github: "https://github.com/aria-nakamura",
      linkedin: "https://linkedin.com/in/aria-nakamura",
      portfolio: "https://aria.dev",
      resumeName: "Aria_Nakamura_Resume.pdf",
      avatarSeed: "aria",
      bio: "AI engineer focused on building intelligent systems that map human potential. Passionate about ML research, data visualization, and developer tooling.",
    },
    skills: SAMPLE_SKILLS.map((s) => ({ ...s })),
    projects: [
      {
        id: "p1",
        title: "AI Resume Analyzer",
        description:
          "NLP pipeline that parses resumes, extracts skills, and scores candidates against job descriptions using transformer embeddings.",
        technologies: ["Python", "FastAPI", "LLMs", "React"],
        status: "Completed",
        relevance: 94,
      },
      {
        id: "p2",
        title: "Smart Career Recommendation System",
        description:
          "Recommendation engine that suggests roles and learning paths based on a user's skill genome and labor-market signals.",
        technologies: ["Python", "scikit-learn", "PostgreSQL"],
        status: "In Progress",
        relevance: 90,
      },
      {
        id: "p3",
        title: "Skill Intelligence Dashboard",
        description:
          "Interactive analytics dashboard visualizing skill growth, gaps, and benchmarks across an engineering organization.",
        technologies: ["React", "D3.js", "Node.js"],
        status: "Completed",
        relevance: 88,
      },
      {
        id: "p4",
        title: "AI Portfolio Tracker",
        description:
          "Automated portfolio aggregator that syncs GitHub and LinkedIn activity into a unified, shareable professional profile.",
        technologies: ["Next.js", "Node.js", "TypeScript"],
        status: "Planned",
        relevance: 82,
      },
    ],
    certifications: [
      { id: "c1", name: "TensorFlow Developer Certificate", issuer: "Google", date: "2024-03" },
      { id: "c2", name: "AWS Certified Machine Learning", issuer: "Amazon", date: "2023-11" },
      { id: "c3", name: "Deep Learning Specialization", issuer: "DeepLearning.AI", date: "2023-06" },
    ],
    interests: ["Artificial Intelligence", "Data Science", "Open Source"],
    roadmap: [
      {
        id: "r1",
        title: "Master Deep Learning",
        description: "Build strong foundations in neural networks and modern architectures.",
        skillsToLearn: ["Deep Learning", "PyTorch", "Transformers"],
        recommendedProjects: ["Image classification pipeline", "Fine-tune an LLM"],
        suggestedCertifications: ["Deep Learning Specialization"],
        duration: "8 weeks",
        priority: "High",
        progress: 45,
      },
      {
        id: "r2",
        title: "Production MLOps",
        description: "Learn to deploy, monitor and scale ML models in production.",
        skillsToLearn: ["MLOps", "Docker", "Kubernetes"],
        recommendedProjects: ["Model serving API", "CI/CD for ML"],
        suggestedCertifications: ["MLOps Engineering"],
        duration: "6 weeks",
        priority: "High",
        progress: 20,
      },
      {
        id: "r3",
        title: "Advanced Statistics",
        description: "Strengthen statistical reasoning for robust modeling.",
        skillsToLearn: ["Statistics", "Bayesian Methods"],
        recommendedProjects: ["A/B testing framework"],
        suggestedCertifications: ["Statistics with Python"],
        duration: "4 weeks",
        priority: "Medium",
        progress: 60,
      },
    ],
    notifications: [
      { id: "n1", title: "Skill profile updated", message: "Your skill genome was recalculated with the latest data.", time: now(5), read: false, type: "update" },
      { id: "n2", title: "New roadmap recommendation available", message: "We found a faster path toward Lead ML Engineer.", time: now(60), read: false, type: "info" },
      { id: "n3", title: "Machine Learning skill improved", message: "Your ML proficiency increased to 70%.", time: now(180), read: true, type: "success" },
      { id: "n4", title: "Certification added successfully", message: "TensorFlow Developer Certificate verified.", time: now(1440), read: true, type: "success" },
    ],
    chatHistory: [],
    targetRole: "ml-engineer",
  }
}

export function emptyDataForProfile(profile: AppData["profile"], extras: { skills?: string[]; interests?: string[]; certifications?: string[] }): AppData {
  const skillObjs: Skill[] = (extras.skills ?? []).map((name, i) => ({
    id: `s${i}-${name.toLowerCase().replace(/\s+/g, "-")}`,
    name,
    level: 55 + Math.round(Math.random() * 30),
    category: "Technical",
    technologies: [],
    projects: [],
  }))
  return {
    profile,
    skills: skillObjs.length ? skillObjs : SAMPLE_SKILLS.map((s) => ({ ...s })),
    projects: buildDemoData().projects,
    certifications: (extras.certifications ?? []).map((name, i) => ({
      id: `cert${i}`,
      name,
      issuer: "Self-reported",
      date: new Date().toISOString().slice(0, 7),
    })),
    interests: extras.interests ?? [],
    roadmap: buildDemoData().roadmap,
    notifications: [
      { id: "welcome", title: "Welcome to GenomeAI", message: "Your skill genome is ready to explore.", time: new Date().toISOString(), read: false, type: "success" },
    ],
    chatHistory: [],
    targetRole: "ml-engineer",
  }
}
