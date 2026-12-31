import React from 'react';
import { Link } from 'react-router-dom';
import { PublicNavbar } from '../components/Navbar';

export default function About() {
  return (
    <div>
      <PublicNavbar />
      <main className="container" style={{ paddingTop: '3.5rem', paddingBottom: '4rem' }}>
        <div style={{ maxWidth: '72ch' }}>
          <span className="eyebrow">About Nextdoor</span>
          <h1 className="page-title" style={{ marginTop: '0.6rem', fontSize: '2.6rem' }}>
            Built for people who prefer steady progress over job-board noise.
          </h1>
          <p className="page-subtitle" style={{ marginTop: '1rem', fontSize: '1.05rem' }}>
            Nextdoor connects four parts of career growth that rarely talk to each other: honest
            technical self-assessment, structured learning, transparent job matching, and calm
            application tracking.
          </p>
        </div>

        <div
          className="two-col-even"
          style={{ marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border-hairline)' }}
        >
          <div className="stack-sm">
            <span className="tag tag-yellow" style={{ alignSelf: 'flex-start' }}>
              Design Philosophy
            </span>
            <h2 style={{ fontSize: '1.3rem' }}>Clear explanations, never black-box scores.</h2>
            <p className="text-secondary">
              When Nextdoor recommends a role, it tells you exactly which skills align and which two
              or three topics are missing—linking straight into short study guides and practice
              assessments.
            </p>
          </div>
          <div className="stack-sm">
            <span className="tag tag-sage" style={{ alignSelf: 'flex-start' }}>
              Permitted Sources
            </span>
            <h2 style={{ fontSize: '1.3rem' }}>Opportunities attributed to where they live.</h2>
            <p className="text-secondary">
              Listings clearly display their origin—LinkedIn, Naukri, Unstop, or direct company
              career pages—and always send you to the original application link without hidden
              middlemen.
            </p>
          </div>
        </div>

        <div
          className="surface-paper"
          style={{ marginTop: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}
        >
          <div>
            <h3 style={{ fontSize: '1.1rem' }}>Ready to explore the workspace?</h3>
            <p className="text-secondary" style={{ fontSize: '0.9rem' }}>
              Jump straight into the candidate workspace or create your own profile.
            </p>
          </div>
          <div className="flex-center">
            <Link to="/app/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
            <Link to="/register" className="btn btn-secondary">
              Register
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
