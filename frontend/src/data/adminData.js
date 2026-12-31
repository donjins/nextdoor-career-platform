export const INITIAL_CANDIDATES_DIRECTORY = [
  {
    id: 'cand-01',
    name: 'Aarav Menon',
    email: 'aarav.menon@example.com',
    preferredField: 'Frontend Development',
    location: 'Bengaluru',
    fieldScores: { 'Frontend Development': 83, 'Full Stack Development': 67 },
    activeApplications: 5,
    topSkills: ['React', 'JavaScript', 'CSS Architecture'],
    status: 'Active',
    lastActive: 'Today'
  },
  {
    id: 'cand-02',
    name: 'Diya Deshmukh',
    email: 'diya.deshmukh@example.com',
    preferredField: 'Full Stack Development',
    location: 'Pune',
    fieldScores: { 'Full Stack Development': 81 },
    activeApplications: 3,
    topSkills: ['JavaScript', 'React', 'SQL'],
    status: 'Active',
    lastActive: 'Yesterday'
  },
  {
    id: 'cand-03',
    name: 'Kabir Malhotra',
    email: 'kabir.m@example.com',
    preferredField: 'Backend Development',
    location: 'Remote (India)',
    fieldScores: { 'Backend Development': 88, 'Cloud Computing': 79 },
    activeApplications: 4,
    topSkills: ['Node.js', 'Express.js', 'Databases', 'REST APIs'],
    status: 'Interviewing',
    lastActive: '2 hours ago'
  },
  {
    id: 'cand-04',
    name: 'Sana Qureshi',
    email: 'sana.q@example.com',
    preferredField: 'Cloud Computing',
    location: 'Hyderabad',
    fieldScores: { 'Cloud Computing': 91, DevOps: 85 },
    activeApplications: 2,
    topSkills: ['AWS', 'Networking', 'Cloud Security'],
    status: 'Placed',
    lastActive: '3 days ago'
  },
  {
    id: 'cand-05',
    name: 'Ritik Verma',
    email: 'ritik.verma@example.com',
    preferredField: 'Python Development',
    location: 'Delhi NCR',
    fieldScores: { 'Python Development': 63 },
    activeApplications: 6,
    topSkills: ['Python Fundamentals', 'Data Structures', 'Database Connectivity'],
    status: 'Needs Support',
    lastActive: '5 days ago'
  }
];

export const PLATFORM_ANALYTICS = {
  weeklyAssessmentsCompleted: [
    { label: 'W1', count: 142 },
    { label: 'W2', count: 168 },
    { label: 'W3', count: 195 },
    { label: 'W4', count: 214 },
    { label: 'W5', count: 249 },
    { label: 'W6', count: 278 }
  ],
  sourceConversion: [
    { source: 'Company Career Page', listings: 48, shortlistRate: 24 },
    { source: 'LinkedIn', listings: 76, shortlistRate: 16 },
    { source: 'Naukri', listings: 54, shortlistRate: 14 },
    { source: 'Unstop', listings: 39, shortlistRate: 19 }
  ],
  topSkillGaps: [
    { skill: 'Browser Performance & Reflow', gapPercent: 44 },
    { skill: 'SQL Joins & Query Plans', gapPercent: 41 },
    { skill: 'CORS & Auth Headers', gapPercent: 37 },
    { skill: 'Least Privilege IAM', gapPercent: 34 }
  ]
};
