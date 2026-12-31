import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { JOB_CATEGORIES, EXPERIENCE_LEVELS } from '../data/jobs';

export default function PostJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const {
    activeRecruiter,
    jobs,
    technicalFields,
    saveOrPublishRecruiterJob
  } = useApp();

  const existingJob = jobId ? jobs.find((j) => j.id === jobId) : null;
  const isVerified = activeRecruiter?.verificationStatus === 'Verified';

  const [form, setForm] = useState({
    title: '',
    company: activeRecruiter?.company?.name || '',
    category: JOB_CATEGORIES[0],
    description: '',
    responsibilities: '',
    skills: '',
    qualifications: '',
    experienceLevel: EXPERIENCE_LEVELS[2],
    experienceRange: '2–4 years',
    employmentType: 'Full-time',
    workMode: 'Hybrid',
    location: 'Bengaluru, India',
    salaryRange: '',
    deadline: '',
    vacancies: 1,
    assessmentRequirement: ''
  });

  useEffect(() => {
    if (existingJob) {
      setForm({
        title: existingJob.title || '',
        company: existingJob.company || activeRecruiter?.company?.name || '',
        category: existingJob.category || JOB_CATEGORIES[0],
        description: existingJob.summary || '',
        responsibilities: (existingJob.responsibilities || []).join('\n'),
        skills: (existingJob.skills || []).join(', '),
        qualifications: (existingJob.requirements || []).join('\n'),
        experienceLevel: existingJob.experienceLevel || EXPERIENCE_LEVELS[2],
        experienceRange: existingJob.experienceYears || '2–4 years',
        employmentType: existingJob.employmentType || 'Full-time',
        workMode: existingJob.workMode || 'Hybrid',
        location: existingJob.location || '',
        salaryRange: existingJob.salary && existingJob.salary !== 'Competitive / Undisclosed' ? existingJob.salary : '',
        deadline: existingJob.deadline || '',
        vacancies: existingJob.vacancies || 1,
        assessmentRequirement: existingJob.assessmentRequirement || ''
      });
    }
  }, [existingJob?.id]);

  const handleSubmitStatus = (desiredStatus) => {
    const saved = saveOrPublishRecruiterJob(
      { ...form, status: desiredStatus },
      existingJob?.id || null
    );
    if (saved) {
      navigate('/recruiter/jobs');
    }
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">
            {existingJob ? 'Edit Job Listing' : 'New Job Listing'}
          </span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            {existingJob ? existingJob.title : 'Post a Job'}
          </h1>
          <p className="page-subtitle">
            Published listings appear immediately in Candidate Discovery and Recommended Jobs.
          </p>
        </div>

        <Link to="/recruiter/jobs" className="btn btn-secondary">
          Back to My Jobs
        </Link>
      </div>

      {!isVerified && (
        <div className="surface-paper" style={{ borderLeft: '3px solid var(--accent-yellow)' }}>
          <strong>Company verification is {activeRecruiter?.verificationStatus}.</strong> You can
          save listings as <strong>Draft</strong> or submit them for{' '}
          <strong>Pending approval</strong>. Direct public publishing unlocks once verified.
        </div>
      )}

      <form
        className="surface-bordered stack-md"
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmitStatus(isVerified ? 'Published' : 'Pending approval');
        }}
      >
        <div className="two-col-even">
          <div className="field">
            <label className="field-label" htmlFor="pj-title">
              Job title
            </label>
            <input
              id="pj-title"
              className="input"
              required
              placeholder="e.g., Frontend Product Engineer"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-company">
              Company
            </label>
            <input
              id="pj-company"
              className="input"
              required
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>
        </div>

        <div className="three-col-grid">
          <div className="field">
            <label className="field-label" htmlFor="pj-cat">
              Category
            </label>
            <select
              id="pj-cat"
              className="select"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {JOB_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-emp">
              Employment type
            </label>
            <select
              id="pj-emp"
              className="select"
              value={form.employmentType}
              onChange={(e) => setForm({ ...form, employmentType: e.target.value })}
            >
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
              <option value="Part-time">Part-time</option>
            </select>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-mode">
              Work mode
            </label>
            <select
              id="pj-mode"
              className="select"
              value={form.workMode}
              onChange={(e) => setForm({ ...form, workMode: e.target.value })}
            >
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>
        </div>

        <div className="three-col-grid">
          <div className="field">
            <label className="field-label" htmlFor="pj-loc">
              Location
            </label>
            <input
              id="pj-loc"
              className="input"
              required
              placeholder="e.g., Bengaluru, India or Remote"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-exp">
              Experience range
            </label>
            <input
              id="pj-exp"
              className="input"
              required
              placeholder="e.g., 2–4 years"
              value={form.experienceRange}
              onChange={(e) => setForm({ ...form, experienceRange: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-lvl">
              Experience bracket
            </label>
            <select
              id="pj-lvl"
              className="select"
              value={form.experienceLevel}
              onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
            >
              {EXPERIENCE_LEVELS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="three-col-grid">
          <div className="field">
            <label className="field-label" htmlFor="pj-sal">
              Salary range (optional)
            </label>
            <input
              id="pj-sal"
              className="input"
              placeholder="e.g., ₹16L – ₹22L / yr"
              value={form.salaryRange}
              onChange={(e) => setForm({ ...form, salaryRange: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-deadline">
              Application deadline
            </label>
            <input
              id="pj-deadline"
              type="date"
              className="input"
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-vac">
              Number of vacancies
            </label>
            <input
              id="pj-vac"
              type="number"
              min={1}
              className="input font-mono"
              value={form.vacancies}
              onChange={(e) => setForm({ ...form, vacancies: e.target.value })}
            />
          </div>
        </div>

        <div className="two-col-even">
          <div className="field">
            <label className="field-label" htmlFor="pj-skills">
              Required technical skills (comma separated)
            </label>
            <input
              id="pj-skills"
              className="input"
              required
              placeholder="React, JavaScript, Node.js, PostgreSQL"
              value={form.skills}
              onChange={(e) => setForm({ ...form, skills: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-asm">
              Assessment requirement (optional)
            </label>
            <select
              id="pj-asm"
              className="select"
              value={form.assessmentRequirement}
              onChange={(e) => setForm({ ...form, assessmentRequirement: e.target.value })}
            >
              <option value="">None (Optional)</option>
              {technicalFields
                .filter((f) => f.active)
                .map((f) => (
                  <option key={f.id} value={f.name}>
                    {f.name}
                  </option>
                ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="pj-desc">
            Job description
          </label>
          <textarea
            id="pj-desc"
            className="textarea"
            required
            placeholder="Describe the role, team context, and engineering problems..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="two-col-even">
          <div className="field">
            <label className="field-label" htmlFor="pj-resp">
              Responsibilities (one per line)
            </label>
            <textarea
              id="pj-resp"
              className="textarea"
              placeholder="Build responsive product interfaces&#10;Partner with backend engineers on API design"
              value={form.responsibilities}
              onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="pj-qual">
              Required qualifications (one per line)
            </label>
            <textarea
              id="pj-qual"
              className="textarea"
              placeholder="Strong JavaScript and React fundamentals&#10;Portfolio or production web systems experience"
              value={form.qualifications}
              onChange={(e) => setForm({ ...form, qualifications: e.target.value })}
            />
          </div>
        </div>

        <div className="flex-between surface-ruled" style={{ flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => handleSubmitStatus('Draft')}
          >
            Save as Draft
          </button>

          <div className="flex-center">
            {!isVerified ? (
              <button type="submit" className="btn btn-primary">
                Submit for Admin Approval
              </button>
            ) : (
              <button type="submit" className="btn btn-primary">
                Publish Job Listing
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
