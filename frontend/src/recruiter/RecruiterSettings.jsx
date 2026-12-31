import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export default function RecruiterSettings() {
  const { activeRecruiter, updateRecruiterAccount } = useApp();

  const [form, setForm] = useState({
    fullName: activeRecruiter?.fullName || '',
    phoneNumber: activeRecruiter?.phoneNumber || '',
    designation: activeRecruiter?.designation || ''
  });

  const [prefs, setPrefs] = useState(
    activeRecruiter?.notificationPreferences || {
      newApplications: true,
      interviewReminders: true,
      jobApprovals: true
    }
  );

  useEffect(() => {
    if (activeRecruiter) {
      setForm({
        fullName: activeRecruiter.fullName || '',
        phoneNumber: activeRecruiter.phoneNumber || '',
        designation: activeRecruiter.designation || ''
      });
      setPrefs(
        activeRecruiter.notificationPreferences || {
          newApplications: true,
          interviewReminders: true,
          jobApprovals: true
        }
      );
    }
  }, [activeRecruiter?.id]);

  const handleSave = (e) => {
    e.preventDefault();
    updateRecruiterAccount({
      ...form,
      notificationPreferences: prefs
    });
  };

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Account Configuration</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Recruiter Settings
          </h1>
          <p className="page-subtitle">
            Manage your recruiter contact information and hiring notification preferences.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="two-col-even" style={{ alignItems: 'start' }}>
        <section className="surface-bordered stack-md">
          <h2 className="section-heading">Recruiter account details</h2>
          <div className="field">
            <label className="field-label" htmlFor="rs-name">
              Full name
            </label>
            <input
              id="rs-name"
              className="input"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="rs-email">
              Work email
            </label>
            <input
              id="rs-email"
              className="input"
              disabled
              value={activeRecruiter?.email || ''}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="rs-desig">
              Designation
            </label>
            <input
              id="rs-desig"
              className="input"
              value={form.designation}
              onChange={(e) => setForm({ ...form, designation: e.target.value })}
            />
          </div>
          <div className="field">
            <label className="field-label" htmlFor="rs-phone">
              Phone number
            </label>
            <input
              id="rs-phone"
              className="input"
              value={form.phoneNumber}
              onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            />
          </div>
          <div>
            <button type="submit" className="btn btn-primary">
              Save Account Settings
            </button>
          </div>
        </section>

        <section className="surface-paper stack-md">
          <h2 className="section-heading">Notification preferences</h2>
          <div className="stack-xs">
            {[
              { key: 'newApplications', label: 'New candidate applications' },
              { key: 'interviewReminders', label: 'Interview schedule reminders' },
              { key: 'jobApprovals', label: 'Company verification & job approval alerts' }
            ].map((item) => (
              <label
                key={item.key}
                className="flex-between"
                style={{ padding: '0.45rem 0', fontSize: '0.88rem', cursor: 'pointer' }}
              >
                <span>{item.label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(prefs[item.key])}
                  onChange={(e) => setPrefs({ ...prefs, [item.key]: e.target.checked })}
                />
              </label>
            ))}
          </div>
        </section>
      </form>
    </div>
  );
}
