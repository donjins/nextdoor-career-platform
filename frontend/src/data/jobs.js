export const JOB_SOURCES = [
  'Company Career Page',
  'LinkedIn',
  'Naukri',
  'Unstop'
];

export const JOB_CATEGORIES = [
  'Frontend Engineering',
  'Backend Engineering',
  'Full Stack',
  'Data & Analytics',
  'DevOps & Cloud',
  'Product Engineering'
];

export const EXPERIENCE_LEVELS = [
  'Student / Intern',
  'Fresh Graduate (0–1 yr)',
  'Mid-Level (2–4 yrs)',
  'Senior (5+ yrs)'
];

export const INITIAL_JOBS = [
  {
    id: 'job-101',
    recruiterId: 'rec-01',
    status: 'Published',
    employmentType: 'Full-time',
    vacancies: 2,
    deadline: '2027-01-20',
    assessmentRequirement: 'Frontend Development (optional)',
    title: 'Frontend Product Engineer',
    company: 'Linearity Studio',
    companySummary:
      'An independent design-engineering company building collaborative publishing and workflow tools for distributed editorial teams.',
    companySize: '45–80 employees',
    category: 'Frontend Engineering',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    experienceLevel: 'Fresh Graduate (0–1 yr)',
    experienceYears: '0–2 years',
    salary: '₹12L – ₹16L / yr',
    source: 'Company Career Page',
    postedLabel: '4 hours ago',
    isRecentlyPosted: true,
    isActive: true,
    featured: true,
    applicationUrl: 'https://careers.linearitystudio.example/frontend-product-engineer',
    skills: ['React', 'JavaScript', 'CSS Architecture', 'Accessibility', 'REST APIs', 'Git'],
    summary:
      'Build fast, keyboard-first web interfaces in React and plain CSS while partnering closely with product designers on typography, motion, and state reliability.',
    responsibilities: [
      'Implement accessible, responsive user interfaces in React with clean state boundaries.',
      'Collaborate directly with designers to refine interactions, spacing, and micro-animations.',
      'Integrate REST endpoints and build resilient loading, empty, and error states.',
      'Write clear component documentation and participate in thoughtful code reviews.'
    ],
    requirements: [
      'Strong fundamentals in modern JavaScript (ES2022+), DOM events, and CSS layout.',
      'Hands-on experience building multi-view applications with React and React Router.',
      'Care for visual craft, semantic HTML, and keyboard navigation.',
      'Portfolio or GitHub projects demonstrating real-world problem solving.'
    ]
  },
  {
    id: 'job-102',
    title: 'Backend Developer — Python & FastAPI',
    company: 'Kiteway Ledger',
    companySummary:
      'Fintech infrastructure startup simplifying automated reconciliation and treasury reporting for mid-market exporters.',
    companySize: '90–150 employees',
    category: 'Backend Engineering',
    location: 'Remote (India)',
    workMode: 'Remote',
    experienceLevel: 'Mid-Level (2–4 yrs)',
    experienceYears: '2–4 years',
    salary: '₹20L – ₹28L / yr',
    source: 'LinkedIn',
    postedLabel: '1 day ago',
    isRecentlyPosted: true,
    isActive: true,
    featured: true,
    applicationUrl: 'https://linkedin.com/jobs/view/kiteway-fastapi-102',
    skills: ['Python', 'FastAPI', 'PostgreSQL', 'SQL', 'System Design', 'Docker'],
    summary:
      'Design dependable API services, data ingestion pipelines, and idempotent webhook processors that power daily financial workflows.',
    responsibilities: [
      'Architect and maintain asynchronous REST services using Python and FastAPI.',
      'Model relational schemas, optimize complex SQL queries, and prevent race conditions.',
      'Instrument observability metrics and write thorough integration tests.',
      'Mentor junior engineers through design reviews and pairing sessions.'
    ],
    requirements: [
      '2+ years building production APIs in Python (FastAPI or Django).',
      'Solid understanding of PostgreSQL indexing, transactions, and query plans.',
      'Practical knowledge of containerization, caching, and background workers.'
    ]
  },
  {
    id: 'job-103',
    title: 'Software Engineering Intern (Web)',
    company: 'Atelier Commerce',
    companySummary:
      'Headless storefront engine powering independent craft brands across South Asia and Europe.',
    companySize: '30–50 employees',
    category: 'Full Stack',
    location: 'Pune, India',
    workMode: 'On-site',
    experienceLevel: 'Student / Intern',
    experienceYears: 'Final-year / Intern',
    salary: '₹35,000 / month',
    source: 'Unstop',
    postedLabel: '9 hours ago',
    isRecentlyPosted: true,
    isActive: true,
    featured: false,
    applicationUrl: 'https://unstop.com/internships/atelier-commerce-web-103',
    skills: ['JavaScript', 'React', 'HTML/CSS', 'REST APIs', 'Git'],
    summary:
      'Six-month structured internship embedded directly inside a product squad with weekly technical mentorship and a pre-placement conversion track.',
    responsibilities: [
      'Ship customer-facing storefront components under senior engineer guidance.',
      'Improve Lighthouse performance and bundle efficiency on mobile viewports.',
      'Write unit checks for pricing and cart state utilities.'
    ],
    requirements: [
      'Pursuing B.Tech / B.E. / MCA or equivalent practical portfolio.',
      'Working familiarity with JavaScript, React, and CSS Grid/Flexbox.',
      'Curiosity to learn testing, code review etiquette, and API debugging.'
    ]
  },
  {
    id: 'job-104',
    title: 'Full Stack Engineer (React + Python)',
    company: 'Veridian Health Systems',
    companySummary:
      'Digital clinical operations platform helping diagnostic labs streamline reporting and clinician handoffs.',
    companySize: '200–400 employees',
    category: 'Full Stack',
    location: 'Hyderabad, India',
    workMode: 'Hybrid',
    experienceLevel: 'Mid-Level (2–4 yrs)',
    experienceYears: '2–5 years',
    salary: '₹18L – ₹25L / yr',
    source: 'Naukri',
    postedLabel: '2 days ago',
    isRecentlyPosted: true,
    isActive: true,
    featured: true,
    applicationUrl: 'https://naukri.com/job-listings-veridian-fullstack-104',
    skills: ['React', 'JavaScript', 'Python', 'FastAPI', 'SQL', 'CSS Architecture'],
    summary:
      'Own end-to-end clinician workflows from clean React interfaces through FastAPI endpoints and PostgreSQL persistence.',
    responsibilities: [
      'Deliver full-stack features across React frontend and Python APIs.',
      'Simplify dense clinical data tables into calm, scannable views.',
      'Maintain strict data validation and audit trail guarantees.'
    ],
    requirements: [
      '2+ years shipping production React and Python/Node backends.',
      'Fluency with relational databases, pagination, and secure auth flows.',
      'Strong written communication for remote-friendly collaboration.'
    ]
  },
  {
    id: 'job-105',
    title: 'Senior Frontend Architect',
    company: 'Northstar Telemetry',
    companySummary:
      'Observability and log-analytics workspace built for high-throughput engineering organizations.',
    companySize: '180–300 employees',
    category: 'Frontend Engineering',
    location: 'Remote (Global)',
    workMode: 'Remote',
    experienceLevel: 'Senior (5+ yrs)',
    experienceYears: '5–8 years',
    salary: '₹38L – ₹52L / yr',
    source: 'Company Career Page',
    postedLabel: '3 days ago',
    isRecentlyPosted: false,
    isActive: true,
    featured: true,
    applicationUrl: 'https://northstartelemetry.example/careers/senior-frontend',
    skills: ['React', 'JavaScript', 'System Design', 'Performance Optimization', 'CSS Architecture', 'Data Visualization'],
    summary:
      'Lead architecture for browser-side query builders, virtualized event timelines, and high-frequency SVG telemetry charts.',
    responsibilities: [
      'Set frontend architecture standards across four product engineering squads.',
      'Eliminate rendering bottlenecks in data-dense views handling 100k+ rows.',
      'Build custom SVG visualizations and accessible design system primitives.'
    ],
    requirements: [
      '5+ years architecting complex browser applications in React and JavaScript.',
      'Deep mastery of browser rendering pipeline, memory profiling, and state machines.',
      'Track record mentoring engineers and shipping maintainable UI foundations.'
    ]
  },
  {
    id: 'job-106',
    title: 'Junior Data & Analytics Engineer',
    company: 'Banyan Grid',
    companySummary:
      'Clean-energy forecasting platform modeling solar microgrid demand across rural and industrial clusters.',
    companySize: '60–100 employees',
    category: 'Data & Analytics',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    experienceLevel: 'Fresh Graduate (0–1 yr)',
    experienceYears: '0–1.5 years',
    salary: '₹9L – ₹13L / yr',
    source: 'Unstop',
    postedLabel: '5 days ago',
    isRecentlyPosted: false,
    isActive: true,
    featured: false,
    applicationUrl: 'https://unstop.com/jobs/banyan-grid-data-106',
    skills: ['SQL', 'Python', 'Data Modeling', 'Data Visualization', 'Git'],
    summary:
      'Transform raw smart-meter telemetry into reliable daily datasets and clear internal analytical views.',
    responsibilities: [
      'Write modular SQL transformations and data quality checks.',
      'Collaborate with energy analysts to surface forecasting accuracy trends.',
      'Document dataset lineage and schema changes clearly.'
    ],
    requirements: [
      'Strong SQL fluency (joins, window functions, CTEs).',
      'Working knowledge of Python for data cleaning and scripting.',
      'Clear analytical thinking and attention to edge cases.'
    ]
  },
  {
    id: 'job-107',
    title: 'Cloud & Platform Engineer',
    company: 'HarborStack',
    companySummary:
      'Developer deployment platform providing predictable zero-config environments for engineering teams.',
    companySize: '75–120 employees',
    category: 'DevOps & Cloud',
    location: 'Remote (India)',
    workMode: 'Remote',
    experienceLevel: 'Mid-Level (2–4 yrs)',
    experienceYears: '2–4 years',
    salary: '₹22L – ₹30L / yr',
    source: 'LinkedIn',
    postedLabel: '6 days ago',
    isRecentlyPosted: false,
    isActive: true,
    featured: false,
    applicationUrl: 'https://linkedin.com/jobs/view/harborstack-platform-107',
    skills: ['Docker', 'Linux', 'CI/CD', 'System Design', 'Python', 'AWS'],
    summary:
      'Automate reproducible build runners, container orchestration, and zero-downtime deployment pipelines.',
    responsibilities: [
      'Maintain Kubernetes clusters, Terraform modules, and GitHub Actions pipelines.',
      'Improve cold-start build times and developer CLI diagnostics.',
      'Participate in calm, blameless incident retrospectives.'
    ],
    requirements: [
      '2+ years managing Linux workloads, containers, and cloud networking.',
      'Familiarity with Terraform, CI/CD automation, and Python or Go scripting.',
      'Pragmatic approach to reliability and cost efficiency.'
    ]
  },
  {
    id: 'job-108',
    title: 'Product Engineer (Graduate Track)',
    company: 'Paperplane Docs',
    companySummary:
      'Calm collaborative documentation and knowledge-base software used by fast-moving product teams.',
    companySize: '40–65 employees',
    category: 'Product Engineering',
    location: 'Mumbai, India',
    workMode: 'Hybrid',
    experienceLevel: 'Fresh Graduate (0–1 yr)',
    experienceYears: '0–1 year',
    salary: '₹11L – ₹14.5L / yr',
    source: 'Naukri',
    postedLabel: '12 hours ago',
    isRecentlyPosted: true,
    isActive: true,
    featured: false,
    applicationUrl: 'https://naukri.com/job-listings-paperplane-product-108',
    skills: ['React', 'JavaScript', 'CSS Architecture', 'SQL', 'REST APIs'],
    summary:
      'Work across product design and implementation to polish document editors, search commands, and permission flows.',
    responsibilities: [
      'Ship polished UI features weekly with direct user feedback.',
      'Maintain clean semantic CSS and lightweight client-side state.',
      'Debug API latency and edge-case formatting bugs.'
    ],
    requirements: [
      '0–1 year experience plus strong personal web projects.',
      'Comfort with React hooks, routing, and clean CSS.',
      'High empathy for people using the product every day.'
    ]
  },
  {
    id: 'job-109',
    recruiterId: 'rec-01',
    status: 'Published',
    employmentType: 'Full-time',
    vacancies: 1,
    deadline: '2027-01-30',
    assessmentRequirement: 'Full Stack Development (optional)',
    title: 'Design Systems Engineer',
    company: 'Linearity Studio',
    companySummary:
      'An independent design-engineering company building collaborative publishing and workflow tools for distributed editorial teams.',
    companySize: '51–200 employees',
    category: 'Frontend Engineering',
    location: 'Remote (India)',
    workMode: 'Remote',
    experienceLevel: 'Mid-Level (2–4 yrs)',
    experienceYears: '2–4 years',
    salary: '₹18L – ₹24L / yr',
    source: 'Nextdoor Direct',
    postedLabel: '1 day ago',
    isRecentlyPosted: true,
    isActive: true,
    featured: true,
    applicationUrl: 'https://linearitystudio.example/careers/design-systems',
    skills: ['React', 'JavaScript', 'CSS Architecture', 'Accessibility', 'Git'],
    summary:
      'Own our shared accessible UI primitives, typography scale, and keyboard interaction patterns across Linearity products.',
    responsibilities: [
      'Design and document zero-dependency React & CSS primitives.',
      'Partner with product squads to audit keyboard focus and contrast.'
    ],
    requirements: [
      '2+ years building component libraries in React and semantic CSS.',
      'Deep familiarity with WAI-ARIA authoring practices.'
    ]
  },
  {
    id: 'job-110',
    recruiterId: 'rec-01',
    status: 'Draft',
    employmentType: 'Full-time',
    vacancies: 1,
    deadline: '2027-02-15',
    assessmentRequirement: 'Backend Development (optional)',
    title: 'Platform API Engineer (Node.js)',
    company: 'Linearity Studio',
    companySummary:
      'An independent design-engineering company building collaborative publishing and workflow tools for distributed editorial teams.',
    companySize: '51–200 employees',
    category: 'Backend Engineering',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    experienceLevel: 'Mid-Level (2–4 yrs)',
    experienceYears: '2–4 years',
    salary: '₹20L – ₹26L / yr',
    source: 'Nextdoor Direct',
    postedLabel: 'Draft',
    isRecentlyPosted: false,
    isActive: false,
    featured: false,
    applicationUrl: 'https://linearitystudio.example/careers/platform-api',
    skills: ['Node.js', 'Express.js', 'PostgreSQL', 'REST APIs', 'Authentication'],
    summary:
      'Scale collaborative document syncing APIs, permission checks, and webhook delivery.',
    responsibilities: [
      'Build reliable Node.js services with clean SQL migrations.',
      'Harden session security and rate-limiting policies.'
    ],
    requirements: [
      '2+ years building Node.js + PostgreSQL backend services.'
    ]
  },
  {
    id: 'job-111',
    recruiterId: 'rec-02',
    status: 'Pending approval',
    employmentType: 'Full-time',
    vacancies: 2,
    deadline: '2027-02-01',
    assessmentRequirement: 'Backend Development',
    title: 'Payments Reliability Engineer',
    company: 'NimbusPay Systems',
    companySummary:
      'Merchant settlement infrastructure and cross-border invoice automation platform.',
    companySize: '201–500 employees',
    category: 'Backend Engineering',
    location: 'Mumbai, India',
    workMode: 'Hybrid',
    experienceLevel: 'Mid-Level (2–4 yrs)',
    experienceYears: '2–5 years',
    salary: '₹22L – ₹30L / yr',
    source: 'Nextdoor Direct',
    postedLabel: 'Pending review',
    isRecentlyPosted: false,
    isActive: false,
    featured: false,
    applicationUrl: 'https://nimbuspay.example/careers/payments-reliability',
    skills: ['Python', 'PostgreSQL', 'REST APIs', 'System Design', 'Docker'],
    summary:
      'Build idempotent settlement pipelines and ledger audit APIs.',
    responsibilities: [
      'Ensure atomic financial state transitions and reconciliation checks.'
    ],
    requirements: [
      'Experience with relational transactions and idempotent APIs.'
    ]
  }
];
