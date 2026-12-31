export const RECRUITER_JOB_STATUSES = [
  'Draft',
  'Pending approval',
  'Published',
  'Paused',
  'Closed'
];

export const RECRUITER_APPLICATION_STATUSES = [
  'Applied',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected'
];

export const INITIAL_RECRUITERS_DIRECTORY = [
  {
    id: 'rec-01',
    fullName: 'Meera Nair',
    email: 'meera.nair@linearitystudio.example',
    phoneNumber: '+91 98201 44120',
    designation: 'Head of Engineering Hiring',
    verificationStatus: 'Verified',
    verificationNote: 'Domain & corporate registration verified.',
    company: {
      name: 'Linearity Studio',
      website: 'https://linearitystudio.example',
      industry: 'Developer & Productivity Software',
      size: '51–200 employees',
      description:
        'An independent design-engineering company building collaborative publishing and workflow tools for distributed editorial teams.',
      logoUrl: ''
    },
    notificationPreferences: {
      newApplications: true,
      interviewReminders: true,
      jobApprovals: true
    }
  },
  {
    id: 'rec-02',
    fullName: 'Vikramaditya Rao',
    email: 'vikram@nimbuspay.example',
    phoneNumber: '+91 99104 77812',
    designation: 'Talent Acquisition Lead',
    verificationStatus: 'Pending',
    verificationNote: 'Awaiting corporate domain verification.',
    company: {
      name: 'NimbusPay Systems',
      website: 'https://nimbuspay.example',
      industry: 'Fintech & Payments',
      size: '201–500 employees',
      description:
        'Merchant settlement infrastructure and cross-border invoice automation platform.',
      logoUrl: ''
    },
    notificationPreferences: {
      newApplications: true,
      interviewReminders: true,
      jobApprovals: true
    }
  }
];

export const INITIAL_DISCOVERABLE_CANDIDATES = [
  {
    id: 'cand-02',
    name: 'Diya Deshmukh',
    headline: 'Full Stack Web Developer · React & Node.js',
    location: 'Pune, India',
    experienceYears: 1,
    preferredFields: ['Full Stack Development', 'Frontend Development'],
    education: [
      {
        degree: 'B.Tech in Information Technology',
        institution: 'COEP Technological University',
        period: '2021 – 2025'
      }
    ],
    skills: [
      { name: 'React', level: 86 },
      { name: 'JavaScript', level: 84 },
      { name: 'Node.js', level: 78 },
      { name: 'SQL', level: 76 }
    ],
    projects: [
      {
        name: 'SprintBoard — Collaborative Issue Triage',
        stack: 'React, Node.js, PostgreSQL',
        summary: 'Real-time Kanban triage board with keyboard navigation and optimistic state.'
      }
    ],
    allowRecruiterDiscovery: true,
    shareAssessmentScores: true,
    consentedAssessments: [
      {
        fieldName: 'Full Stack Development',
        examTitle: 'Full Stack Web Delivery Examination',
        percentage: 81,
        completedAt: '2026-12-08'
      }
    ]
  },
  {
    id: 'cand-03',
    name: 'Kabir Malhotra',
    headline: 'Backend Systems Engineer · Python & Distributed APIs',
    location: 'Remote (India)',
    experienceYears: 3,
    preferredFields: ['Backend Development', 'Cloud Computing'],
    education: [
      {
        degree: 'B.E. in Computer Science',
        institution: 'BITS Pilani',
        period: '2019 – 2023'
      }
    ],
    skills: [
      { name: 'Python', level: 90 },
      { name: 'FastAPI', level: 88 },
      { name: 'PostgreSQL', level: 86 },
      { name: 'Docker', level: 80 },
      { name: 'System Design', level: 82 }
    ],
    projects: [
      {
        name: 'Idempotent Webhook Relay',
        stack: 'Python, FastAPI, Redis, PostgreSQL',
        summary: 'Dead-letter queue and exponential backoff dispatcher handling 40k events/min.'
      }
    ],
    allowRecruiterDiscovery: true,
    shareAssessmentScores: true,
    consentedAssessments: [
      {
        fieldName: 'Backend Development',
        examTitle: 'Backend Systems & API Architecture Exam',
        percentage: 88,
        completedAt: '2026-12-11'
      }
    ]
  },
  {
    id: 'cand-04',
    name: 'Sana Qureshi',
    headline: 'Cloud & Platform Engineer · AWS, Networking & Kubernetes',
    location: 'Hyderabad, India',
    experienceYears: 5,
    preferredFields: ['Cloud Computing', 'DevOps'],
    education: [
      {
        degree: 'M.Tech in Distributed Systems',
        institution: 'IIIT Hyderabad',
        period: '2019 – 2021'
      }
    ],
    skills: [
      { name: 'AWS', level: 91 },
      { name: 'Docker', level: 89 },
      { name: 'Linux', level: 87 },
      { name: 'CI/CD', level: 85 },
      { name: 'Cloud Security', level: 88 }
    ],
    projects: [
      {
        name: 'Zero-Downtime Blue/Green Deploy Controller',
        stack: 'AWS ECS, Terraform, GitHub Actions',
        summary: 'Automated canary verification and instant traffic rollback across 14 microservices.'
      }
    ],
    allowRecruiterDiscovery: true,
    shareAssessmentScores: false,
    consentedAssessments: []
  },
  {
    id: 'cand-05',
    name: 'Ritik Verma',
    headline: 'Python & Data Engineer',
    location: 'Delhi NCR, India',
    experienceYears: 0,
    preferredFields: ['Python Development'],
    education: [
      {
        degree: 'BCA + MCA',
        institution: 'Delhi University',
        period: '2021 – 2026'
      }
    ],
    skills: [
      { name: 'Python', level: 74 },
      { name: 'SQL', level: 72 },
      { name: 'Git', level: 75 }
    ],
    projects: [
      {
        name: 'Invoice Parser CLI',
        stack: 'Python, SQLite',
        summary: 'Batch PDF extraction tool with structured schema validation.'
      }
    ],
    allowRecruiterDiscovery: true,
    shareAssessmentScores: true,
    consentedAssessments: [
      {
        fieldName: 'Python Development',
        examTitle: 'Python Software Engineering Examination',
        percentage: 71,
        completedAt: '2026-12-12'
      }
    ]
  }
];

export const INITIAL_RECRUITER_INTERVIEWS = [
  {
    id: 'iv-301',
    applicationId: 'app-201',
    recruiterId: 'rec-01',
    jobId: 'job-101',
    jobTitle: 'Frontend Product Engineer',
    candidateName: 'Aarav Menon',
    roundTitle: 'Round 2 — Practical UI Architecture Pairing',
    scheduledDate: '2026-12-19',
    scheduledTime: '11:00 AM IST',
    interviewType: 'Online',
    meetingLinkOrVenue: 'https://meet.linearitystudio.example/ui-pairing-301',
    interviewerName: 'Meera Nair (Head of Engineering Hiring)',
    status: 'Scheduled',
    invitationSent: true,
    feedback: ''
  }
];
