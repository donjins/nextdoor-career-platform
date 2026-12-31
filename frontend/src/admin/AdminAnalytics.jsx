import React from 'react';
import { useApp } from '../context/AppContext';
import { PLATFORM_ANALYTICS } from '../data/adminData';
import { TrendLineChart, HorizontalBarList } from '../components/Charts';

export default function AdminAnalytics() {
  const { candidatesDirectory, jobs, exams, attempts, technicalFields } = useApp();

  const activeFieldsCount = technicalFields.filter((f) => f.active).length;

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Platform Telemetry</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Platform Analytics
          </h1>
          <p className="page-subtitle">
            Examination participation across technical fields, job source shortlist yield, and
            recurring topic gaps.
          </p>
        </div>
      </div>

      <section className="pulse-strip">
        <div className="pulse-cell">
          <span className="eyebrow">Active Fields</span>
          <div className="pulse-value tabular">{activeFieldsCount}</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            Independent skill tracks
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Active Listings</span>
          <div className="pulse-value tabular">{jobs.filter((j) => j.isActive).length}</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            Across 4 permitted sources
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Published Exams</span>
          <div className="pulse-value tabular">{exams.filter((e) => e.published).length}</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            MCQ-format examinations
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Logged Attempts</span>
          <div className="pulse-value tabular">
            {attempts.length} <span className="text-muted" style={{ fontSize: '0.9rem' }}>({candidatesDirectory.length} users)</span>
          </div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            Separate per technical field
          </span>
        </div>
      </section>

      <div className="two-col-even">
        <section className="surface-paper stack-sm">
          <h2 className="section-heading">Weekly examination completions</h2>
          <TrendLineChart
            data={PLATFORM_ANALYTICS.weeklyAssessmentsCompleted}
            valueKey="count"
            labelKey="label"
            unit=" exams"
            height={210}
          />
        </section>

        <section className="surface-bordered stack-sm">
          <h2 className="section-heading">Shortlist rate by job source</h2>
          <p className="text-muted" style={{ fontSize: '0.82rem' }}>
            Percentage of tracked applications reaching Shortlisted or Interview stage
          </p>
          <HorizontalBarList
            max={35}
            items={PLATFORM_ANALYTICS.sourceConversion.map((s) => ({
              label: `${s.source} (${s.listings} listings)`,
              value: s.shortlistRate,
              tone: s.shortlistRate >= 20 ? 'sage' : 'yellow'
            }))}
          />
        </section>
      </div>

      <section className="surface-bordered stack-sm">
        <h2 className="section-heading">Most common topic gaps across candidates</h2>
        <HorizontalBarList
          items={PLATFORM_ANALYTICS.topSkillGaps.map((g) => ({
            label: g.skill,
            value: g.gapPercent,
            tone: g.gapPercent >= 38 ? 'coral' : 'orange'
          }))}
        />
      </section>
    </div>
  );
}
