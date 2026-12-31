export const APPLICATION_STATUSES = [
  'Saved',
  'Applied',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Selected',
  'Rejected',
  'Withdrawn'
];

export const INITIAL_APPLICATIONS = [
  {
    id: 'app-201',
    jobId: 'job-101',
    candidateId: 'cand-01',
    candidateName: 'Aarav Menon',
    candidateHeadline: 'Frontend & Full Stack Developer',
    candidateSkills: ['React', 'JavaScript', 'CSS Architecture', 'Git'],
    internalNotes: 'Strong keyboard accessibility and clean React architecture samples.',
    role: 'Frontend Product Engineer',
    company: 'Linearity Studio',
    location: 'Bengaluru · Hybrid',
    source: 'Company Career Page',
    status: 'Interview Scheduled',
    appliedDate: '2026-12-06',
    lastUpdated: '2026-12-15',
    applicationUrl: 'https://careers.linearitystudio.example/frontend-product-engineer',
    interviewInfo: {
      round: 'Round 2 — Practical UI Architecture Pairing',
      date: '2026-12-19',
      time: '11:00 AM IST',
      interviewer: 'Meera Nair (Staff Frontend Engineer)',
      mode: 'Video call · 45 mins'
    },
    notes:
      'Reviewed their editorial publishing workflow. Prepare examples of keyboard-accessible components and clean state management without heavy libraries.',
    timeline: [
      { date: '2026-12-06', status: 'Applied', note: 'Submitted portfolio and resume via Linearity careers.' },
      { date: '2026-12-09', status: 'Under Review', note: 'Engineering team reviewed GitHub component samples.' },
      { date: '2026-12-12', status: 'Shortlisted', note: 'Completed 20-min intro call with hiring manager.' },
      { date: '2026-12-15', status: 'Interview Scheduled', note: 'Round 2 pairing scheduled for Dec 19.' }
    ]
  },
  {
    id: 'app-202',
    jobId: 'job-104',
    role: 'Full Stack Engineer (React + Python)',
    company: 'Veridian Health Systems',
    location: 'Hyderabad · Hybrid',
    source: 'Naukri',
    status: 'Shortlisted',
    appliedDate: '2026-12-08',
    lastUpdated: '2026-12-14',
    applicationUrl: 'https://naukri.com/job-listings-veridian-fullstack-104',
    interviewInfo: {
      round: 'Awaiting slot confirmation for Technical Discussion',
      date: 'TBD',
      time: 'Flexible',
      interviewer: 'Recruiting Team',
      mode: 'Remote video'
    },
    notes:
      'Need to brush up on PostgreSQL composite indexing and FastAPI Pydantic validation before the technical call.',
    timeline: [
      { date: '2026-12-08', status: 'Applied', note: 'Applied with updated Full Stack resume.' },
      { date: '2026-12-11', status: 'Under Review', note: 'Profile matched core React + SQL criteria.' },
      { date: '2026-12-14', status: 'Shortlisted', note: 'Received shortlist email; sharing availability.' }
    ]
  },
  {
    id: 'app-203',
    jobId: 'job-108',
    role: 'Product Engineer (Graduate Track)',
    company: 'Paperplane Docs',
    location: 'Mumbai · Hybrid',
    source: 'Naukri',
    status: 'Under Review',
    appliedDate: '2026-12-12',
    lastUpdated: '2026-12-14',
    applicationUrl: 'https://naukri.com/job-listings-paperplane-product-108',
    interviewInfo: null,
    notes: 'Shared custom markdown editor project link in the cover note.',
    timeline: [
      { date: '2026-12-12', status: 'Applied', note: 'Application submitted.' },
      { date: '2026-12-14', status: 'Under Review', note: 'Application moved to hiring team review.' }
    ]
  },
  {
    id: 'app-204',
    jobId: 'job-102',
    role: 'Backend Developer — Python & FastAPI',
    company: 'Kiteway Ledger',
    location: 'Remote (India)',
    source: 'LinkedIn',
    status: 'Applied',
    appliedDate: '2026-12-15',
    lastUpdated: '2026-12-15',
    applicationUrl: 'https://linkedin.com/jobs/view/kiteway-fastapi-102',
    interviewInfo: null,
    notes: 'Stretch role — focus on SQL transactions and idempotency topics in Nextdoor Learning.',
    timeline: [
      { date: '2026-12-15', status: 'Applied', note: 'Applied via LinkedIn Easy Apply + portfolio link.' }
    ]
  },
  {
    id: 'app-205',
    jobId: 'job-106',
    role: 'Junior Data & Analytics Engineer',
    company: 'Banyan Grid',
    location: 'Bengaluru · Hybrid',
    source: 'Unstop',
    status: 'Selected',
    appliedDate: '2026-11-18',
    lastUpdated: '2026-12-04',
    applicationUrl: 'https://unstop.com/jobs/banyan-grid-data-106',
    interviewInfo: {
      round: 'Offer Extended',
      date: '2026-12-04',
      time: 'Completed',
      interviewer: 'Rohan Kulkarni (Lead Data Engineer)',
      mode: 'Offer stage'
    },
    notes: 'Received formal offer letter. Reviewing team growth vs product engineering path.',
    timeline: [
      { date: '2026-11-18', status: 'Applied', note: 'Submitted Unstop challenge + CV.' },
      { date: '2026-11-23', status: 'Shortlisted', note: 'Top 5% in SQL case study.' },
      { date: '2026-11-29', status: 'Interview Scheduled', note: 'Final panel conversation.' },
      { date: '2026-12-04', status: 'Selected', note: 'Offer extended.' }
    ]
  },
  {
    id: 'app-206',
    jobId: 'job-103',
    role: 'Software Engineering Intern (Web)',
    company: 'Atelier Commerce',
    location: 'Pune · On-site',
    source: 'Unstop',
    status: 'Saved',
    appliedDate: '',
    lastUpdated: '2026-12-16',
    applicationUrl: 'https://unstop.com/internships/atelier-commerce-web-103',
    interviewInfo: null,
    notes: 'Good backup option for winter cohort; review before Sunday deadline.',
    timeline: [
      { date: '2026-12-16', status: 'Saved', note: 'Bookmarked from Unstop discovery feed.' }
    ]
  },
  {
    id: 'app-207',
    jobId: 'job-107',
    role: 'Cloud & Platform Engineer',
    company: 'HarborStack',
    location: 'Remote (India)',
    source: 'LinkedIn',
    status: 'Rejected',
    appliedDate: '2026-11-10',
    lastUpdated: '2026-11-24',
    applicationUrl: 'https://linkedin.com/jobs/view/harborstack-platform-107',
    interviewInfo: null,
    notes: 'Feedback noted strong scripting, needed deeper production Kubernetes troubleshooting.',
    timeline: [
      { date: '2026-11-10', status: 'Applied', note: 'Applied via LinkedIn.' },
      { date: '2026-11-15', status: 'Under Review', note: 'Screening completed.' },
      { date: '2026-11-24', status: 'Rejected', note: 'Team moved ahead with senior infra candidates.' }
    ]
  },
  {
    id: 'app-208',
    jobId: 'job-105',
    role: 'Senior Frontend Architect',
    company: 'Northstar Telemetry',
    location: 'Remote (Global)',
    source: 'Company Career Page',
    status: 'Withdrawn',
    appliedDate: '2026-11-20',
    lastUpdated: '2026-12-01',
    applicationUrl: 'https://northstartelemetry.example/careers/senior-frontend',
    interviewInfo: null,
    notes: 'Withdrew voluntarily as role required 6+ years systems telemetry background.',
    timeline: [
      { date: '2026-11-20', status: 'Applied', note: 'Applied directly.' },
      { date: '2026-12-01', status: 'Withdrawn', note: 'Withdrawn to focus on product engineering interviews.' }
    ]
  },
  {
    id: 'app-209',
    jobId: 'job-101',
    candidateId: 'cand-02',
    candidateName: 'Diya Deshmukh',
    candidateHeadline: 'Full Stack Web Developer · React & Node.js',
    candidateSkills: ['React', 'JavaScript', 'Node.js', 'SQL'],
    internalNotes: 'Clean Kanban project demo; verify CSS Grid depth in screening.',
    role: 'Frontend Product Engineer',
    company: 'Linearity Studio',
    location: 'Bengaluru · Hybrid',
    source: 'Nextdoor Direct',
    status: 'Shortlisted',
    appliedDate: '2026-12-13',
    lastUpdated: '2026-12-16',
    applicationUrl: 'https://careers.linearitystudio.example/frontend-product-engineer',
    interviewInfo: null,
    notes: '',
    timeline: [
      { date: '2026-12-13', status: 'Applied', note: 'Applied via Nextdoor.' },
      { date: '2026-12-15', status: 'Under Review', note: 'Portfolio reviewed by hiring lead.' },
      { date: '2026-12-16', status: 'Shortlisted', note: 'Shortlisted for UI architecture call.' }
    ]
  },
  {
    id: 'app-210',
    jobId: 'job-109',
    candidateId: 'cand-03',
    candidateName: 'Kabir Malhotra',
    candidateHeadline: 'Backend Systems Engineer · Python & Distributed APIs',
    candidateSkills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    internalNotes: 'Applied for Design Systems role; strong systems discipline.',
    role: 'Design Systems Engineer',
    company: 'Linearity Studio',
    location: 'Remote (India)',
    source: 'Nextdoor Direct',
    status: 'Applied',
    appliedDate: '2026-12-29',
    lastUpdated: '2026-12-29',
    applicationUrl: 'https://linearitystudio.example/careers/design-systems',
    interviewInfo: null,
    notes: '',
    timeline: [
      { date: '2026-12-29', status: 'Applied', note: 'Submitted application via Nextdoor.' }
    ]
  },
  {
    id: 'app-211',
    jobId: 'job-109',
    candidateId: 'cand-05',
    candidateName: 'Ritik Verma',
    candidateHeadline: 'Python & Data Engineer',
    candidateSkills: ['Python', 'SQL', 'Git'],
    internalNotes: 'Reviewing frontend component portfolio.',
    role: 'Design Systems Engineer',
    company: 'Linearity Studio',
    location: 'Remote (India)',
    source: 'Nextdoor Direct',
    status: 'Under Review',
    appliedDate: '2026-12-27',
    lastUpdated: '2026-12-28',
    applicationUrl: 'https://linearitystudio.example/careers/design-systems',
    interviewInfo: null,
    notes: '',
    timeline: [
      { date: '2026-12-27', status: 'Applied', note: 'Applied via Nextdoor.' },
      { date: '2026-12-28', status: 'Under Review', note: 'Moved to initial review.' }
    ]
  }
];
