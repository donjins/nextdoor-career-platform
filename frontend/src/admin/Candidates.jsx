import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/SearchBar';

export default function Candidates() {
  const { candidatesDirectory, setCandidatesDirectory, technicalFields, notify } = useApp();
  const [search, setSearch] = useState('');
  const [fieldFilter, setFieldFilter] = useState('All');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return candidatesDirectory.filter((c) => {
      if (fieldFilter !== 'All' && c.preferredField !== fieldFilter) return false;
      if (q) {
        const hay = `${c.name} ${c.email} ${c.location} ${c.preferredField} ${c.topSkills.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [candidatesDirectory, search, fieldFilter]);

  const updateStatus = (id, status) => {
    setCandidatesDirectory((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
    if (selectedCandidate?.id === id) {
      setSelectedCandidate((prev) => ({ ...prev, status }));
    }
    notify(`Candidate status updated to ${status}`);
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Candidate Directory</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Candidate Management
          </h1>
          <p className="page-subtitle">
            Review candidate preferred technical fields, per-field exam scores, and application
            activity.
          </p>
        </div>
      </div>

      <div className="discover-toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search name, email, city, field, or skill..."
          ariaLabel="Search candidates"
        />
        <select
          className="select"
          style={{ width: 'auto', minWidth: '210px' }}
          value={fieldFilter}
          onChange={(e) => setFieldFilter(e.target.value)}
          aria-label="Filter by preferred field"
        >
          <option value="All">All technical fields</option>
          {technicalFields.map((f) => (
            <option key={f.id} value={f.name}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Candidate</th>
              <th>Preferred Field</th>
              <th>Location</th>
              <th>Top Skills</th>
              <th>Field Scores</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td>
                  <strong>{c.name}</strong>
                  <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                    {c.email}
                  </div>
                </td>
                <td>{c.preferredField}</td>
                <td>{c.location}</td>
                <td>
                  <div className="pill-row">
                    {c.topSkills.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="font-mono" style={{ fontSize: '0.8rem' }}>
                  {Object.entries(c.fieldScores || {})
                    .map(([fname, score]) => `${fname.split(' ')[0]}: ${score}%`)
                    .join(' · ')}
                </td>
                <td>
                  <select
                    className="select"
                    style={{ padding: '0.28rem 0.5rem', fontSize: '0.8rem', width: 'auto' }}
                    value={c.status}
                    onChange={(e) => updateStatus(c.id, e.target.value)}
                    aria-label={`Status for ${c.name}`}
                  >
                    <option value="Active">Active</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Placed">Placed</option>
                    <option value="Needs Support">Needs Support</option>
                  </select>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedCandidate(c)}
                  >
                    Inspect
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedCandidate && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedCandidate(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-panel stack-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex-between">
              <span className="eyebrow">Candidate Profile Summary</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedCandidate(null)}
              >
                Close
              </button>
            </div>
            <div>
              <h2 style={{ fontSize: '1.35rem' }}>{selectedCandidate.name}</h2>
              <p className="text-secondary">
                {selectedCandidate.email} · {selectedCandidate.location}
              </p>
            </div>
            <div className="surface-paper stack-xs">
              <span className="eyebrow">Preferred Technical Field</span>
              <div style={{ fontWeight: 600 }}>{selectedCandidate.preferredField}</div>
            </div>
            <div className="surface-paper stack-xs">
              <span className="eyebrow">Separate Field Scores</span>
              {Object.entries(selectedCandidate.fieldScores || {}).map(([fname, score]) => (
                <div key={fname} className="flex-between">
                  <span>{fname}</span>
                  <strong className="font-mono">{score}%</strong>
                </div>
              ))}
            </div>
            <div>
              <span className="eyebrow">Primary Skills</span>
              <div className="pill-row" style={{ marginTop: '0.45rem' }}>
                {selectedCandidate.topSkills.map((s) => (
                  <span key={s} className="tag tag-sage">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
