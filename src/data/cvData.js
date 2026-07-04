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
    titleKey: 'software-developer',
    companyKey: 'doing-company',
    dateRange: '2023 - Present',
    bulletKeys: [
      'doing',
      'collaborated-platform',
      'react-next-features',
      'participated-development'
    ]
  },

  education: {
    degreeKey: 'university-name',
    universityKey: 'name-of-university',
    gpa: null,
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
      linkIcon: 'fas fa-external-link-alt',
      techBadges: [
        { name: 'Next.js', icon: 'fab fa-react' },
        { name: 'TypeScript', icon: 'fab fa-js' },
        { name: 'Prisma', icon: 'fas fa-database' }
      ]
    },
    {
      title: 'rai-platform',
      description: 'rai-platform-desc',
      link: 'https://raiplatform.net/',
      linkIcon: 'fas fa-external-link-alt',
      techBadges: [
        { name: 'Vue.js', icon: 'fab fa-vuejs' },
        { name: 'Django', icon: 'fab fa-python' }
      ]
    },
    {
      title: 'notification-system',
      description: 'notification-system-desc',
      techBadges: [
        { name: 'Next.js', icon: 'fab fa-react' },
        { name: 'TypeScript', icon: 'fab fa-js' },
        { name: 'Prisma', icon: 'fas fa-database' }
      ]
    },
    // {
    //   title: 'sms-project',
    //   description: 'sms-project-desc',
    //   techBadges: [
    //     { name: 'React', icon: 'fab fa-react' },
    //     { name: 'Express.js', icon: 'fab fa-node-js' }
    //   ]
    // },
    // {
    //   title: 'docker-explorer',
    //   description: 'docker-explorer-desc',
    //   techBadges: [
    //     { name: 'Remix.js', icon: 'fab fa-react' }
    //   ]
    // },
    {
      title: 'simple-chat-app',
      description: 'developed-chat-app',
      techBadges: [
        { name: 'Flutter', icon: 'fas fa-mobile-alt' }
      ]
    },
    {
      title: 'opencv-project',
      description: 'opencv-desc',
      techBadges: [
        { name: 'Python', icon: 'fab fa-python' }
      ]
    },
    // {
    //   title: 'proxy-project',
    //   description: 'proxy-desc',
    //   techBadges: [
    //     { name: 'Caddy', icon: 'fas fa-server' }
    //   ]
    // }
  ]
}; 