import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/ProgressBar';
import { CheckIcon, ExternalLinkIcon } from '../components/Icons';

export default function Learning() {
  const { learningResources, toggleLearningCompleted, attempts } = useApp();
  const [filterTab, setFilterTab] = useState('all');
  const [expandedId, setExpandedId] = useState(learningResources[0]?.id || null);

  const completedCount = learningResources.filter((r) => r.completed).length;
  const overallProgress = learningResources.length
    ? Math.round(
        learningResources.reduce((sum, r) => sum + r.progress, 0) / learningResources.length
      )
    : 0;

  const weakTopics = useMemo(() => {
    const latest = attempts.find((a) => a.resultsReleased);
    if (!latest) return [];
    return (latest.topicBreakdown || []).filter((t) => t.accuracy < 75);
  }, [attempts]);

  const visibleResources = learningResources.filter((item) => {
    if (filterTab === 'recommended') return !item.completed;
    if (filterTab === 'completed') return item.completed;
    return true;
  });

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Focused Study Workspace</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Learning
          </h1>
          <p className="page-subtitle">
            Concise guides and labs prioritized directly from your assessment gaps and target roles.
          </p>
        </div>

        <div className="surface-paper" style={{ minWidth: '240px', padding: '0.9rem 1.1rem' }}>
          <ProgressBar
            label={`${completedCount} of ${learningResources.length} topics completed`}
            value={overallProgress}
            tone="sage"
          />
        </div>
      </div>

      {/* Areas to improve banner */}
      {weakTopics.length > 0 && (
        <section
          className="surface-paper flex-between"
          style={{ borderLeft: '3px solid var(--accent-orange)', flexWrap: 'wrap' }}
        >
          <div className="stack-xs">
            <span className="eyebrow">Areas to improve from your latest assessment</span>
            <div className="pill-row">
              {weakTopics.map((t) => (
                <span key={t.topic} className="tag tag-coral">
                  {t.topic} ({t.accuracy}%)
                </span>
              ))}
            </div>
          </div>
          <Link to="/app/assessments" className="btn btn-secondary btn-sm">
            Re-test when ready
          </Link>
        </section>
      )}

      {/* Filter Tabs */}
      <div className="tab-strip" role="tablist">
        {[
          { id: 'all', label: `All Topics (${learningResources.length})` },
          {
            id: 'recommended',
            label: `Recommended & In Progress (${learningResources.length - completedCount})`
          },
          { id: 'completed', label: `Completed (${completedCount})` }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={filterTab === tab.id}
            className={`tab-btn ${filterTab === tab.id ? 'active' : ''}`}
            onClick={() => setFilterTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Study Modules List */}
      <div className="stack-md">
        {visibleResources.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article key={item.id} className="surface-bordered stack-sm">
              <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div className="stack-xs">
                  <div className="pill-row">
                    <span className="tag">{item.topic}</span>
                    <span className="tag tag-yellow">{item.type}</span>
                    <span className="font-mono text-muted" style={{ fontSize: '0.76rem' }}>
                      {item.duration} · {item.difficulty}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.12rem', marginTop: '0.2rem' }}>{item.title}</h2>
                  <p className="text-secondary" style={{ fontSize: '0.86rem' }}>
                    {item.recommendedReason}
                  </p>
                </div>

                <div className="flex-center">
                  <button
                    type="button"
                    className={`btn btn-sm ${item.completed ? 'btn-sage' : 'btn-secondary'}`}
                    onClick={() => toggleLearningCompleted(item.id)}
                  >
                    {item.completed && <CheckIcon />}
                    {item.completed ? 'Completed' : 'Mark complete'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                  >
                    {isOpen ? 'Hide notes' : 'Read guide'}
                  </button>
                </div>
              </div>

              <ProgressBar value={item.progress} tone={item.completed ? 'sage' : 'orange'} thin />

              {isOpen && (
                <div className="surface-paper stack-sm" style={{ marginTop: '0.4rem' }}>
                  <p className="text-secondary">{item.summary}</p>
                  <div>
                    <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
                      Key takeaways
                    </div>
                    <ul className="stack-xs" style={{ paddingLeft: '1.1rem', listStyle: 'disc' }}>
                      {item.keyTakeaways.map((point) => (
                        <li key={point} className="text-secondary" style={{ fontSize: '0.88rem' }}>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      Open external resource <ExternalLinkIcon size={13} />
                    </a>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
