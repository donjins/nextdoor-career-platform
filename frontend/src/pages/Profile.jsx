import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function Profile() {
  const { candidate, updateCandidateProfile, technicalFields } = useApp();

  const [personalForm, setPersonalForm] = useState({
    name: candidate.name,
    email: candidate.email,
    headline: candidate.headline,
    location: candidate.location,
    phone: candidate.phone,
    website: candidate.website,
    github: candidate.github,
    bio: candidate.bio
  });

  const [preferredFields, setPreferredFields] = useState(
    candidate.preferredFields || ['Frontend Development']
  );

  const [newSkill, setNewSkill] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(70);

  const [newEdu, setNewEdu] = useState({
    institution: '',
    degree: '',
    period: '',
    grade: ''
  });
  const [newExp, setNewExp] = useState({
    role: '',
    company: '',
    period: '',
    summary: ''
  });
  const [newProject, setNewProject] = useState({ name: '', stack: '', summary: '' });

  const [prefs, setPrefs] = useState({
    targetRoles: candidate.preferences.targetRoles.join(', '),
    preferredLocations: candidate.preferences.preferredLocations.join(', '),
    workMode: candidate.preferences.workMode,
    minimumSalary: candidate.preferences.minimumSalary
  });

  const activeFieldNames = technicalFields.filter((f) => f.active).map((f) => f.name);

  const togglePreferredField = (fieldName) => {
    const next = preferredFields.includes(fieldName)
      ? preferredFields.filter((f) => f !== fieldName)
      : [...preferredFields, fieldName];
    setPreferredFields(next);
    updateCandidateProfile({ preferredFields: next });
  };

  const handleSavePersonal = (e) => {
    e.preventDefault();
    updateCandidateProfile(personalForm);
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkill.trim()) return;
    const exists = candidate.skills.some(
      (s) => s.name.toLowerCase() === newSkill.trim().toLowerCase()
    );
    if (exists) return;
    updateCandidateProfile({
      skills: [
        ...candidate.skills,
        { name: newSkill.trim(), level: Number(newSkillLevel), retention: 75, trend: '+0%' }
      ]
    });
    setNewSkill('');
  };

  const handleRemoveSkill = (skillName) => {
    updateCandidateProfile({
      skills: candidate.skills.filter((s) => s.name !== skillName)
    });
  };

  const handleAddEducation = (e) => {
    e.preventDefault();
    if (!newEdu.degree.trim() || !newEdu.institution.trim()) return;
    updateCandidateProfile({
      education: [...candidate.education, { id: `edu-${Date.now()}`, ...newEdu }]
    });
    setNewEdu({ institution: '', degree: '', period: '', grade: '' });
  };

  const handleAddExperience = (e) => {
    e.preventDefault();
    if (!newExp.role.trim() || !newExp.company.trim()) return;
    updateCandidateProfile({
      experience: [...candidate.experience, { id: `exp-${Date.now()}`, ...newExp }]
    });
    setNewExp({ role: '', company: '', period: '', summary: '' });
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.name.trim()) return;
    updateCandidateProfile({
      projects: [...candidate.projects, { id: `proj-${Date.now()}`, ...newProject }]
    });
    setNewProject({ name: '', stack: '', summary: '' });
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    updateCandidateProfile({
      resume: {
        fileName: file.name,
        updatedAt: new Date().toISOString().slice(0, 10),
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`
      }
    });
  };

  const handleClearResume = () => {
    updateCandidateProfile({ resume: null });
  };

  const handleSavePreferences = (e) => {
    e.preventDefault();
    updateCandidateProfile({
      preferences: {
        ...candidate.preferences,
        targetRoles: prefs.targetRoles
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        preferredLocations: prefs.preferredLocations
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        workMode: prefs.workMode,
        minimumSalary: prefs.minimumSalary
      }
    });
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Candidate Dossier</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Profile &amp; Preferred Fields
          </h1>
          <p className="page-subtitle">
            Complete your education, technical skills, projects, preferred technical fields, and
            optional work experience or resume. All technical examinations remain open regardless of
            experience.
          </p>
        </div>
        <div className="pill-row">
          {preferredFields.slice(0, 2).map((field) => (
            <span key={field} className="tag tag-sage">
              {field}
            </span>
          ))}
        </div>
      </div>

      {/* Preferred Technical Fields */}
      <section className="surface-paper stack-sm">
        <div className="flex-between" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2 className="section-heading">Preferred technical fields</h2>
            <p className="text-muted" style={{ fontSize: '0.84rem' }}>
              Select the fields you are targeting. You can still take examinations in any active
              field independently.
            </p>
          </div>
          <span className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
            {preferredFields.length} selected
          </span>
        </div>
        <div className="pill-row">
          {activeFieldNames.map((fieldName) => {
            const active = preferredFields.includes(fieldName);
            return (
              <button
                key={fieldName}
                type="button"
                className={`filter-pill ${active ? 'active' : ''}`}
                onClick={() => togglePreferredField(fieldName)}
              >
                {fieldName}
              </button>
            );
          })}
        </div>
      </section>

      {/* Privacy & Recruiter Consent Settings */}
      <section className="surface-bordered stack-sm">
        <div className="flex-between" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2 className="section-heading">Recruiter Discovery &amp; Assessment Consent</h2>
            <p className="text-muted" style={{ fontSize: '0.84rem' }}>
              Control whether verified recruiters can view your profile and consented assessment
              reports. Your choices take effect immediately.
            </p>
          </div>
          <span
            className={`tag ${
              candidate.privacy?.allowRecruiterDiscovery ? 'tag-sage' : 'tag-yellow'
            }`}
          >
            {candidate.privacy?.allowRecruiterDiscovery
              ? 'Discoverable by verified recruiters'
              : 'Private profile'}
          </span>
        </div>
        <div className="two-col-even" style={{ gap: '0.85rem' }}>
          <label
            className="surface-paper flex-between"
            style={{ padding: '0.85rem 1rem', cursor: 'pointer', gap: '0.75rem' }}
          >
            <div>
              <strong style={{ fontSize: '0.88rem' }}>Allow recruiter discovery</strong>
              <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                Verified recruiters can find your skills, projects, and education.
              </div>
            </div>
            <input
              type="checkbox"
              checked={Boolean(candidate.privacy?.allowRecruiterDiscovery)}
              onChange={(e) =>
                updateCandidateProfile({
                  privacy: {
                    ...(candidate.privacy || {}),
                    allowRecruiterDiscovery: e.target.checked
                  }
                })
              }
            />
          </label>

          <label
            className="surface-paper flex-between"
            style={{ padding: '0.85rem 1rem', cursor: 'pointer', gap: '0.75rem' }}
          >
            <div>
              <strong style={{ fontSize: '0.88rem' }}>Share assessment reports</strong>
              <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                Permit recruiters to view your released field examination scores.
              </div>
            </div>
            <input
              type="checkbox"
              checked={Boolean(candidate.privacy?.shareAssessmentScores)}
              onChange={(e) =>
                updateCandidateProfile({
                  privacy: {
                    ...(candidate.privacy || {}),
                    shareAssessmentScores: e.target.checked
                  }
                })
              }
            />
          </label>
        </div>
      </section>

      <div className="two-col-even" style={{ alignItems: 'start' }}>
        {/* Personal Info */}
        <form onSubmit={handleSavePersonal} className="surface-bordered stack-md">
          <h2 className="section-heading">Personal information</h2>

          <div className="field">
            <label className="field-label" htmlFor="prof-name">
              Full name
            </label>
            <input
              id="prof-name"
              className="input"
              value={personalForm.name}
              onChange={(e) => setPersonalForm({ ...personalForm, name: e.target.value })}
            />
          </div>

          <div className="two-col-even">
            <div className="field">
              <label className="field-label" htmlFor="prof-email">
                Email
              </label>
              <input
                id="prof-email"
                type="email"
                className="input"
                value={personalForm.email}
                onChange={(e) => setPersonalForm({ ...personalForm, email: e.target.value })}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="prof-phone">
                Phone
              </label>
              <input
                id="prof-phone"
                className="input"
                value={personalForm.phone}
                onChange={(e) => setPersonalForm({ ...personalForm, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="two-col-even">
            <div className="field">
              <label className="field-label" htmlFor="prof-headline">
                Headline
              </label>
              <input
                id="prof-headline"
                className="input"
                value={personalForm.headline}
                onChange={(e) => setPersonalForm({ ...personalForm, headline: e.target.value })}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="prof-loc">
                Location
              </label>
              <input
                id="prof-loc"
                className="input"
                value={personalForm.location}
                onChange={(e) => setPersonalForm({ ...personalForm, location: e.target.value })}
              />
            </div>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="prof-bio">
              Summary
            </label>
            <textarea
              id="prof-bio"
              className="textarea"
              value={personalForm.bio}
              onChange={(e) => setPersonalForm({ ...personalForm, bio: e.target.value })}
            />
          </div>

          <div>
            <button type="submit" className="btn btn-primary">
              Save Personal Info
            </button>
          </div>
        </form>

        {/* Right Column: Technical Skills, Resume (Optional) & Preferences */}
        <div className="stack-lg">
          <section className="surface-bordered stack-md">
            <h2 className="section-heading">Technical skills</h2>
            <div className="pill-row">
              {candidate.skills.map((skill) => (
                <span key={skill.name} className="tag" style={{ gap: '0.45rem' }}>
                  <span>
                    {skill.name} <span className="font-mono text-muted">({skill.level}%)</span>
                  </span>
                  <button
                    type="button"
                    aria-label={`Remove ${skill.name}`}
                    onClick={() => handleRemoveSkill(skill.name)}
                    style={{ fontWeight: 700, color: 'var(--ink-muted)' }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <form onSubmit={handleAddSkill} className="flex-center" style={{ flexWrap: 'wrap' }}>
              <input
                type="text"
                className="input"
                style={{ flex: 1, minWidth: '160px' }}
                placeholder="Add skill (e.g., Node.js, Docker, Java)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
              />
              <input
                type="number"
                className="input font-mono"
                style={{ width: '88px' }}
                min={10}
                max={100}
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value)}
                aria-label="Skill proficiency percentage"
              />
              <button type="submit" className="btn btn-secondary">
                Add Skill
              </button>
            </form>
          </section>

          <section className="surface-paper stack-sm">
            <div className="flex-between">
              <h2 className="section-heading">Resume (Optional)</h2>
              <span className="tag">Optional</span>
            </div>
            <div className="flex-between" style={{ flexWrap: 'wrap' }}>
              {candidate.resume ? (
                <div>
                  <div style={{ fontWeight: 600 }}>{candidate.resume.fileName}</div>
                  <div className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
                    Updated {candidate.resume.updatedAt} · {candidate.resume.size}
                  </div>
                </div>
              ) : (
                <span className="text-muted" style={{ fontSize: '0.86rem' }}>
                  No resume attached yet.
                </span>
              )}
              <div className="flex-center">
                {candidate.resume && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={handleClearResume}>
                    Remove
                  </button>
                )}
                <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                  {candidate.resume ? 'Replace PDF' : 'Upload PDF'}
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeChange}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          </section>

          <form onSubmit={handleSavePreferences} className="surface-bordered stack-md">
            <h2 className="section-heading">Role &amp; location preferences</h2>
            <div className="field">
              <label className="field-label" htmlFor="pref-roles">
                Target roles (comma separated)
              </label>
              <input
                id="pref-roles"
                className="input"
                value={prefs.targetRoles}
                onChange={(e) => setPrefs({ ...prefs, targetRoles: e.target.value })}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="pref-locs">
                Preferred locations
              </label>
              <input
                id="pref-locs"
                className="input"
                value={prefs.preferredLocations}
                onChange={(e) => setPrefs({ ...prefs, preferredLocations: e.target.value })}
              />
            </div>
            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="pref-mode">
                  Work mode
                </label>
                <input
                  id="pref-mode"
                  className="input"
                  value={prefs.workMode}
                  onChange={(e) => setPrefs({ ...prefs, workMode: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="pref-sal">
                  Expected compensation
                </label>
                <input
                  id="pref-sal"
                  className="input"
                  value={prefs.minimumSalary}
                  onChange={(e) => setPrefs({ ...prefs, minimumSalary: e.target.value })}
                />
              </div>
            </div>
            <div>
              <button type="submit" className="btn btn-primary btn-sm">
                Save Preferences
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Education, Work Experience (Optional) & Projects */}
      <div className="three-col-grid">
        <section className="surface-paper stack-sm">
          <h2 className="section-heading">Education</h2>
          {candidate.education.map((edu) => (
            <div key={edu.id} className="stack-xs surface-ruled" style={{ paddingTop: '0.6rem' }}>
              <strong>{edu.degree}</strong>
              <span className="text-secondary" style={{ fontSize: '0.86rem' }}>
                {edu.institution}
              </span>
              <span className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
                {edu.period} · {edu.grade}
              </span>
            </div>
          ))}
          <form onSubmit={handleAddEducation} className="stack-xs surface-ruled">
            <input
              type="text"
              className="input"
              placeholder="Degree / Program"
              value={newEdu.degree}
              onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })}
            />
            <input
              type="text"
              className="input"
              placeholder="Institution"
              value={newEdu.institution}
              onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })}
            />
            <div className="two-col-even" style={{ gap: '0.45rem' }}>
              <input
                type="text"
                className="input"
                placeholder="Years (e.g. 2022–2026)"
                value={newEdu.period}
                onChange={(e) => setNewEdu({ ...newEdu, period: e.target.value })}
              />
              <input
                type="text"
                className="input"
                placeholder="Grade / CGPA"
                value={newEdu.grade}
                onChange={(e) => setNewEdu({ ...newEdu, grade: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-secondary btn-sm">
              Add Education
            </button>
          </form>
        </section>

        <section className="surface-paper stack-sm">
          <div className="flex-between">
            <h2 className="section-heading">Work experience</h2>
            <span className="tag">Optional</span>
          </div>
          {candidate.experience.length === 0 ? (
            <p className="text-muted" style={{ fontSize: '0.85rem' }}>
              No work experience listed — optional for all examinations.
            </p>
          ) : (
            candidate.experience.map((exp) => (
              <div key={exp.id} className="stack-xs surface-ruled" style={{ paddingTop: '0.6rem' }}>
                <strong>{exp.role}</strong>
                <span className="text-secondary" style={{ fontSize: '0.86rem' }}>
                  {exp.company} · <span className="font-mono">{exp.period}</span>
                </span>
                <p className="text-secondary" style={{ fontSize: '0.84rem' }}>
                  {exp.summary}
                </p>
              </div>
            ))
          )}
          <form onSubmit={handleAddExperience} className="stack-xs surface-ruled">
            <input
              type="text"
              className="input"
              placeholder="Role / Internship title"
              value={newExp.role}
              onChange={(e) => setNewExp({ ...newExp, role: e.target.value })}
            />
            <input
              type="text"
              className="input"
              placeholder="Organization"
              value={newExp.company}
              onChange={(e) => setNewExp({ ...newExp, company: e.target.value })}
            />
            <input
              type="text"
              className="input"
              placeholder="Period (e.g. May 2025 – Aug 2025)"
              value={newExp.period}
              onChange={(e) => setNewExp({ ...newExp, period: e.target.value })}
            />
            <input
              type="text"
              className="input"
              placeholder="Brief summary"
              value={newExp.summary}
              onChange={(e) => setNewExp({ ...newExp, summary: e.target.value })}
            />
            <button type="submit" className="btn btn-secondary btn-sm">
              Add Experience
            </button>
          </form>
        </section>

        <section className="surface-paper stack-sm">
          <h2 className="section-heading">Projects</h2>
          {candidate.projects.map((proj) => (
            <div key={proj.id} className="stack-xs surface-ruled" style={{ paddingTop: '0.6rem' }}>
              <strong>{proj.name}</strong>
              <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                {proj.stack}
              </span>
              <p className="text-secondary" style={{ fontSize: '0.84rem' }}>
                {proj.summary}
              </p>
            </div>
          ))}

          <form onSubmit={handleAddProject} className="stack-xs surface-ruled">
            <input
              type="text"
              className="input"
              placeholder="New project title"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
            />
            <input
              type="text"
              className="input"
              placeholder="Tech stack (e.g. React, Node.js)"
              value={newProject.stack}
              onChange={(e) => setNewProject({ ...newProject, stack: e.target.value })}
            />
            <input
              type="text"
              className="input"
              placeholder="One-line outcome"
              value={newProject.summary}
              onChange={(e) => setNewProject({ ...newProject, summary: e.target.value })}
            />
            <button type="submit" className="btn btn-secondary btn-sm">
              Add Project
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
