import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/Navbar';
import { BrandMark, ArrowRightIcon } from '../components/Icons';
import ProgressBar from '../components/ProgressBar';

const CAREER_STAGES = [
  {
    id: 'student',
    label: 'Students',
    tagline: 'Test fundamentals before placement season.',
    focus: 'Core JavaScript, CSS layout, SQL queries, and internship discovery from Unstop & company pages.',
    sampleMetricLabel: 'Foundations Readiness',
    sampleMetric: 72,
    tone: 'yellow',
    recommendedAction: 'Take "Modern JavaScript & Async Foundations" (12 mins)'
  },
  {
    id: 'grad',
    label: 'Fresh Graduates',
    tagline: 'Turn projects into verified readiness.',
    focus: 'Bridge skill gaps exposed by short technical checks and track every entry-level application cleanly.',
    sampleMetricLabel: 'Role Match Accuracy',
    sampleMetric: 84,
    tone: 'sage',
    recommendedAction: 'Apply to Frontend Product Engineer (88% skill overlap)'
  },
  {
    id: 'dev',
    label: 'Developers',
    tagline: 'Sharpen architecture & system judgment.',
    focus: 'Measure retention across React, Python/FastAPI, SQL indexing, and targeted learning sprints.',
    sampleMetricLabel: 'Retention Health',
    sampleMetric: 86,
    tone: 'orange',
    recommendedAction: 'Review PostgreSQL Composite Indexing (40 mins)'
  },
  {
    id: 'senior',
    label: 'Experienced Pros',
    tagline: 'Selective moves without noise.',
    focus: 'High-signal opportunities from company career pages, quiet timeline tracking, and deep systems checks.',
    sampleMetricLabel: 'Target Role Alignment',
    sampleMetric: 91,
    tone: 'pink',
    recommendedAction: 'Inspect Senior Frontend Architect at Northstar Telemetry'
  }
];

