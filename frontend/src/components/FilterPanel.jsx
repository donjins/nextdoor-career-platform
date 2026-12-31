import React from 'react';
import { JOB_CATEGORIES, JOB_SOURCES, EXPERIENCE_LEVELS } from '../data/jobs';

const WORK_MODES = ['All', 'Remote', 'Hybrid', 'On-site'];
const LOCATIONS = ['All', 'Bengaluru', 'Remote', 'Hyderabad', 'Pune', 'Mumbai'];

export default function FilterPanel({ filters, onChange, onReset }) {
  return (
    <aside className="filter-sidebar" aria-label="Job filters">
      <div className="flex-between" style={{ marginBottom: '1rem' }}>
        <span className="section-heading">Filters</span>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          Reset
        </button>
      </div>

      <div className="filter-group">
        <label className="field-label" htmlFor="filter-category">
          Category
        </label>
        <select
          id="filter-category"
          className="select"
          style={{ marginTop: '0.4rem' }}
          value={filters.category}
          onChange={(e) => onChange({ ...filters, category: e.target.value })}
        >
          <option value="All">All categories</option>
          {JOB_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <div className="field-label" style={{ marginBottom: '0.45rem' }}>
          Work Mode
        </div>
        <div className="pill-row">
          {WORK_MODES.map((mode) => (
            <button
              key={mode}
              type="button"
              className={`filter-pill ${filters.workMode === mode ? 'active' : ''}`}
              onClick={() => onChange({ ...filters, workMode: mode })}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label className="field-label" htmlFor="filter-location">
          Location
        </label>
        <select
          id="filter-location"
          className="select"
          style={{ marginTop: '0.4rem' }}
          value={filters.location}
          onChange={(e) => onChange({ ...filters, location: e.target.value })}
        >
          {LOCATIONS.map((loc) => (
            <option key={loc} value={loc}>
              {loc === 'All' ? 'All locations' : loc}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="field-label" htmlFor="filter-exp">
          Experience Level
        </label>
        <select
          id="filter-exp"
          className="select"
          style={{ marginTop: '0.4rem' }}
          value={filters.experienceLevel}
          onChange={(e) => onChange({ ...filters, experienceLevel: e.target.value })}
        >
          <option value="All">All levels</option>
          {EXPERIENCE_LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label className="field-label" htmlFor="filter-source">
          Source
        </label>
        <select
          id="filter-source"
          className="select"
          style={{ marginTop: '0.4rem' }}
          value={filters.source}
          onChange={(e) => onChange({ ...filters, source: e.target.value })}
        >
          <option value="All">All sources</option>
          {JOB_SOURCES.map((src) => (
            <option key={src} value={src}>
              {src}
            </option>
          ))}
        </select>
      </div>

      <label className="flex-center" style={{ fontSize: '0.85rem', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={filters.recentOnly}
          onChange={(e) => onChange({ ...filters, recentOnly: e.target.checked })}
        />
        <span>Recently posted only</span>
      </label>
    </aside>
  );
}
