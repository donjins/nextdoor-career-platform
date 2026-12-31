export const INITIAL_CANDIDATE = {
  id: 'cand-01',
  name: 'Aarav Menon',
  email: 'aarav.menon@example.com',
  headline: 'Frontend & Full Stack Developer',
  location: 'Bengaluru, India',
  phone: '+91 98450 23190',
  website: 'https://aaravmenon.dev',
  github: 'github.com/aaravmenon',
  bio: 'Computer Science graduate focused on building calm, fast web applications in React and JavaScript, while deepening backend fluency in Node.js, Python, and relational databases.',
  preferredFields: ['Frontend Development', 'Full Stack Development'],
  careerProgress: {
    weeklyGoalHours: 8,
    weeklyCompletedHours: 6.5,
    streakDays: 9,
    weeklySeries: [
      { week: 'W1', score: 62, hours: 4.5, retention: 71 },
      { week: 'W2', score: 66, hours: 5.0, retention: 74 },
      { week: 'W3', score: 70, hours: 6.2, retention: 78 },
      { week: 'W4', score: 72, hours: 5.8, retention: 80 },
      { week: 'W5', score: 75, hours: 7.1, retention: 83 },
      { week: 'W6', score: 78, hours: 6.5, retention: 86 }
    ]
  },
  skills: [
    { name: 'React', level: 84, retention: 90, trend: '+6%' },
    { name: 'JavaScript', level: 88, retention: 92, trend: '+4%' },
    { name: 'CSS Architecture', level: 79, retention: 84, trend: '+5%' },
    { name: 'REST APIs', level: 74, retention: 80, trend: '+3%' },
    { name: 'Git', level: 82, retention: 88, trend: '+2%' },
    { name: 'Python', level: 65, retention: 72, trend: '+8%' },
    { name: 'SQL', level: 58, retention: 68, trend: '+7%' },
    { name: 'Accessibility', level: 54, retention: 64, trend: '+5%' }
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'National Institute of Technology, Surathkal',
      degree: 'B.Tech in Computer Science & Engineering',
      period: '2022 – 2026',
      grade: '8.74 CGPA'
    }
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Frontend Engineering Intern',
      company: 'Quill & Grid Software',
      period: 'May 2025 – Aug 2025',
      summary:
        'Built reusable keyboard-navigable table filters and reduced initial bundle size by 22% using code splitting.'
    }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'PaperNote — Local-First Markdown Outliner',
      stack: 'React, JavaScript, CSS Grid, IndexedDB',
      summary:
        'Minimal writing workspace supporting split-pane previews, instant fuzzy search, and keyboard shortcuts.'
    },
    {
      id: 'proj-2',
      name: 'TransitPulse — Live Commute Delay Tracker',
      stack: 'React, FastAPI, SQLite',
      summary:
        'Visualized metro route reliability across 34 stations with clean SVG sparklines.'
    }
  ],
  resume: {
    fileName: 'Aarav_Menon_2026.pdf',
    updatedAt: '2026-12-11',
    size: '148 KB'
  },
  preferences: {
    targetRoles: ['Frontend Product Engineer', 'Full Stack Engineer', 'Product Engineer'],
    preferredLocations: ['Bengaluru', 'Remote (India)', 'Hyderabad'],
    workMode: 'Hybrid or Remote',
    openToRelocation: true,
    minimumSalary: '₹10L / yr'
  },
  privacy: {
    allowRecruiterDiscovery: true,
    shareAssessmentScores: true
  },
  recentActivities: [
    {
      id: 'act-1',
      text: 'Interview scheduled with Linearity Studio for Round 2 UI Pairing',
      time: '2 hours ago',
      tone: 'sage'
    },
    {
      id: 'act-2',
      text: 'Completed Frontend Development examination with 83% score',
      time: '5 days ago',
      tone: 'yellow'
    },
    {
      id: 'act-3',
      text: 'Finished CSS Layout Discipline guide in Learning workspace',
      time: '6 days ago',
      tone: 'pink'
    },
    {
      id: 'act-4',
      text: 'Submitted application to Kiteway Ledger via LinkedIn',
      time: '1 day ago',
      tone: 'orange'
    }
  ]
};