export default function Landing() {
  const [selectedStageId, setSelectedStageId] = useState('grad');
  const activeStage =
    CAREER_STAGES.find((s) => s.id === selectedStageId) || CAREER_STAGES[1];

  return (
    <div>
      <PublicNavbar />

      <main>
        <section className="hero-editorial">
          <div className="container">
            <div className="hero-grid">
              <div>
                <span className="eyebrow">Career Intelligence · Technical Clarity · Calm Discovery</span>
                <h1 className="hero-headline">
                  Know where you stand. <em>Choose</em> what comes next.
                </h1>
                <p className="hero-lead">
                  Nextdoor brings together technical assessments, honest skill diagnostics, guided
                  learning, and multi-source job tracking—designed for students, fresh graduates,
                  working developers, and senior engineers alike.
                </p>
                <div className="hero-cta-row">
                  <Link to="/app/dashboard" className="btn btn-primary btn-lg">
                    Open Workspace <ArrowRightIcon />
                  </Link>
                  <Link to="/register" className="btn btn-secondary btn-lg">
                    Create Free Account
                  </Link>
                  <Link to="/recruiter/register" className="btn btn-ghost">
                    Hire as Recruiter
                  </Link>
                </div>
              </div>

              <div className="hero-editorial-panel">
                <div className="flex-between" style={{ marginBottom: '1rem' }}>
                  <span className="eyebrow">Live Stage Preview</span>
                  <span className="tag tag-sage">{activeStage.label}</span>
                </div>
                <h2
                  className="font-serif"
                  style={{ fontSize: '1.45rem', fontWeight: 400, lineHeight: 1.25 }}
                >
                  “{activeStage.tagline}”
                </h2>
                <p
                  className="text-secondary"
                  style={{ fontSize: '0.9rem', marginTop: '0.75rem', marginBottom: '1.25rem' }}
                >
                  {activeStage.focus}
                </p>
                <ProgressBar
                  label={activeStage.sampleMetricLabel}
                  value={activeStage.sampleMetric}
                  tone={activeStage.tone}
                />
                <div
                  className="surface-ruled"
                  style={{ marginTop: '1.15rem', paddingTop: '0.9rem', fontSize: '0.84rem' }}
                >
                  <span className="text-muted">Suggested next step: </span>
                  <strong>{activeStage.recommendedAction}</strong>
                </div>
              </div>
            </div>

            <div className="stage-selector-bar" role="tablist" aria-label="Career stages">
              {CAREER_STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={stage.id === selectedStageId}
                  className={`stage-tab ${stage.id === selectedStageId ? 'active' : ''}`}
                  onClick={() => setSelectedStageId(stage.id)}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{stage.label}</div>
                  <div className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>
                    {stage.tagline}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pillars">
          <div className="container">
            <span className="eyebrow">Four capabilities in one quiet system</span>
            <div className="pillars-grid">
              <div className="pillar-item">
                <span className="pillar-num">01 / ASSESSMENTS</span>
                <h3 style={{ marginTop: '0.45rem', fontSize: '1.15rem' }}>
                  Focused technical diagnostics
                </h3>
                <p className="text-secondary" style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  Role-based and topic-focused MCQ evaluations that separate what you genuinely
                  retain from topics needing a quick refresher.
                </p>
              </div>
              <div className="pillar-item">
                <span className="pillar-num">02 / DISCOVERY &amp; FIT</span>
                <h3 style={{ marginTop: '0.45rem', fontSize: '1.15rem' }}>
                  Transparent match explanations
                </h3>
                <p className="text-secondary" style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  See opportunities from LinkedIn, Naukri, Unstop, and company career pages—with
                  exact matching skills and missing gaps spelled out clearly.
                </p>
              </div>
              <div className="pillar-item">
                <span className="pillar-num">03 / TRACKING &amp; GROWTH</span>
                <h3 style={{ marginTop: '0.45rem', fontSize: '1.15rem' }}>
                  From first bookmark to offer
                </h3>
                <p className="text-secondary" style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  An editorial application timeline with interview notes, status history, and
                  direct links to study topics tied to your weak areas.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="container manifesto-band">
          <div>
            <span className="eyebrow">Why Nextdoor exists</span>
            <h2
              className="font-serif"
              style={{ fontSize: '2.1rem', fontWeight: 400, lineHeight: 1.18, marginTop: '0.6rem' }}
            >
              Most career tools treat you like a resume in a feed. We treat your career like a
              craft.
            </h2>
          </div>
          <div className="stack-md">
            <p className="text-secondary">
              Job hunting and skill building usually live in disconnected tabs: spreadsheets for
              applications, scattered bookmarks for study notes, and noisy job boards that reward
              volume over readiness.
            </p>
            <p className="text-secondary">
              Nextdoor replaces that clutter with one calm workspace—whether you are preparing for
              your first internship or evaluating your next senior engineering step.
            </p>
            <div className="flex-center" style={{ gap: '0.85rem', flexWrap: 'wrap' }}>
              <Link to="/app/discover" className="btn btn-primary">
                Explore Opportunities
              </Link>
              <Link to="/app/assessments" className="btn btn-secondary">
                Try an Assessment
              </Link>
              <Link to="/recruiter/register" className="btn btn-ghost">
                For Hiring Teams
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="public-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-mark">
                <BrandMark />
                <span>NEXTDOOR</span>
              </div>
              <p className="text-secondary" style={{ fontSize: '0.86rem', marginTop: '0.75rem', maxWidth: '30ch' }}>
                Technical clarity, deliberate skill building, and calm opportunity tracking.
              </p>
            </div>
            <div className="footer-col">
              <h4>Candidate</h4>
              <ul>
                <li><Link to="/app/dashboard">Dashboard</Link></li>
                <li><Link to="/app/discover">Discover Jobs</Link></li>
                <li><Link to="/app/applications">Application Tracker</Link></li>
                <li><Link to="/app/assessments">Technical Assessments</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Growth</h4>
              <ul>
                <li><Link to="/app/learning">Learning Workspace</Link></li>
                <li><Link to="/app/analytics">Skill Analytics</Link></li>
                <li><Link to="/app/recommended">Recommended Roles</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Platform</h4>
              <ul>
                <li><Link to="/about">About Nextdoor</Link></li>
                <li><Link to="/login">Sign in</Link></li>
                <li><Link to="/register">Candidate Sign up</Link></li>
                <li><Link to="/recruiter/register">Recruiter Sign up</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 NEXTDOOR. Crafted for students, graduates &amp; engineers.</span>
            <span className="font-mono">Candidate · Assessments · Admin</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
