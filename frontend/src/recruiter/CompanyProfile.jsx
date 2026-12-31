import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function CompanyProfile() {
  const { activeRecruiter, updateCompanyProfile } = useApp();
  const company = activeRecruiter?.company;

  const [form, setForm] = useState({
    name: company?.name || '',
    website: company?.website || '',
    industry: company?.industry || '',
    size: company?.size || '51–200 employees',
    description: company?.description || '',
    logoUrl: company?.logoUrl || ''
  });

  useEffect(() => {
    if (company) {
      setForm({
        name: company.name || '',
        website: company.website || '',
        industry: company.industry || '',
        size: company.size || '51–200 employees',
        description: company.description || '',
        logoUrl: company.logoUrl || ''
      });
    }
  }, [activeRecruiter?.id]);

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, logoUrl: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCompanyProfile(form);
  };

  const badgeClass =
    activeRecruiter?.verificationStatus === 'Verified'
      ? 'tag-sage'
      : activeRecruiter?.verificationStatus === 'Rejected'
        ? 'tag-coral'
        : 'tag-yellow';

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Organization Identity</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Company Profile
          </h1>
          <p className="page-subtitle">
            Keep your company details accurate. Verified companies can publish public listings and
            discover consented candidates.
          </p>
        </div>
        <span className={`tag ${badgeClass}`}>
          Verification: {activeRecruiter?.verificationStatus}
        </span>
      </div>

      <div className="surface-paper flex-between" style={{ flexWrap: 'wrap' }}>
        <div className="stack-xs">
          <span className="eyebrow">Verification Status Note</span>
          <p className="text-secondary" style={{ fontSize: '0.88rem' }}>
            {activeRecruiter?.verificationNote ||
              'Company details are reviewed by a Nextdoor administrator.'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="surface-bordered stack-md" style={{ maxWidth: '760px' }}>
        <div className="two-col-even">
          <div className="field">
            <label className="field-label" htmlFor="cp-name">
              Company name
            </label>
            <input
              id="cp-name"
              className="input"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="cp-web">
              Company website
            </label>
            <input
              id="cp-web"
              type="url"
              className="input"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>
        </div>

        <div className="two-col-even">
          <div className="field">
            <label className="field-label" htmlFor="cp-ind">
              Industry
            </label>
            <input
              id="cp-ind"
              className="input"
              required
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="cp-size">
              Company size
            </label>
            <select
              id="cp-size"
              className="select"
              value={form.size}
              onChange={(e) => setForm({ ...form, size: e.target.value })}
            >
              <option value="1–10 employees">1–10 employees</option>
              <option value="11–50 employees">11–50 employees</option>
              <option value="51–200 employees">51–200 employees</option>
              <option value="201–500 employees">201–500 employees</option>
              <option value="500+ employees">500+ employees</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="cp-logo">
            Company logo
          </label>
          <div className="flex-center" style={{ flexWrap: 'wrap' }}>
            {form.logoUrl && (
              <img
                src={form.logoUrl}
                alt={`${form.name} logo`}
                style={{
                  width: '44px',
                  height: '44px',
                  objectFit: 'cover',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--border-hairline)'
                }}
              />
            )}
            <input
              id="cp-logo"
              className="input"
              style={{ flex: 1 }}
              placeholder="Logo URL or upload image"
              value={form.logoUrl.startsWith('data:') ? 'Uploaded image' : form.logoUrl}
              onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
            />
            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
              Upload Logo
              <input type="file" accept="image/*" className="sr-only" onChange={handleLogoUpload} />
            </label>
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="cp-desc">
            Company description
          </label>
          <textarea
            id="cp-desc"
            className="textarea"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div>
          <button type="submit" className="btn btn-primary">
            Save Company Profile
          </button>
        </div>
      </form>
    </div>
  );
}
