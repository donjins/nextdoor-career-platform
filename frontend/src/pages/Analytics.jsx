import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TrendLineChart, HorizontalBarList } from '../components/Charts';

export default function Analytics() {
  const { candidate, attempts } = useApp();

  const releasedAttempts = attempts.filter((a) => a.resultsReleased);
  const sortedAttemptsChronological = [...releasedAttempts].reverse().map((a, idx) => ({
    label: `${a.fieldName.split(' ')[0]} #${idx + 1}`,
    score: a.percentage
  }));

  const avgRetention = candidate.skills.length
    ? Math.round(
        candidate.skills.reduce((sum, s) => sum + s.retention, 0) / candidate.skills.length
      )
    : 0;

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Longitudinal Skill Diagnostics</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Skill Analytics
          </h1>
          <p className="page-subtitle">
            Track knowledge retention, weekly study consistency, and assessment trajectory across
            your technical domains.
          </p>
        </div>
        <Link to="/app/assessments" className="btn btn-primary">
          Take Next Assessment
        </Link>
      </div>

      {/* Top Analytical Summary */}
      <section className="pulse-strip">
        <div className="pulse-cell">
          <span className="eyebrow">Mean Retention</span>
          <div className="pulse-value tabular">{avgRetention}%</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            Across {candidate.skills.length} tracked skills
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">6-Week Gain</span>
          <div className="pulse-value tabular" style={{ color: 'var(--accent-sage-ink)' }}>
            +16%
          </div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            From 62% to 78% readiness
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Weekly Study Avg</span>
          <div className="pulse-value tabular">5.9 hrs</div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            Consistent over 6 weeks
          </span>
        </div>
        <div className="pulse-cell">
          <span className="eyebrow">Strongest Domain</span>
          <div className="pulse-value" style={{ fontSize: '1.25rem' }}>
            JavaScript
          </div>
          <span className="text-muted" style={{ fontSize: '0.78rem' }}>
            92% retention · 88% proficiency
          </span>
        </div>
      </section>

      <div className="two-col-even">
        {/* Weekly Improvement & Retention Trajectory */}
        <section className="surface-paper stack-sm">
          <div>
            <h2 className="section-heading">Weekly improvement &amp; retention</h2>
            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              Solid ink line = readiness score · Dashed sage line = knowledge retention
            </p>
          </div>
          <TrendLineChart
            data={candidate.careerProgress.weeklySeries}
            valueKey="score"
            secondaryKey="retention"
            labelKey="week"
            height={210}
          />
        </section>

        {/* Historical Assessment Performance */}
        <section className="surface-paper stack-sm">
          <div>
            <h2 className="section-heading">Historical assessment performance</h2>
            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              Score progression across completed evaluations
            </p>
          </div>
          <TrendLineChart
            data={sortedAttemptsChronological}
            valueKey="score"
            labelKey="label"
            height={210}
            primaryColor="#E46A32"
          />
        </section>
      </div>

      {/* Skill Progress & Knowledge Retention Breakdown */}
      <div className="two-col-even">
        <section className="surface-bordered stack-md">
          <div>
            <h2 className="section-heading">Skill proficiency levels</h2>
            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              Current evaluated capability across core technical areas
            </p>
          </div>
          <HorizontalBarList
            items={candidate.skills.map((s) => ({
              label: `${s.name} (${s.trend})`,
              value: s.level,
              tone: s.level >= 80 ? 'sage' : s.level >= 65 ? 'yellow' : 'orange'
            }))}
          />
        </section>

        <section className="surface-bordered stack-md">
          <div>
            <h2 className="section-heading">Knowledge retention matrix</h2>
            <p className="text-muted" style={{ fontSize: '0.82rem' }}>
              Skills below 75% retention benefit from a 20-minute spaced refresher
            </p>
          </div>
          <div className="stack-sm">
            {candidate.skills.map((skill) => {
              const statusLabel =
                skill.retention >= 85
                  ? 'Fresh'
                  : skill.retention >= 70
                    ? 'Steady'
                    : 'Needs refresher';
              const tagClass =
                skill.retention >= 85
                  ? 'tag-sage'
                  : skill.retention >= 70
                    ? 'tag-yellow'
                    : 'tag-coral';

              return (
                <div
                  key={skill.name}
                  className="flex-between"
                  style={{
                    paddingBottom: '0.65rem',
                    borderBottom: '1px solid var(--border-hairline)'
                  }}
                >
                  <div>
                    <strong style={{ fontSize: '0.9rem' }}>{skill.name}</strong>
                    <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                      Proficiency {skill.level}% · 6-wk trend {skill.trend}
                    </div>
                  </div>
                  <div className="flex-center">
                    <span className="font-mono" style={{ fontSize: '0.86rem' }}>
                      {skill.retention}%
                    </span>
                    <span className={`tag ${tagClass}`}>{statusLabel}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
