// Centralized CV data configuration
export const cvData = {
  contact: {
    email: 'taida.dream@gmail.com',
    shortEmail: 'taida.dream',
    phone: '+967774126583',
    github: 'https://github.com/0taida',
    location: 'location'
  },

  experience: {
    titleKey: 'full-stack-web-developer',
    companyKey: 'doing-company',
    dateRange: '03/2024 - 04/2026',
    bullets: [
      { key: 'notifications-platform' },
      { key: 'payments-integrations' },
      // { key: 'pos-platform' },
      { key: 'platform-features' },
      { key: 'alert-system' }
    ]
  },

  education: {
    degreeKey: 'bachelor-information-technology',
    universityKey: 'name-of-university',
    gpa: '97.04',
    dateRange: '2023'
  },

  certifications: [],

  printSkillCategories: [
    { labelKey: 'skill-backend', field: 'backend' },
    { labelKey: 'skill-frontend', field: 'frontend' },
    { labelKey: 'skill-tools', field: 'tools' },
    { labelKey: 'skill-soft', type: 'soft' }
  ],
  
  softSkills: [
    "analytical-skills", "teamwork", "problem-solving", "communication",
    "adaptability", "time-management", "leadership", "creativity",
    "attention-to-detail", "critical-thinking"
  ],
  
  languages: [
    { key: 'arabic', level: 100, proficiencyKey: 'arabic-proficiency' },
    { key: 'english', level: 90, proficiencyKey: 'english-proficiency' }
  ],
  
  technicalSkills: {
    frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Bootstrap", "Tailwind CSS"],
    backend: ["Node.js", "PHP", "Laravel", "MySQL", "PostgreSQL", "Prisma"],
    tools: ["Git", "Docker", "Firebase", "GitHub", "Postman", "npm", "Ubuntu", "Huly App"]
  },
  
  projects: [
    {
      title: 'maraqi-families',
      description: 'maraqi-families-desc',
      link: 'https://maraqi.cloud/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Next.js', icon: 'Atom' },
        { name: 'TypeScript', icon: 'FileCode2' },
        { name: 'Prisma', icon: 'Database' },
        { name: 'PostgreSQL', icon: 'Database' },
        { name: 'Tailwind CSS', icon: 'Layers' },
        { name: 'ImageKit', icon: 'Image' },
        { name: 'JWT', icon: 'Shield' }
      ]
    },
    {
      title: 'rai-platform',
      description: 'rai-platform-desc',
      link: 'https://raiplatform.net/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Django', icon: 'Code2' },
        // { name: 'DRF', icon: 'Code2' },
        { name: 'Vue 3', icon: 'Layers' },
        { name: 'MySQL', icon: 'Database' },
        { name: 'Gemini AI', icon: 'Sparkles' },
        { name: 'Vite', icon: 'Zap' },
        // { name: 'Pinia', icon: 'Box' },
        { name: 'Tailwind CSS', icon: 'Layers' }
      ]
    },
    {
      title: 'madarat-alafiq',
      description: 'madarat-alafiq-desc',
      link: 'https://madartaalafiq.com/',
      linkIcon: 'ExternalLink',
      techBadges: [
        { name: 'Next.js', icon: 'Atom' },
        { name: 'TypeScript', icon: 'FileCode2' },
        { name: 'Tailwind CSS', icon: 'Layers' },
        { name: 'next-intl', icon: 'Globe' },
        { name: 'GSAP', icon: 'Zap' },
        { name: 'Motion', icon: 'Sparkles' }
      ]
    }
  ]
}; 