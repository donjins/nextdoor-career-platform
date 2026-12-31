import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_JOBS } from '../data/jobs';
import {
  INITIAL_TECHNICAL_FIELDS,
  INITIAL_EXAMS,
  INITIAL_QUESTIONS,
  INITIAL_ATTEMPTS
} from '../data/assessments';
import { INITIAL_APPLICATIONS } from '../data/applications';
import { INITIAL_LEARNING_RESOURCES } from '../data/learning';
import { INITIAL_CANDIDATE } from '../data/candidate';
import { INITIAL_NOTIFICATIONS, INITIAL_TELEGRAM_SETTINGS } from '../data/notifications';
import { INITIAL_CANDIDATES_DIRECTORY } from '../data/adminData';
import {
  INITIAL_RECRUITERS_DIRECTORY,
  INITIAL_DISCOVERABLE_CANDIDATES,
  INITIAL_RECRUITER_INTERVIEWS
} from '../data/recruiterData';
import { createApplicationStatusUpdate } from '../services/applicationService';
import { evaluateExamAttempt } from '../services/examService';

const AppContext = createContext(null);

const STORAGE_PREFIX = 'nextdoor_v3_';

function loadStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [userRole, setUserRole] = useState(() => loadStored('role', 'candidate'));
  const [isAuthenticated, setIsAuthenticated] = useState(() => loadStored('auth', true));

  const [candidate, setCandidate] = useState(() => loadStored('candidate', INITIAL_CANDIDATE));
  const [jobs, setJobs] = useState(() => loadStored('jobs', INITIAL_JOBS));
  const [savedJobIds, setSavedJobIds] = useState(() =>
    loadStored('savedJobIds', ['job-101', 'job-103', 'job-104'])
  );
  const [applications, setApplications] = useState(() =>
    loadStored('applications', INITIAL_APPLICATIONS)
  );

  const [technicalFields, setTechnicalFields] = useState(() =>
    loadStored('technicalFields', INITIAL_TECHNICAL_FIELDS)
  );
  const [questions, setQuestions] = useState(() => loadStored('questions', INITIAL_QUESTIONS));
  const [exams, setExams] = useState(() => loadStored('exams', INITIAL_EXAMS));
  const [attempts, setAttempts] = useState(() => loadStored('attempts', INITIAL_ATTEMPTS));

  const [learningResources, setLearningResources] = useState(() =>
    loadStored('learning', INITIAL_LEARNING_RESOURCES)
  );
  const [notifications, setNotifications] = useState(() =>
    loadStored('notifications', INITIAL_NOTIFICATIONS)
  );
  const [telegramSettings, setTelegramSettings] = useState(() =>
    loadStored('telegram', INITIAL_TELEGRAM_SETTINGS)
  );
  const [candidatesDirectory, setCandidatesDirectory] = useState(() =>
    loadStored('candidatesDirectory', INITIAL_CANDIDATES_DIRECTORY)
  );

  const [recruitersDirectory, setRecruitersDirectory] = useState(() =>
    loadStored('recruitersDirectory', INITIAL_RECRUITERS_DIRECTORY)
  );
  const [activeRecruiterId, setActiveRecruiterId] = useState(() =>
    loadStored('activeRecruiterId', 'rec-01')
  );
  const [savedCandidateIds, setSavedCandidateIds] = useState(() =>
    loadStored('savedCandidateIds', ['cand-02', 'cand-03'])
  );
  const [recruiterInterviews, setRecruiterInterviews] = useState(() =>
    loadStored('recruiterInterviews', INITIAL_RECRUITER_INTERVIEWS)
  );
  const [recruiterActivities, setRecruiterActivities] = useState(() =>
    loadStored('recruiterActivities', [
      {
        id: 'ract-1',
        text: 'Kabir Malhotra applied to Design Systems Engineer',
        time: '2 hours ago',
        tone: 'yellow'
      },
      {
        id: 'ract-2',
        text: 'Round 2 pairing scheduled with Aarav Menon for Dec 19',
        time: '1 day ago',
        tone: 'sage'
      },
      {
        id: 'ract-3',
        text: 'Diya Deshmukh shortlisted for Frontend Product Engineer',
        time: '2 days ago',
        tone: 'orange'
      }
    ])
  );

  const [activeExamSession, setActiveExamSession] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    window.localStorage.setItem(`${STORAGE_PREFIX}role`, JSON.stringify(userRole));
    window.localStorage.setItem(`${STORAGE_PREFIX}auth`, JSON.stringify(isAuthenticated));
    window.localStorage.setItem(`${STORAGE_PREFIX}candidate`, JSON.stringify(candidate));
    window.localStorage.setItem(`${STORAGE_PREFIX}jobs`, JSON.stringify(jobs));
    window.localStorage.setItem(`${STORAGE_PREFIX}savedJobIds`, JSON.stringify(savedJobIds));
    window.localStorage.setItem(`${STORAGE_PREFIX}applications`, JSON.stringify(applications));
    window.localStorage.setItem(`${STORAGE_PREFIX}technicalFields`, JSON.stringify(technicalFields));
    window.localStorage.setItem(`${STORAGE_PREFIX}questions`, JSON.stringify(questions));
    window.localStorage.setItem(`${STORAGE_PREFIX}exams`, JSON.stringify(exams));
    window.localStorage.setItem(`${STORAGE_PREFIX}attempts`, JSON.stringify(attempts));
    window.localStorage.setItem(`${STORAGE_PREFIX}learning`, JSON.stringify(learningResources));
    window.localStorage.setItem(`${STORAGE_PREFIX}notifications`, JSON.stringify(notifications));
    window.localStorage.setItem(`${STORAGE_PREFIX}telegram`, JSON.stringify(telegramSettings));
    window.localStorage.setItem(
      `${STORAGE_PREFIX}candidatesDirectory`,
      JSON.stringify(candidatesDirectory)
    );
    window.localStorage.setItem(
      `${STORAGE_PREFIX}recruitersDirectory`,
      JSON.stringify(recruitersDirectory)
    );
    window.localStorage.setItem(
      `${STORAGE_PREFIX}activeRecruiterId`,
      JSON.stringify(activeRecruiterId)
    );
    window.localStorage.setItem(
      `${STORAGE_PREFIX}savedCandidateIds`,
      JSON.stringify(savedCandidateIds)
    );
    window.localStorage.setItem(
      `${STORAGE_PREFIX}recruiterInterviews`,
      JSON.stringify(recruiterInterviews)
    );
    window.localStorage.setItem(
      `${STORAGE_PREFIX}recruiterActivities`,
      JSON.stringify(recruiterActivities)
    );
  }, [
    userRole,
    isAuthenticated,
    candidate,
    jobs,
    savedJobIds,
    applications,
    technicalFields,
    questions,
    exams,
    attempts,
    learningResources,
    notifications,
    telegramSettings,
    candidatesDirectory,
    recruitersDirectory,
    activeRecruiterId,
    savedCandidateIds,
    recruiterInterviews,
    recruiterActivities
  ]);

  const notify = (msg) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const toggleSaveJob = (jobId) => {
    setSavedJobIds((prev) => {
      const exists = prev.includes(jobId);
      const next = exists ? prev.filter((id) => id !== jobId) : [...prev, jobId];
      notify(exists ? 'Removed from saved jobs' : 'Saved job to your shortlist');
      return next;
    });
  };

  const trackOrApplyJob = (job, status = 'Applied', note = '') => {
    const today = new Date().toISOString().slice(0, 10);
    const existing = applications.find(
      (a) => a.jobId === job.id && (!a.candidateId || a.candidateId === candidate.id)
    );
    if (existing) {
      updateApplicationStatus(existing.id, status, note);
      return existing.id;
    }

    const newApp = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      candidateId: candidate.id,
      candidateName: candidate.name,
      candidateHeadline: candidate.headline,
      candidateSkills: (candidate.skills || []).map((s) => s.name),
      internalNotes: '',
      role: job.title,
      company: job.company,
      location: `${job.location.split(',')[0]} · ${job.workMode}`,
      source: job.source,
      status,
      appliedDate: status === 'Saved' ? '' : today,
      lastUpdated: today,
      applicationUrl: job.applicationUrl,
      interviewInfo: null,
      notes: note || `Tracked from ${job.source}.`,
      timeline: [
        {
          date: today,
          status,
          note: note || `Added opportunity as ${status}.`
        }
      ]
    };

    setApplications((prev) => [newApp, ...prev]);
    if (job.recruiterId && status === 'Applied') {
      setRecruiterActivities((prev) => [
        {
          id: `ract-${Date.now()}`,
          text: `${candidate.name} applied to ${job.title}`,
          time: 'Just now',
          tone: 'yellow'
        },
        ...prev.slice(0, 8)
      ]);
    }
    setCandidate((prev) => ({
      ...prev,
      recentActivities: [
        {
          id: `act-${Date.now()}`,
          text: `${status === 'Saved' ? 'Saved' : 'Applied to'} ${job.title} at ${job.company}`,
          time: 'Just now',
          tone: 'orange'
        },
        ...prev.recentActivities.slice(0, 6)
      ]
    }));
    notify(`${job.title} tracked as ${status}`);
    return newApp.id;
  };

  const updateApplicationStatus = (appId, newStatus, customNote = '') => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId ? createApplicationStatusUpdate(app, newStatus, customNote) : app
      )
    );
    notify(`Application moved to ${newStatus}`);
  };

  const updateApplicationNotes = (appId, notes) => {
    const today = new Date().toISOString().slice(0, 10);
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, notes, lastUpdated: today } : app))
    );
    notify('Application notes saved');
  };

  const submitExamAttempt = ({
    exam,
    field,
    examQuestions,
    selectedAnswers,
    durationUsedMinutes,
    monitoringSummary
  }) => {
    const newAttempt = evaluateExamAttempt({
      exam,
      field,
      examQuestions,
      selectedAnswers,
      durationUsedMinutes,
      monitoringSummary,
      candidateName: candidate.name
    });

    setAttempts((prev) => [newAttempt, ...prev]);
    setCandidate((prev) => ({
      ...prev,
      recentActivities: [
        {
          id: `act-${Date.now()}`,
          text: `Submitted ${field.name}: "${exam.title}" (${
            newAttempt.resultsReleased ? `${newAttempt.percentage}%` : 'Pending release'
          })`,
          time: 'Just now',
          tone: newAttempt.percentage >= newAttempt.passingPercentage ? 'sage' : 'yellow'
        },
        ...prev.recentActivities.slice(0, 6)
      ]
    }));

    notify(
      newAttempt.resultsReleased
        ? `${field.name} exam submitted — ${newAttempt.percentage}%`
        : `${field.name} exam submitted — pending result release`
    );
    return newAttempt;
  };

  const toggleAttemptRelease = (attemptId) => {
    setAttempts((prev) =>
      prev.map((a) => (a.id === attemptId ? { ...a, resultsReleased: !a.resultsReleased } : a))
    );
    notify('Result visibility updated');
  };

  const addTechnicalField = ({ name, tagline, description, accent = 'sage' }) => {
    const created = {
      id: `field-${Date.now()}`,
      name: name.trim(),
      tagline: tagline.trim() || 'Technical skill & domain assessment',
      description: description.trim() || 'Role-based technical examination category.',
      accent,
      iconKey: 'custom',
      active: true,
      subjects: []
    };
    setTechnicalFields((prev) => [...prev, created]);
    notify(`Added technical field: ${created.name}`);
    return created;
  };

  const updateTechnicalField = (fieldId, patch) => {
    setTechnicalFields((prev) =>
      prev.map((f) => (f.id === fieldId ? { ...f, ...patch } : f))
    );
    notify('Technical field updated');
  };

  const toggleFieldActive = (fieldId) => {
    setTechnicalFields((prev) =>
      prev.map((f) => (f.id === fieldId ? { ...f, active: !f.active } : f))
    );
    notify('Field activation status updated');
  };

  const addSubjectToField = (fieldId, subjectName) => {
    const trimmed = subjectName.trim();
    if (!trimmed) return;
    setTechnicalFields((prev) =>
      prev.map((f) => {
        if (f.id !== fieldId) return f;
        if (f.subjects.some((s) => s.name.toLowerCase() === trimmed.toLowerCase())) return f;
        return {
          ...f,
          subjects: [...f.subjects, { id: `subj-${Date.now()}`, name: trimmed, topics: [] }]
        };
      })
    );
    notify(`Added subject "${trimmed}"`);
  };

  const removeSubjectFromField = (fieldId, subjectId) => {
    setTechnicalFields((prev) =>
      prev.map((f) =>
        f.id === fieldId
          ? { ...f, subjects: f.subjects.filter((s) => s.id !== subjectId) }
          : f
      )
    );
    notify('Subject removed');
  };

  const addTopicToSubject = (fieldId, subjectId, topicName) => {
    const trimmed = topicName.trim();
    if (!trimmed) return;
    setTechnicalFields((prev) =>
      prev.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          subjects: f.subjects.map((s) => {
            if (s.id !== subjectId) return s;
            if (s.topics.includes(trimmed)) return s;
            return { ...s, topics: [...s.topics, trimmed] };
          })
        };
      })
    );
    notify(`Added topic "${trimmed}"`);
  };

  const removeTopicFromSubject = (fieldId, subjectId, topicName) => {
    setTechnicalFields((prev) =>
      prev.map((f) => {
        if (f.id !== fieldId) return f;
        return {
          ...f,
          subjects: f.subjects.map((s) =>
            s.id === subjectId
              ? { ...s, topics: s.topics.filter((t) => t !== topicName) }
              : s
          )
        };
      })
    );
    notify('Topic removed');
  };

  const toggleLearningCompleted = (resourceId) => {
    setLearningResources((prev) =>
      prev.map((item) => {
        if (item.id !== resourceId) return item;
        const completed = !item.completed;
        return { ...item, completed, progress: completed ? 100 : 50 };
      })
    );
    notify('Learning progress updated');
  };

  const markNotificationRead = (notifId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    notify('All notifications marked as read');
  };

  const updateCandidateProfile = (patch) => {
    setCandidate((prev) => ({ ...prev, ...patch }));
    notify('Profile updated');
  };

  const activeRecruiter =
    recruitersDirectory.find((r) => r.id === activeRecruiterId) ||
    recruitersDirectory[0] ||
    null;

  const discoverableCandidates = [
    {
      id: candidate.id,
      name: candidate.name,
      headline: candidate.headline,
      location: candidate.location,
      experienceYears: candidate.experience?.length || 0,
      preferredFields: candidate.preferredFields || [],
      education: candidate.education || [],
      skills: candidate.skills || [],
      projects: candidate.projects || [],
      allowRecruiterDiscovery: candidate.privacy?.allowRecruiterDiscovery ?? true,
      shareAssessmentScores: candidate.privacy?.shareAssessmentScores ?? false,
      consentedAssessments: candidate.privacy?.shareAssessmentScores
        ? attempts
            .filter((a) => a.resultsReleased)
            .map((a) => ({
              fieldName: a.fieldName,
              examTitle: a.examTitle,
              percentage: a.percentage,
              completedAt: a.completedAt
            }))
        : []
    },
    ...INITIAL_DISCOVERABLE_CANDIDATES
  ];

  const registerRecruiter = (form) => {
    const newRecruiter = {
      id: `rec-${Date.now()}`,
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      phoneNumber: form.phoneNumber.trim(),
      designation: form.designation.trim(),
      verificationStatus: 'Pending',
      verificationNote: 'Submitted for administrator review.',
      company: {
        name: form.companyName.trim(),
        website: form.companyWebsite.trim(),
        industry: form.companyIndustry.trim(),
        size: form.companySize,
        description: form.companyDescription.trim(),
        logoUrl: form.companyLogo || ''
      },
      notificationPreferences: {
        newApplications: true,
        interviewReminders: true,
        jobApprovals: true
      }
    };
    setRecruitersDirectory((prev) => [newRecruiter, ...prev]);
    setActiveRecruiterId(newRecruiter.id);
    setUserRole('recruiter');
    setIsAuthenticated(true);
    notify('Recruiter account created — company verification pending');
    return newRecruiter;
  };

  const updateRecruiterVerification = (recruiterId, verificationStatus, verificationNote = '') => {
    setRecruitersDirectory((prev) =>
      prev.map((r) =>
        r.id === recruiterId
          ? {
              ...r,
              verificationStatus,
              verificationNote: verificationNote || `Marked ${verificationStatus} by Administrator.`
            }
          : r
      )
    );
    notify(`Recruiter verification set to ${verificationStatus}`);
  };

  const updateCompanyProfile = (companyPatch) => {
    if (!activeRecruiter) return;
    setRecruitersDirectory((prev) =>
      prev.map((r) =>
        r.id === activeRecruiter.id
          ? { ...r, company: { ...r.company, ...companyPatch } }
          : r
      )
    );
    notify('Company profile updated');
  };

  const updateRecruiterAccount = (patch) => {
    if (!activeRecruiter) return;
    setRecruitersDirectory((prev) =>
      prev.map((r) => (r.id === activeRecruiter.id ? { ...r, ...patch } : r))
    );
    notify('Recruiter settings saved');
  };

  const saveOrPublishRecruiterJob = (jobForm, existingJobId = null) => {
    if (!activeRecruiter) return null;
    const desiredStatus = jobForm.status || 'Draft';
    if (desiredStatus === 'Published' && activeRecruiter.verificationStatus !== 'Verified') {
      notify('Company verification required before publishing public listings');
      return null;
    }

    const skillsArray = Array.isArray(jobForm.skills)
      ? jobForm.skills
      : (jobForm.skills || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    const responsibilitiesArray = Array.isArray(jobForm.responsibilities)
      ? jobForm.responsibilities
      : (jobForm.responsibilities || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

    const qualificationsArray = Array.isArray(jobForm.qualifications)
      ? jobForm.qualifications
      : (jobForm.qualifications || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

    const isPublished = desiredStatus === 'Published';

    const payload = {
      id: existingJobId || `job-${Date.now()}`,
      recruiterId: activeRecruiter.id,
      status: desiredStatus,
      title: jobForm.title.trim(),
      company: (jobForm.company || activeRecruiter.company.name).trim(),
      companySummary: activeRecruiter.company.description,
      companySize: activeRecruiter.company.size,
      category: jobForm.category || 'Full Stack',
      location: jobForm.location.trim(),
      workMode: jobForm.workMode,
      employmentType: jobForm.employmentType || 'Full-time',
      experienceLevel: jobForm.experienceLevel || 'Mid-Level (2–4 yrs)',
      experienceYears: jobForm.experienceRange.trim(),
      salary: jobForm.salaryRange?.trim() || 'Competitive / Undisclosed',
      deadline: jobForm.deadline || '',
      vacancies: Number(jobForm.vacancies || 1),
      assessmentRequirement: jobForm.assessmentRequirement?.trim() || '',
      source: 'Nextdoor Direct',
      postedLabel: isPublished ? 'Just now' : desiredStatus,
      isRecentlyPosted: isPublished,
      isActive: isPublished,
      featured: false,
      applicationUrl: activeRecruiter.company.website || 'https://nextdoor.example/apply',
      skills: skillsArray,
      summary: jobForm.description.trim(),
      responsibilities: responsibilitiesArray,
      requirements: qualificationsArray
    };

    if (existingJobId) {
      setJobs((prev) => prev.map((j) => (j.id === existingJobId ? { ...j, ...payload } : j)));
      notify(`Job updated (${desiredStatus})`);
    } else {
      setJobs((prev) => [payload, ...prev]);
      setRecruiterActivities((prev) => [
        {
          id: `ract-${Date.now()}`,
          text: `${desiredStatus === 'Published' ? 'Published' : 'Saved'} "${payload.title}"`,
          time: 'Just now',
          tone: isPublished ? 'sage' : 'yellow'
        },
        ...prev.slice(0, 8)
      ]);
      notify(
        isPublished
          ? 'Job published — now live in Candidate Discovery'
          : `Job saved as ${desiredStatus}`
      );
    }
    return payload;
  };

  const updateRecruiterJobStatus = (jobId, nextStatus) => {
    if (nextStatus === 'Published' && activeRecruiter?.verificationStatus !== 'Verified') {
      notify('Verified company status required before publishing');
      return;
    }
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              status: nextStatus,
              isActive: nextStatus === 'Published',
              postedLabel: nextStatus === 'Published' ? 'Just now' : nextStatus
            }
          : j
      )
    );
    notify(`Job status changed to ${nextStatus}`);
  };

  const deleteRecruiterDraft = (jobId) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target || target.status !== 'Draft') {
      notify('Only Draft jobs can be deleted');
      return;
    }
    setJobs((prev) => prev.filter((j) => j.id !== jobId));
    notify('Draft job deleted');
  };

  const approveRecruiterJobAdmin = (jobId) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? { ...j, status: 'Published', isActive: true, isRecentlyPosted: true, postedLabel: 'Just now' }
          : j
      )
    );
    notify('Job approved and published to Candidate Discovery');
  };

  const recruiterUpdateApplication = (appId, { status, note = '', internalNotes }) => {
    const today = new Date().toISOString().slice(0, 10);
    const target = applications.find((a) => a.id === appId);
    if (!target) return;

    const nextStatus = status || target.status;
    const statusChanged = nextStatus !== target.status;

    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== appId) return app;
        const timelineEntry =
          statusChanged || note.trim()
            ? [
                ...app.timeline,
                {
                  date: today,
                  status: nextStatus,
                  note: note.trim() || `Recruiter moved application to ${nextStatus}.`
                }
              ]
            : app.timeline;
        return {
          ...app,
          status: nextStatus,
          lastUpdated: today,
          internalNotes: internalNotes !== undefined ? internalNotes : app.internalNotes,
          timeline: timelineEntry
        };
      })
    );

    if (statusChanged && (!target.candidateId || target.candidateId === candidate.id)) {
      setNotifications((prev) => [
        {
          id: `not-${Date.now()}`,
          category: 'Application Update',
          title: `${target.company}: ${nextStatus}`,
          message: `Your application for ${target.role} was updated to ${nextStatus}.`,
          time: 'Just now',
          read: false,
          tone: nextStatus === 'Selected' || nextStatus === 'Shortlisted' ? 'sage' : 'orange',
          link: '/app/applications'
        },
        ...prev
      ]);
    }

    setRecruiterActivities((prev) => [
      {
        id: `ract-${Date.now()}`,
        text: `${target.candidateName || 'Candidate'} moved to ${nextStatus} (${target.role})`,
        time: 'Just now',
        tone: 'sage'
      },
      ...prev.slice(0, 8)
    ]);
    notify(statusChanged ? `Moved candidate to ${nextStatus}` : 'Internal notes saved');
  };

  const scheduleRecruiterInterview = ({
    applicationId,
    roundTitle,
    scheduledDate,
    scheduledTime,
    interviewType,
    meetingLinkOrVenue,
    interviewerName,
    sendInvitation = true
  }) => {
    const app = applications.find((a) => a.id === applicationId);
    if (!app || !activeRecruiter) return null;
    const today = new Date().toISOString().slice(0, 10);

    const newInterview = {
      id: `iv-${Date.now()}`,
      applicationId: app.id,
      recruiterId: activeRecruiter.id,
      jobId: app.jobId,
      jobTitle: app.role,
      candidateName: app.candidateName || candidate.name,
      roundTitle: roundTitle.trim(),
      scheduledDate,
      scheduledTime,
      interviewType,
      meetingLinkOrVenue: meetingLinkOrVenue.trim(),
      interviewerName: interviewerName.trim(),
      status: 'Scheduled',
      invitationSent: sendInvitation,
      feedback: ''
    };

    setRecruiterInterviews((prev) => [newInterview, ...prev]);
    setApplications((prev) =>
      prev.map((item) =>
        item.id === app.id
          ? {
              ...item,
              status: 'Interview Scheduled',
              lastUpdated: today,
              interviewInfo: {
                round: newInterview.roundTitle,
                date: scheduledDate,
                time: scheduledTime,
                interviewer: interviewerName.trim(),
                mode: `${interviewType} · ${meetingLinkOrVenue.trim()}`,
                meetingLink: interviewType === 'Online' ? meetingLinkOrVenue.trim() : '',
                status: 'Scheduled'
              },
              timeline: [
                ...item.timeline,
                {
                  date: today,
                  status: 'Interview Scheduled',
                  note: `${newInterview.roundTitle} scheduled for ${scheduledDate} at ${scheduledTime} (${interviewType}).`
                }
              ]
            }
          : item
      )
    );

    if (sendInvitation && (!app.candidateId || app.candidateId === candidate.id)) {
      setNotifications((prev) => [
        {
          id: `not-${Date.now()}`,
          category: 'Application Update',
          title: `Interview invitation: ${app.company}`,
          message: `${newInterview.roundTitle} for ${app.role} on ${scheduledDate} at ${scheduledTime}.`,
          time: 'Just now',
          read: false,
          tone: 'sage',
          link: '/app/applications'
        },
        ...prev
      ]);
    }

    setRecruiterActivities((prev) => [
      {
        id: `ract-${Date.now()}`,
        text: `Scheduled ${newInterview.roundTitle} with ${newInterview.candidateName}`,
        time: 'Just now',
        tone: 'sage'
      },
      ...prev.slice(0, 8)
    ]);
    notify('Interview scheduled and invitation dispatched');
    return newInterview;
  };

  const updateRecruiterInterview = (interviewId, patch) => {
    const existing = recruiterInterviews.find((i) => i.id === interviewId);
    if (!existing) return;

    const updated = { ...existing, ...patch };
    setRecruiterInterviews((prev) => prev.map((i) => (i.id === interviewId ? updated : i)));

    const app = applications.find((a) => a.id === existing.applicationId);
    if (app) {
      const today = new Date().toISOString().slice(0, 10);
      setApplications((prev) =>
        prev.map((item) =>
          item.id === app.id
            ? {
                ...item,
                lastUpdated: today,
                interviewInfo: {
                  round: updated.roundTitle,
                  date: updated.scheduledDate,
                  time: updated.scheduledTime,
                  interviewer: updated.interviewerName,
                  mode: `${updated.interviewType} · ${updated.meetingLinkOrVenue}`,
                  meetingLink:
                    updated.interviewType === 'Online' ? updated.meetingLinkOrVenue : '',
                  status: updated.status
                },
                timeline:
                  patch.status === 'Rescheduled' || patch.status === 'Cancelled'
                    ? [
                        ...item.timeline,
                        {
                          date: today,
                          status: item.status,
                          note: `Interview ${patch.status.toLowerCase()}: ${updated.roundTitle} (${updated.scheduledDate} ${updated.scheduledTime}).`
                        }
                      ]
                    : item.timeline
              }
            : item
        )
      );

      if (
        (patch.status === 'Rescheduled' || patch.status === 'Cancelled') &&
        (!app.candidateId || app.candidateId === candidate.id)
      ) {
        setNotifications((prev) => [
          {
            id: `not-${Date.now()}`,
            category: 'Application Update',
            title: `Interview ${patch.status}: ${app.company}`,
            message: `${updated.roundTitle} (${updated.scheduledDate} ${updated.scheduledTime}) was marked ${patch.status}.`,
            time: 'Just now',
            read: false,
            tone: patch.status === 'Cancelled' ? 'orange' : 'yellow',
            link: '/app/applications'
          },
          ...prev
        ]);
      }
    }
    notify('Interview record updated');
  };

  const toggleSaveCandidate = (candidateId) => {
    if (activeRecruiter?.verificationStatus !== 'Verified') {
      notify('Company verification required to save candidates');
      return;
    }
    setSavedCandidateIds((prev) => {
      const exists = prev.includes(candidateId);
      const next = exists ? prev.filter((id) => id !== candidateId) : [...prev, candidateId];
      notify(exists ? 'Removed from saved candidates' : 'Candidate saved to shortlist');
      return next;
    });
  };

  const loginUser = ({ email, role = 'candidate', name, recruiterId }) => {
    const safeRole = ['candidate', 'recruiter', 'admin'].includes(role) ? role : 'candidate';
    setUserRole(safeRole);
    setIsAuthenticated(true);
    if (safeRole === 'recruiter') {
      if (recruiterId) {
        setActiveRecruiterId(recruiterId);
      } else if (email) {
        const match = recruitersDirectory.find(
          (r) => r.email.toLowerCase() === email.toLowerCase()
        );
        if (match) setActiveRecruiterId(match.id);
      }
    } else if (safeRole === 'candidate' && (name || email)) {
      setCandidate((prev) => ({
        ...prev,
        name: name || prev.name,
        email: email || prev.email
      }));
    }
    notify(
      safeRole === 'admin'
        ? 'Signed in to Nextdoor Admin'
        : safeRole === 'recruiter'
          ? 'Signed in to Recruiter Workspace'
          : 'Welcome back to Nextdoor'
    );
  };

  const logoutUser = () => {
    setIsAuthenticated(false);
    setUserRole('candidate');
  };

  const resetDemoData = () => {
    Object.keys(window.localStorage).forEach((k) => {
      if (k.startsWith(STORAGE_PREFIX)) {
        window.localStorage.removeItem(k);
      }
    });
    setCandidate(INITIAL_CANDIDATE);
    setJobs(INITIAL_JOBS);
    setSavedJobIds(['job-101', 'job-103', 'job-104']);
    setApplications(INITIAL_APPLICATIONS);
    setTechnicalFields(INITIAL_TECHNICAL_FIELDS);
    setQuestions(INITIAL_QUESTIONS);
    setExams(INITIAL_EXAMS);
    setAttempts(INITIAL_ATTEMPTS);
    setLearningResources(INITIAL_LEARNING_RESOURCES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setTelegramSettings(INITIAL_TELEGRAM_SETTINGS);
    setCandidatesDirectory(INITIAL_CANDIDATES_DIRECTORY);
    setRecruitersDirectory(INITIAL_RECRUITERS_DIRECTORY);
    setActiveRecruiterId('rec-01');
    setSavedCandidateIds(['cand-02', 'cand-03']);
    setRecruiterInterviews(INITIAL_RECRUITER_INTERVIEWS);
    notify('Workspace reset to default sample data');
  };

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        isAuthenticated,
        loginUser,
        logoutUser,
        candidate,
        updateCandidateProfile,
        jobs,
        setJobs,
        savedJobIds,
        toggleSaveJob,
        applications,
        trackOrApplyJob,
        updateApplicationStatus,
        updateApplicationNotes,
        technicalFields,
        setTechnicalFields,
        addTechnicalField,
        updateTechnicalField,
        toggleFieldActive,
        addSubjectToField,
        removeSubjectFromField,
        addTopicToSubject,
        removeTopicFromSubject,
        questions,
        setQuestions,
        exams,
        setExams,
        attempts,
        submitExamAttempt,
        toggleAttemptRelease,
        learningResources,
        setLearningResources,
        toggleLearningCompleted,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        telegramSettings,
        setTelegramSettings,
        candidatesDirectory,
        setCandidatesDirectory,
        recruitersDirectory,
        activeRecruiter,
        setActiveRecruiterId,
        discoverableCandidates,
        savedCandidateIds,
        toggleSaveCandidate,
        recruiterInterviews,
        recruiterActivities,
        registerRecruiter,
        updateRecruiterVerification,
        updateCompanyProfile,
        updateRecruiterAccount,
        saveOrPublishRecruiterJob,
        updateRecruiterJobStatus,
        deleteRecruiterDraft,
        approveRecruiterJobAdmin,
        recruiterUpdateApplication,
        scheduleRecruiterInterview,
        updateRecruiterInterview,
        activeExamSession,
        setActiveExamSession,
        notify,
        resetDemoData
      }}
    >
      {children}
      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{toastMessage}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
