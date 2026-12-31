import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function ResourceManagement() {
  const { learningResources, setLearningResources, notify } = useApp();
  const [showAdd, setShowAdd] = useState(false);

  const [form, setForm] = useState({
    title: '',
    field: 'Frontend Development',
    topic: 'Hooks & Effects',
    type: 'Engineering Note',
    duration: '25 mins',
    difficulty: 'Medium',
    summary: '',
    takeaways: '',
    url: 'https://react.dev'
  });

  const handleCreate = (e) => {
    e.preventDefault();
    const created = {
      id: `lr-${Date.now()}`,
      title: form.title.trim(),
      field: form.field,
      topic: form.topic.trim(),
      type: form.type,
      duration: form.duration,
      difficulty: form.difficulty,
      recommendedReason: 'Added by curriculum team.',
      completed: false,
      progress: 0,
      summary: form.summary.trim() || 'Structured technical learning guide.',
      keyTakeaways: form.takeaways
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      url: form.url
    };
    setLearningResources((prev) => [created, ...prev]);
    setShowAdd(false);
    setForm({ ...form, title: '', summary: '', takeaways: '' });
    notify('Learning resource added');
  };

  const handleRemove = (id) => {
    setLearningResources((prev) => prev.filter((r) => r.id !== id));
    notify('Learning resource removed');
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Curriculum Catalog</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Learning Resource Management
          </h1>
          <p className="page-subtitle">
            Curate focused guides, labs, and architecture briefs mapped to assessment topics.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
          + Add Learning Resource
        </button>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Topic</th>
              <th>Format</th>
              <th>Duration</th>
              <th>Difficulty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {learningResources.map((res) => (
              <tr key={res.id}>
                <td>
                  <strong>{res.title}</strong>
                </td>
                <td>{res.topic}</td>
                <td>
                  <span className="tag tag-yellow">{res.type}</span>
                </td>
                <td className="font-mono">{res.duration}</td>
                <td>{res.difficulty}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleRemove(res.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)} role="dialog" aria-modal="true">
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreate}
          >
            <div className="flex-between">
              <span className="eyebrow">New Study Resource</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>
                Cancel
              </button>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="res-title">
                Title
              </label>
              <input
                id="res-title"
                className="input"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="res-topic">
                  Topic
                </label>
                <input
                  id="res-topic"
                  className="input"
                  required
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="res-type">
                  Format
                </label>
                <input
                  id="res-type"
                  className="input"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                />
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="res-dur">
                  Duration
                </label>
                <input
                  id="res-dur"
                  className="input"
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="res-diff">
                  Difficulty
                </label>
                <select
                  id="res-diff"
                  className="select"
                  value={form.difficulty}
                  onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="res-summary">
                Summary
              </label>
              <textarea
                id="res-summary"
                className="textarea"
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="res-takeaways">
                Key takeaways (one per line)
              </label>
              <textarea
                id="res-takeaways"
                className="textarea"
                value={form.takeaways}
                onChange={(e) => setForm({ ...form, takeaways: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Publish Resource
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
