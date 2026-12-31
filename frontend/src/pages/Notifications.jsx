import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Notifications() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    telegramSettings,
    setTelegramSettings,
    notify
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [handleInput, setHandleInput] = useState(telegramSettings.handle || '');

  const categories = [
    'All',
    'New Job Alert',
    'Assessment Reminder',
    'Learning Reminder',
    'Application Update'
  ];

  const visible = notifications.filter(
    (n) => categoryFilter === 'All' || n.category === categoryFilter
  );

  const toneBadge = {
    sage: 'tag-sage',
    yellow: 'tag-yellow',
    orange: 'tag-orange',
    pink: 'tag-pink'
  };

  const handleConnectTelegram = (e) => {
    e.preventDefault();
    if (!handleInput.trim()) return;
    setTelegramSettings((prev) => ({
      ...prev,
      connected: true,
      handle: handleInput.startsWith('@') ? handleInput.trim() : `@${handleInput.trim()}`
    }));
    notify('Telegram preview preferences saved');
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Alerts &amp; Reminders</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Notifications
          </h1>
          <p className="page-subtitle">
            Stay on top of interview updates, freshly discovered matches, assessment reminders, and
            study nudges.
          </p>
        </div>

        <button type="button" className="btn btn-secondary" onClick={markAllNotificationsRead}>
          Mark all as read
        </button>
      </div>

      <div className="dashboard-split">
        {/* Notifications Feed */}
        <section className="stack-md">
          <div className="pill-row">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="stack-sm">
            {visible.map((item) => (
              <article
                key={item.id}
                className="surface-bordered stack-xs"
                style={{
                  background: item.read ? 'var(--bg-page)' : 'var(--bg-paper)',
                  borderLeft: item.read ? undefined : '3px solid var(--ink-primary)'
                }}
              >
                <div className="flex-between" style={{ flexWrap: 'wrap' }}>
                  <span className={`tag ${toneBadge[item.tone] || ''}`}>{item.category}</span>
                  <span className="font-mono text-muted" style={{ fontSize: '0.75rem' }}>
                    {item.time}
                  </span>
                </div>
                <h2 style={{ fontSize: '1rem', marginTop: '0.2rem' }}>{item.title}</h2>
                <p className="text-secondary" style={{ fontSize: '0.88rem' }}>
                  {item.message}
                </p>
                <div className="flex-between" style={{ marginTop: '0.35rem' }}>
                  <Link to={item.link} className="btn btn-secondary btn-sm">
                    Open related view
                  </Link>
                  {!item.read && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => markNotificationRead(item.id)}
                    >
                      Mark read
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Telegram Future Integration Settings */}
        <aside className="surface-paper stack-md">
          <div>
            <div className="flex-between">
              <span className="eyebrow">Future Channel Integration</span>
              <span className={`tag ${telegramSettings.connected ? 'tag-sage' : 'tag-yellow'}`}>
                {telegramSettings.connected ? 'Configured' : 'Preview Ready'}
              </span>
            </div>
            <h2 style={{ fontSize: '1.15rem', marginTop: '0.45rem' }}>
              Telegram Alerts
            </h2>
            <p className="text-secondary" style={{ fontSize: '0.86rem', marginTop: '0.3rem' }}>
              Connect your Telegram handle so Nextdoor can push concise interview reminders and
              high-match role alerts once the backend bot service is linked.
            </p>
          </div>

          <form onSubmit={handleConnectTelegram} className="stack-sm">
            <div className="field">
              <label className="field-label" htmlFor="tg-handle">
                Telegram username
              </label>
              <input
                id="tg-handle"
                type="text"
                className="input"
                placeholder="@yourhandle"
                value={handleInput}
                onChange={(e) => setHandleInput(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-sm">
              {telegramSettings.connected ? 'Update Handle' : 'Save Telegram Handle'}
            </button>
          </form>

          <div className="surface-ruled stack-xs">
            <span className="eyebrow">Alert Preferences</span>
            {[
              { key: 'notifyNewJobs', label: 'New high-match job alerts' },
              { key: 'notifyApplications', label: 'Application & interview status updates' },
              { key: 'notifyAssessments', label: 'Assessment reminders' },
              { key: 'notifyLearningDigest', label: 'Weekly learning digest' }
            ].map((opt) => (
              <label
                key={opt.key}
                className="flex-between"
                style={{ fontSize: '0.86rem', padding: '0.25rem 0', cursor: 'pointer' }}
              >
                <span>{opt.label}</span>
                <input
                  type="checkbox"
                  checked={telegramSettings[opt.key]}
                  onChange={(e) =>
                    setTelegramSettings((prev) => ({ ...prev, [opt.key]: e.target.checked }))
                  }
                />
              </label>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
