import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function SavedCandidates() {
  const { discoverableCandidates, savedCandidateIds, toggleSaveCandidate } = useApp();

  const savedList = discoverableCandidates.filter(
    (c) => savedCandidateIds.includes(c.id) && c.allowRecruiterDiscovery
  );

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Recruiter Shortlist</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Saved Candidates
          </h1>
          <p className="page-subtitle">
            Consented candidates bookmarked for active and upcoming roles.
          </p>
        </div>
        <Link to="/recruiter/candidates" className="btn btn-secondary">
          Discover More Candidates
        </Link>
      </div>

      {savedList.length === 0 ? (
        <div className="empty-state stack-sm">
          <h3>No saved candidates yet</h3>
          <p className="text-secondary">
            Save promising profiles from Find Candidates to organize your shortlist here.
          </p>
          <div>
            <Link to="/recruiter/candidates" className="btn btn-primary btn-sm">
              Browse Candidates
            </Link>
          </div>
        </div>
      ) : (
        <div className="two-col-even">
          {savedList.map((cand) => (
            <article key={cand.id} className="surface-bordered stack-sm">
              <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <h2 style={{ fontSize: '1.1rem' }}>{cand.name}</h2>
                  <div className="text-secondary" style={{ fontSize: '0.86rem' }}>
                    {cand.headline}
                  </div>
                  <div className="font-mono text-muted" style={{ fontSize: '0.76rem', marginTop: '0.2rem' }}>
                    {cand.location} · {cand.experienceYears} yrs exp
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => toggleSaveCandidate(cand.id)}
                >
                  Remove
                </button>
              </div>

              <div className="pill-row">
                {(cand.skills || []).slice(0, 5).map((s) => (
                  <span key={s.name} className="tag">
                    {s.name}
                  </span>
                ))}
              </div>

              {cand.shareAssessmentScores && cand.consentedAssessments?.length > 0 && (
                <div className="surface-paper" style={{ padding: '0.65rem 0.85rem', fontSize: '0.84rem' }}>
                  <strong>Consented assessment:</strong> {cand.consentedAssessments[0].fieldName} (
                  <span className="font-mono">{cand.consentedAssessments[0].percentage}%</span>)
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
