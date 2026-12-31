import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import { BookmarkIcon } from '../components/Icons';

export default function FindCandidates() {
  const {
    activeRecruiter,
    discoverableCandidates,
    savedCandidateIds,
    toggleSaveCandidate
  } = useApp();

  const [search, setSearch] = useState('');
  const [skillFilter, setSkillFilter] = useState('');
  const [educationFilter, setEducationFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [minExp, setMinExp] = useState('All');
  const [minScore, setMinScore] = useState('All');
  const [inspectCandidate, setInspectCandidate] = useState(null);

  const isVerified = activeRecruiter?.verificationStatus === 'Verified';

  const filteredCandidates = useMemo(() => {
    const q = search.trim().toLowerCase();
    return discoverableCandidates.filter((cand) => {
      // Strictly respect candidate discovery opt-in
      if (!cand.allowRecruiterDiscovery) return false;

      const skillNames = (cand.skills || []).map((s) => s.name.toLowerCase());
      const eduText = (cand.education || [])
        .map((e) => `${e.degree} ${e.institution}`)
        .join(' ')
        .toLowerCase();

      if (q) {
        const hay = `${cand.name} ${cand.headline} ${skillNames.join(' ')} ${eduText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (skillFilter.trim()) {
        const target = skillFilter.trim().toLowerCase();
        if (!skillNames.some((s) => s.includes(target))) return false;
      }
      if (educationFilter.trim() && !eduText.includes(educationFilter.trim().toLowerCase())) {
        return false;
      }
      if (
        locationFilter.trim() &&
        !(cand.location || '').toLowerCase().includes(locationFilter.trim().toLowerCase())
      ) {
        return false;
      }
      if (minExp !== 'All' && (cand.experienceYears || 0) < Number(minExp)) {
        return false;
      }
      if (minScore !== 'All') {
        // Respect consent: never filter or reveal unconsented scores
        if (!cand.shareAssessmentScores) return false;
        const threshold = Number(minScore);
        const hasQualifyingReport = (cand.consentedAssessments || []).some(
          (rep) => rep.percentage >= threshold
        );
        if (!hasQualifyingReport) return false;
      }
      return true;
    });
  }, [
    discoverableCandidates,
    search,
    skillFilter,
    educationFilter,
    locationFilter,
    minExp,
    minScore
  ]);

  if (!isVerified) {
    return (
      <div className="stack-lg">
        <div className="page-header">
          <div>
            <span className="eyebrow">Verification Required</span>
            <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
              Find Candidates
            </h1>
          </div>
        </div>
        <div className="empty-state stack-md">
          <span className="tag tag-yellow" style={{ alignSelf: 'center' }}>
            Verification Status: {activeRecruiter?.verificationStatus}
          </span>
          <h2>Candidate discovery requires a verified company profile</h2>
          <p className="text-secondary" style={{ maxWidth: '54ch', margin: '0 auto' }}>
            To protect candidate privacy, only verified recruiters can search candidate profiles and
            view consented assessment reports.
          </p>
          <div>
            <Link to="/recruiter/company" className="btn btn-primary">
              View Company Verification Status
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Consent-First Talent Discovery</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Find Candidates
          </h1>
          <p className="page-subtitle">
            Only candidates who opted into recruiter discovery appear here. Assessment scores are
            shown solely when candidates explicitly consented to share them.
          </p>
        </div>
        <Link to="/recruiter/saved" className="btn btn-secondary">
          Saved Shortlist ({savedCandidateIds.length})
        </Link>
      </div>

      {/* Filters */}
      <div className="surface-paper stack-sm">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search candidate name, headline, project, or skill..."
          ariaLabel="Search candidates"
        />
        <div className="three-col-grid">
          <div className="field">
            <label className="field-label" htmlFor="fc-skill">
              Technical skill
            </label>
            <input
              id="fc-skill"
              className="input"
              placeholder="e.g., React, Python, AWS"
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="fc-edu">
              Education
            </label>
            <input
              id="fc-edu"
              className="input"
              placeholder="e.g., B.Tech, M.Tech, BITS"
              value={educationFilter}
              onChange={(e) => setEducationFilter(e.target.value)}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="fc-loc">
              Location
            </label>
            <input
              id="fc-loc"
              className="input"
              placeholder="e.g., Bengaluru, Pune, Remote"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
          </div>
        </div>

        <div className="two-col-even">
          <div className="field">
            <label className="field-label" htmlFor="fc-exp">
              Experience
            </label>
            <select
              id="fc-exp"
              className="select"
              value={minExp}
              onChange={(e) => setMinExp(e.target.value)}
            >
              <option value="All">Any experience</option>
              <option value="1">1+ years</option>
              <option value="2">2+ years</option>
              <option value="4">4+ years</option>
            </select>
          </div>
          <div className="field">
            <label className="field-label" htmlFor="fc-score">
              Consented assessment performance
            </label>
            <select
              id="fc-score"
              className="select"
              value={minScore}
              onChange={(e) => setMinScore(e.target.value)}
            >
              <option value="All">All candidates (including non-shared)</option>
              <option value="70">70%+ (consented scores only)</option>
              <option value="80">80%+ (consented scores only)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="font-mono text-muted" style={{ fontSize: '0.8rem' }}>
        Showing {filteredCandidates.length} consented candidate
        {filteredCandidates.length === 1 ? '' : 's'} · Sorted holistically, not by MCQ score alone
      </div>

      {filteredCandidates.length === 0 ? (
        <div className="empty-state stack-sm">
          <h3>No consented candidates match these filters</h3>
          <p className="text-secondary">Try broadening your skill, location, or score criteria.</p>
        </div>
      ) : (
        <div className="two-col-even">
          {filteredCandidates.map((cand) => {
            const isSaved = savedCandidateIds.includes(cand.id);
            return (
              <article key={cand.id} className="surface-bordered stack-md">
                <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <h2 style={{ fontSize: '1.12rem' }}>{cand.name}</h2>
                    <div className="text-secondary" style={{ fontSize: '0.86rem', marginTop: '0.15rem' }}>
                      {cand.headline}
                    </div>
                    <div className="font-mono text-muted" style={{ fontSize: '0.76rem', marginTop: '0.2rem' }}>
                      {cand.location} · {cand.experienceYears} yr
                      {cand.experienceYears === 1 ? '' : 's'} exp
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`icon-btn ${isSaved ? 'active' : ''}`}
                    onClick={() => toggleSaveCandidate(cand.id)}
                    aria-label={isSaved ? 'Remove candidate from shortlist' : 'Save candidate'}
                  >
                    <BookmarkIcon size={15} filled={isSaved} />
                  </button>
                </div>

                <div className="pill-row">
                  {(cand.skills || []).slice(0, 5).map((s) => (
                    <span key={s.name} className="tag">
                      {s.name}
                    </span>
                  ))}
                </div>

                {cand.projects?.[0] && (
                  <div className="surface-paper" style={{ padding: '0.75rem 0.9rem', fontSize: '0.84rem' }}>
                    <strong>Featured project:</strong> {cand.projects[0].name}
                    <div className="text-muted" style={{ fontSize: '0.78rem', marginTop: '0.15rem' }}>
                      {cand.projects[0].summary}
                    </div>
                  </div>
                )}

                <div className="flex-between surface-ruled" style={{ flexWrap: 'wrap' }}>
                  {cand.shareAssessmentScores ? (
                    cand.consentedAssessments?.length > 0 ? (
                      <span className="tag tag-sage font-mono">
                        {cand.consentedAssessments[0].fieldName.split(' ')[0]}:{' '}
                        {cand.consentedAssessments[0].percentage}%
                      </span>
                    ) : (
                      <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                        No released field exams yet
                      </span>
                    )
                  ) : (
                    <span className="tag">Assessment scores private</span>
                  )}

                  <div className="flex-center">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setInspectCandidate(cand)}
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {inspectCandidate && (
        <div
          className="modal-backdrop"
          onClick={() => setInspectCandidate(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-panel stack-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex-between">
              <span className="eyebrow">Candidate Dossier</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setInspectCandidate(null)}
              >
                Close
              </button>
            </div>

            <div className="flex-between" style={{ alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: '1.4rem' }}>{inspectCandidate.name}</h2>
                <p className="text-secondary">{inspectCandidate.headline}</p>
                <div className="font-mono text-muted" style={{ fontSize: '0.78rem' }}>
                  {inspectCandidate.location} · {inspectCandidate.experienceYears} yrs experience
                </div>
              </div>
              <button
                type="button"
                className={`btn btn-sm ${
                  savedCandidateIds.includes(inspectCandidate.id) ? 'btn-sage' : 'btn-primary'
                }`}
                onClick={() => toggleSaveCandidate(inspectCandidate.id)}
              >
                {savedCandidateIds.includes(inspectCandidate.id) ? 'Saved' : 'Save to Shortlist'}
              </button>
            </div>

            <div className="stack-xs">
              <span className="eyebrow">Technical Skills</span>
              <div className="pill-row">
                {(inspectCandidate.skills || []).map((s) => (
                  <span key={s.name} className="tag">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="stack-xs">
              <span className="eyebrow">Education</span>
              {(inspectCandidate.education || []).map((e, idx) => (
                <div key={idx} style={{ fontSize: '0.88rem' }}>
                  <strong>{e.degree}</strong> — {e.institution}{' '}
                  <span className="font-mono text-muted">({e.period})</span>
                </div>
              ))}
            </div>

            <div className="stack-xs">
              <span className="eyebrow">Projects</span>
              {(inspectCandidate.projects || []).map((p, idx) => (
                <div key={idx} className="surface-paper" style={{ padding: '0.75rem 0.9rem' }}>
                  <strong>{p.name}</strong>
                  <div className="font-mono text-muted" style={{ fontSize: '0.74rem' }}>
                    {p.stack}
                  </div>
                  <p className="text-secondary" style={{ fontSize: '0.84rem', marginTop: '0.2rem' }}>
                    {p.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="surface-ruled stack-xs">
              <span className="eyebrow">Consented Assessment Reports</span>
              {!inspectCandidate.shareAssessmentScores ? (
                <p className="text-muted" style={{ fontSize: '0.86rem' }}>
                  This candidate has chosen to keep their assessment scores private.
                </p>
              ) : inspectCandidate.consentedAssessments?.length > 0 ? (
                inspectCandidate.consentedAssessments.map((rep, idx) => (
                  <div key={idx} className="flex-between surface-paper" style={{ padding: '0.7rem 0.9rem' }}>
                    <div>
                      <strong>{rep.fieldName}</strong>
                      <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                        {rep.examTitle} · {rep.completedAt}
                      </div>
                    </div>
                    <span className="tag tag-sage font-mono">{rep.percentage}%</span>
                  </div>
                ))
              ) : (
                <p className="text-muted" style={{ fontSize: '0.86rem' }}>
                  No released technical assessment reports yet.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
