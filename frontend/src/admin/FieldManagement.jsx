import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function FieldManagement() {
  const {
    technicalFields,
    addTechnicalField,
    updateTechnicalField,
    toggleFieldActive,
    addSubjectToField,
    removeSubjectFromField,
    addTopicToSubject,
    removeTopicFromSubject
  } = useApp();

  const [selectedFieldId, setSelectedFieldId] = useState(technicalFields[0]?.id || null);
  const [showAddField, setShowAddField] = useState(false);

  const [newField, setNewField] = useState({
    name: '',
    tagline: '',
    description: '',
    accent: 'sage'
  });

  const [newSubjectName, setNewSubjectName] = useState('');
  const [topicInputs, setTopicInputs] = useState({});

  const selectedField =
    technicalFields.find((f) => f.id === selectedFieldId) || technicalFields[0] || null;

  const handleCreateField = (e) => {
    e.preventDefault();
    if (!newField.name.trim()) return;
    const created = addTechnicalField(newField);
    setSelectedFieldId(created.id);
    setNewField({ name: '', tagline: '', description: '', accent: 'sage' });
    setShowAddField(false);
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!selectedField || !newSubjectName.trim()) return;
    addSubjectToField(selectedField.id, newSubjectName);
    setNewSubjectName('');
  };

  const handleAddTopic = (e, subjectId) => {
    e.preventDefault();
    const val = (topicInputs[subjectId] || '').trim();
    if (!selectedField || !val) return;
    addTopicToSubject(selectedField.id, subjectId, val);
    setTopicInputs((prev) => ({ ...prev, [subjectId]: '' }));
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Taxonomy &amp; Curriculum Structure</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Technical Fields, Subjects &amp; Topics
          </h1>
          <p className="page-subtitle">
            Activate, deactivate, edit, or add technical fields and organize their subjects and
            topics.
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={() => setShowAddField(true)}>
          + Add Technical Field
        </button>
      </div>

      <div className="tracker-workspace">
        {/* Left List of Technical Fields */}
        <div className="stack-sm">
          {technicalFields.map((field) => (
            <button
              key={field.id}
              type="button"
              className={`tracker-item ${selectedField?.id === field.id ? 'selected' : ''}`}
              onClick={() => setSelectedFieldId(field.id)}
            >
              <div className="flex-between" style={{ gap: '0.5rem' }}>
                <strong style={{ fontSize: '0.98rem' }}>{field.name}</strong>
                <span className={`tag ${field.active ? 'tag-sage' : 'tag-coral'}`}>
                  {field.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="text-secondary" style={{ fontSize: '0.82rem', marginTop: '0.2rem' }}>
                {field.tagline}
              </div>
              <div className="font-mono text-muted" style={{ fontSize: '0.74rem', marginTop: '0.4rem' }}>
                {field.subjects.length} subjects ·{' '}
                {field.subjects.reduce((sum, s) => sum + s.topics.length, 0)} topics
              </div>
            </button>
          ))}
        </div>

        {/* Right Inspector for Selected Field */}
        {selectedField && (
          <section className="surface-paper stack-md">
            <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div>
                <span className="eyebrow">Field Configuration</span>
                <h2 style={{ fontSize: '1.35rem', marginTop: '0.25rem' }}>{selectedField.name}</h2>
              </div>
              <button
                type="button"
                className={`btn btn-sm ${selectedField.active ? 'btn-secondary' : 'btn-sage'}`}
                onClick={() => toggleFieldActive(selectedField.id)}
              >
                {selectedField.active ? 'Deactivate Field' : 'Activate Field'}
              </button>
            </div>

            {/* Edit Field Metadata */}
            <div className="stack-sm surface-ruled">
              <div className="two-col-even">
                <div className="field">
                  <label className="field-label" htmlFor="edit-field-name">
                    Field name
                  </label>
                  <input
                    id="edit-field-name"
                    className="input"
                    value={selectedField.name}
                    onChange={(e) =>
                      updateTechnicalField(selectedField.id, { name: e.target.value })
                    }
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="edit-field-accent">
                    Editorial accent
                  </label>
                  <select
                    id="edit-field-accent"
                    className="select"
                    value={selectedField.accent}
                    onChange={(e) =>
                      updateTechnicalField(selectedField.id, { accent: e.target.value })
                    }
                  >
                    <option value="yellow">Warm Yellow</option>
                    <option value="orange">Orange</option>
                    <option value="sage">Sage Green</option>
                    <option value="pink">Soft Pink</option>
                    <option value="coral">Coral</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="edit-field-tagline">
                  Tagline
                </label>
                <input
                  id="edit-field-tagline"
                  className="input"
                  value={selectedField.tagline}
                  onChange={(e) =>
                    updateTechnicalField(selectedField.id, { tagline: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Subjects & Topics Manager */}
            <div className="stack-sm surface-ruled">
              <div className="flex-between">
                <span className="eyebrow">Subjects &amp; Topics ({selectedField.subjects.length})</span>
              </div>

              <form onSubmit={handleAddSubject} className="flex-center">
                <input
                  type="text"
                  className="input"
                  placeholder="Add new subject (e.g., GraphQL, Kubernetes)"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                />
                <button type="submit" className="btn btn-secondary btn-sm">
                  Add Subject
                </button>
              </form>

              <div className="stack-sm">
                {selectedField.subjects.map((subject) => (
                  <div key={subject.id} className="surface-bordered stack-xs">
                    <div className="flex-between">
                      <strong>{subject.name}</strong>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => removeSubjectFromField(selectedField.id, subject.id)}
                      >
                        Remove subject
                      </button>
                    </div>

                    <div className="pill-row">
                      {subject.topics.map((topic) => (
                        <span key={topic} className="tag" style={{ gap: '0.4rem' }}>
                          {topic}
                          <button
                            type="button"
                            aria-label={`Remove ${topic}`}
                            onClick={() =>
                              removeTopicFromSubject(selectedField.id, subject.id, topic)
                            }
                            style={{ fontWeight: 700, color: 'var(--ink-muted)' }}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => handleAddTopic(e, subject.id)}
                      className="flex-center"
                      style={{ marginTop: '0.3rem' }}
                    >
                      <input
                        type="text"
                        className="input"
                        placeholder={`Add topic under ${subject.name}...`}
                        value={topicInputs[subject.id] || ''}
                        onChange={(e) =>
                          setTopicInputs((prev) => ({
                            ...prev,
                            [subject.id]: e.target.value
                          }))
                        }
                      />
                      <button type="submit" className="btn btn-secondary btn-sm">
                        Add Topic
                      </button>
                    </form>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {showAddField && (
        <div
          className="modal-backdrop"
          onClick={() => setShowAddField(false)}
          role="dialog"
          aria-modal="true"
        >
          <form
            className="modal-panel stack-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateField}
          >
            <div className="flex-between">
              <span className="eyebrow">New Technical Field</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowAddField(false)}
              >
                Cancel
              </button>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-field-name">
                Field name
              </label>
              <input
                id="new-field-name"
                className="input"
                placeholder="e.g., Data Engineering or Mobile Development"
                required
                value={newField.name}
                onChange={(e) => setNewField({ ...newField, name: e.target.value })}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-field-tag">
                Short tagline
              </label>
              <input
                id="new-field-tag"
                className="input"
                placeholder="e.g., Pipelines, warehousing & distributed compute"
                value={newField.tagline}
                onChange={(e) => setNewField({ ...newField, tagline: e.target.value })}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-field-desc">
                Description
              </label>
              <textarea
                id="new-field-desc"
                className="textarea"
                value={newField.description}
                onChange={(e) => setNewField({ ...newField, description: e.target.value })}
              />
            </div>

            <div className="field">
              <label className="field-label" htmlFor="new-field-acc">
                Accent colour
              </label>
              <select
                id="new-field-acc"
                className="select"
                value={newField.accent}
                onChange={(e) => setNewField({ ...newField, accent: e.target.value })}
              >
                <option value="yellow">Warm Yellow</option>
                <option value="orange">Orange</option>
                <option value="sage">Sage Green</option>
                <option value="pink">Soft Pink</option>
                <option value="coral">Coral</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              Create Technical Field
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
