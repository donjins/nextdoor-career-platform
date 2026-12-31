import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PLATFORM_ANALYTICS } from '../data/adminData';
import { TrendLineChart, HorizontalBarList } from '../components/Charts';

export default function AdminDashboard() {
  const {
    candidatesDirectory,
    recruitersDirectory,
    updateRecruiterVerification,
    jobs,
    technicalFields,
    questions,
    exams,
    resetDemoData
  } = useApp();

  const activeJobsCount = jobs.filter((j) => j.isActive).length;
  const activeFieldsCount = technicalFields.filter((f) => f.active).length;
  const publishedExamsCount = exams.filter((e) => e.published).length;

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Operations &amp; Content Governance</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Admin Dashboard
          </h1>
          <p className="page-subtitle">
            Manage technical fields, subjects, topics, role-based MCQ examinations, monitoring
            settings, and curated job listings.
          </p>
        </div>

        <div className="flex-center">
          <button type="button" className="btn btn-secondary btn-sm" onClick={resetDemoData}>
            Reset Sample Data
          </button>
          <Link to="/admin/fields" className="btn btn-primary btn-sm">
            Fields &amp; Topics
          </Link>
        </div>
      </div>

      {/* Key Operational Metrics */}
      <section className="pulse-strip">
        <div className="pulse-cell">
          <span className="eyebrow">Technical Fields</span>
          <div className="pulse-value tabular">
            {activeFieldsCount}{' '}
            <span className="text-muted" style={{ fontSize: '0.9rem' }}>
              / {technicalFields.length}
            </span>
          </div>
          <Link
            to="/admin/fields"
            className="text-muted"
            style={{ fontSize: '0.78rem', textDecoration: 'underline' }}
          >
            Manage fields &amp; topics -&gt;
          </Link>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Published Exams</span>
          <div className="pulse-value tabular">{publishedExamsCount}</div>
          <Link
            to="/admin/assessments"
            className="text-muted"
            style={{ fontSize: '0.78rem', textDecoration: 'underline' }}
          >
            Configure exams &amp; proctoring -&gt;
          </Link>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Question Bank</span>
          <div className="pulse-value tabular">{questions.length}</div>
          <Link
            to="/admin/questions"
            className="text-muted"
            style={{ fontSize: '0.78rem', textDecoration: 'underline' }}
          >
            Edit MCQ bank -&gt;
          </Link>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Active Jobs</span>
          <div className="pulse-value tabular">
            {activeJobsCount}{' '}
            <span className="text-muted" style={{ fontSize: '0.9rem' }}>
              / {jobs.length}
            </span>
          </div>
          <Link
            to="/admin/jobs"
            className="text-muted"
            style={{ fontSize: '0.78rem', textDecoration: 'underline' }}
          >
            Job listings -&gt;
          </Link>
        </div>
      </section>

      <div className="two-col-even">
        <section className="surface-paper stack-sm">
          <div className="flex-between">
            <h2 className="section-heading">Weekly examination completions</h2>
            <Link to="/admin/analytics" className="btn btn-ghost btn-sm">
              Details
            </Link>
          </div>
          <TrendLineChart
            data={PLATFORM_ANALYTICS.weeklyAssessmentsCompleted}
            valueKey="count"
            labelKey="label"
            unit=" exams"
            height={190}
          />
        </section>

        <section className="surface-bordered stack-sm">
          <h2 className="section-heading">Cohort topic gaps</h2>
          <p className="text-muted" style={{ fontSize: '0.82rem' }}>
            Topics most frequently requiring improvement across technical fields
          </p>
          <HorizontalBarList
            items={PLATFORM_ANALYTICS.topSkillGaps.map((g) => ({
              label: g.skill,
              value: g.gapPercent,
              tone: g.gapPercent >= 38 ? 'coral' : 'orange'
            }))}
          />
        </section>
      </div>

      {/* Recruiter & Company Verification Queue */}
      <section className="stack-sm">
        <div className="flex-between">
          <div>
            <h2 className="section-heading">Recruiter &amp; company verification</h2>
            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              Verify organizations before granting public job publishing and candidate discovery
            </p>
          </div>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Recruiter &amp; Designation</th>
                <th>Company</th>
                <th>Industry &amp; Size</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {recruitersDirectory.map((rec) => (
                <tr key={rec.id}>
                  <td>
                    <strong>{rec.fullName}</strong>
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                      {rec.designation} · {rec.email}
                    </div>
                  </td>
                  <td>
                    <strong>{rec.company?.name}</strong>
                    <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                      {rec.company?.website}
                    </div>
                  </td>
                  <td>
                    {rec.company?.industry} · {rec.company?.size}
                  </td>
                  <td>
                    <span
                      className={`tag ${
                        rec.verificationStatus === 'Verified'
                          ? 'tag-sage'
                          : rec.verificationStatus === 'Rejected'
                            ? 'tag-coral'
                            : 'tag-yellow'
                      }`}
                    >
                      {rec.verificationStatus}
                    </span>
                  </td>
                  <td>
                    <div className="flex-center">
                      {rec.verificationStatus !== 'Verified' && (
                        <button
                          type="button"
                          className="btn btn-sage btn-sm"
                          onClick={() => updateRecruiterVerification(rec.id, 'Verified')}
                        >
                          Verify
                        </button>
                      )}
                      {rec.verificationStatus !== 'Rejected' && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ color: 'var(--accent-coral-ink)' }}
                          onClick={() => updateRecruiterVerification(rec.id, 'Rejected')}
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Candidates Table */}
      <section className="stack-sm">
        <div className="flex-between">
          <h2 className="section-heading">Candidate activity by preferred field</h2>
          <Link to="/admin/candidates" className="btn btn-secondary btn-sm">
            View all candidates
          </Link>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Preferred Field</th>
                <th>Field Scores</th>
                <th>Active Apps</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {candidatesDirectory.map((c) => (
                <tr key={c.id}>
                  <td>
                    <strong>{c.name}</strong>
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                      {c.email}
                    </div>
                  </td>
                  <td>{c.preferredField}</td>
                  <td className="font-mono" style={{ fontSize: '0.8rem' }}>
                    {Object.entries(c.fieldScores || {})
                      .map(([fname, score]) => `${fname.split(' ')[0]}: ${score}%`)
                      .join(' · ')}
                  </td>
                  <td className="font-mono">{c.activeApplications}</td>
                  <td>
                    <span
                      className={`tag ${
                        c.status === 'Placed'
                          ? 'tag-sage'
                          : c.status === 'Needs Support'
                            ? 'tag-coral'
                            : 'tag-yellow'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
