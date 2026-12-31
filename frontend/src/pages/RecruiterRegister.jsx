import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandMark } from '../components/Icons';
import { useApp } from '../context/AppContext';

const COMPANY_SIZES = [
  '1–10 employees',
  '11–50 employees',
  '51–200 employees',
  '201–500 employees',
  '500+ employees'
];

export default function RecruiterRegister() {
  const { registerRecruiter } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    companyName: '',
    companyWebsite: '',
    companyIndustry: '',
    companySize: COMPANY_SIZES[2],
    designation: '',
    companyDescription: '',
    companyLogo: ''
  });

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, companyLogo: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerRecruiter(form);
    navigate('/recruiter');
  };

  return (
    <div className="auth-split">
      <aside className="auth-aside">
        <Link to="/" className="brand-mark">
          <BrandMark />
          <span>NEXTDOOR</span>
        </Link>

        <div className="stack-md" style={{ maxWidth: '38ch' }}>
          <span className="eyebrow">Recruiter &amp; Company Onboarding</span>
          <h1 className="font-serif" style={{ fontSize: '2.15rem', fontWeight: 400, lineHeight: 1.15 }}>
            Hire with skill clarity, structured pipelines, and candidate respect.
          </h1>
          <p className="text-secondary">
            New recruiter accounts begin in <strong>Pending</strong> verification status. Once
            verified by an administrator, your team can publish public listings and discover
            consented candidates.
          </p>
        </div>

        <div className="pill-row">
          <span className="tag tag-sage">Verified Jobs</span>
          <span className="tag tag-yellow">Kanban Pipeline</span>
          <span className="tag tag-orange">Interviews</span>
        </div>
      </aside>

      <main className="auth-main" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="auth-card stack-md" style={{ maxWidth: '520px' }}>
          <div>
            <Link to="/" className="eyebrow">
              ← Back to Nextdoor
            </Link>
            <h2 className="page-title" style={{ marginTop: '0.5rem' }}>
              Recruiter Registration
            </h2>
            <p className="text-secondary" style={{ marginTop: '0.3rem', fontSize: '0.88rem' }}>
              Looking for roles instead?{' '}
              <Link to="/register" style={{ textDecoration: 'underline', fontWeight: 500 }}>
                Register as Candidate
              </Link>
              {' · '}
              <Link to="/login" style={{ textDecoration: 'underline', fontWeight: 500 }}>
                Sign in
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="stack-sm">
            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="rec-name">
                  Full name
                </label>
                <input
                  id="rec-name"
                  className="input"
                  required
                  placeholder="e.g., Ananya Rao"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="rec-email">
                  Work email
                </label>
                <input
                  id="rec-email"
                  type="email"
                  className="input"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="rec-pass">
                  Password
                </label>
                <input
                  id="rec-pass"
                  type="password"
                  className="input"
                  minLength={6}
                  required
                  placeholder="Minimum 6 characters"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="rec-phone">
                  Phone number
                </label>
                <input
                  id="rec-phone"
                  className="input"
                  required
                  placeholder="+91 98..."
                  value={form.phoneNumber}
                  onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                />
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="rec-company">
                  Company name
                </label>
                <input
                  id="rec-company"
                  className="input"
                  required
                  placeholder="Acme Technologies"
                  value={form.companyName}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="rec-desig">
                  Your designation
                </label>
                <input
                  id="rec-desig"
                  className="input"
                  required
                  placeholder="e.g., Talent Lead"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                />
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="rec-web">
                  Company website
                </label>
                <input
                  id="rec-web"
                  type="url"
                  className="input"
                  required
                  placeholder="https://company.com"
                  value={form.companyWebsite}
                  onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
                />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="rec-ind">
                  Company industry
                </label>
                <input
                  id="rec-ind"
                  className="input"
                  required
                  placeholder="e.g., Fintech, SaaS, Cloud"
                  value={form.companyIndustry}
                  onChange={(e) => setForm({ ...form, companyIndustry: e.target.value })}
                />
              </div>
            </div>

            <div className="two-col-even">
              <div className="field">
                <label className="field-label" htmlFor="rec-size">
                  Company size
                </label>
                <select
                  id="rec-size"
                  className="select"
                  value={form.companySize}
                  onChange={(e) => setForm({ ...form, companySize: e.target.value })}
                >
                  {COMPANY_SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="rec-logo">
                  Company logo (URL or upload)
                </label>
                <div className="flex-center">
                  <input
                    id="rec-logo"
                    className="input"
                    placeholder="https://..."
                    value={form.companyLogo.startsWith('data:') ? 'Uploaded logo image' : form.companyLogo}
                    onChange={(e) => setForm({ ...form, companyLogo: e.target.value })}
                  />
                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleLogoUpload}
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="field">
              <label className="field-label" htmlFor="rec-desc">
                Company description
              </label>
              <textarea
                id="rec-desc"
                className="textarea"
                required
                placeholder="Tell candidates what your company builds and how your engineering team works..."
                value={form.companyDescription}
                onChange={(e) => setForm({ ...form, companyDescription: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Submit Recruiter Registration
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
