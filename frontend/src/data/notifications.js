export const INITIAL_NOTIFICATIONS = [
  {
    id: 'not-1',
    category: 'Application Update',
    title: 'Interview confirmed: Linearity Studio',
    message: 'Round 2 UI Architecture Pairing is scheduled for Dec 19 at 11:00 AM IST.',
    time: '2 hours ago',
    read: false,
    tone: 'sage',
    link: '/app/applications'
  },
  {
    id: 'not-2',
    category: 'New Job Alert',
    title: 'New 92% match: Frontend Product Engineer',
    message: 'Linearity Studio posted a hybrid role in Bengaluru matching 5 of your 6 core skills.',
    time: '4 hours ago',
    read: false,
    tone: 'yellow',
    link: '/app/recommended'
  },
  {
    id: 'not-3',
    category: 'Assessment Reminder',
    title: 'Retake suggested: CSS & Accessibility check',
    message: 'Complete the Accessible Interactive Controls guide and re-test to raise your Frontend readiness above 85%.',
    time: '1 day ago',
    read: false,
    tone: 'orange',
    link: '/app/assessments'
  },
  {
    id: 'not-4',
    category: 'Learning Reminder',
    title: '6.5 / 8 hrs weekly study target reached',
    message: '90 minutes remaining this week to keep your 9-day learning streak active.',
    time: '2 days ago',
    read: true,
    tone: 'pink',
    link: '/app/learning'
  },
  {
    id: 'not-5',
    category: 'Application Update',
    title: 'Veridian Health Systems shortlisted your profile',
    message: 'Hiring team moved your Full Stack Engineer application to Shortlisted.',
    time: '3 days ago',
    read: true,
    tone: 'sage',
    link: '/app/applications'
  }
];

export const INITIAL_TELEGRAM_SETTINGS = {
  connected: false,
  handle: '',
  notifyNewJobs: true,
  notifyApplications: true,
  notifyAssessments: true,
  notifyLearningDigest: false
};
