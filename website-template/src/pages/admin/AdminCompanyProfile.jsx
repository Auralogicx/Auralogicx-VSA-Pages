import { useState, useEffect } from 'react';
import { getCompanyProfile, saveCompanyProfile } from '../../utils/storage';
import './Admin.css';

export default function AdminCompanyProfile() {
  const [profile, setProfile] = useState({
    tagline: '',
    about: '',
    vision: '',
    mission: '',
    regulatory: '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    saveCompanyProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="admin-section-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Company Profile & Copy</h1>
          <p className="admin-page-subtitle">Customize your brand tagline, vision, mission, and regulatory accreditations.</p>
        </div>
      </div>

      {saved && <div className="admin-alert admin-alert--success">Company profile updated successfully!</div>}

      <div className="card" style={{ maxWidth: '800px' }}>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Brand Tagline</label>
            <input
              type="text"
              className="form-input"
              value={profile.tagline || ''}
              onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">About Paragraph</label>
            <textarea
              rows="4"
              className="form-textarea"
              value={profile.about || ''}
              onChange={(e) => setProfile({ ...profile, about: e.target.value })}
            />
          </div>

          <div className="admin-form-row">
            <div className="form-group">
              <label className="form-label">Mission Statement</label>
              <textarea
                rows="3"
                className="form-textarea"
                value={profile.mission || ''}
                onChange={(e) => setProfile({ ...profile, mission: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Vision Statement</label>
              <textarea
                rows="3"
                className="form-textarea"
                value={profile.vision || ''}
                onChange={(e) => setProfile({ ...profile, vision: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Regulatory Compliance & Accreditations</label>
            <textarea
              rows="3"
              className="form-textarea"
              value={profile.regulatory || ''}
              onChange={(e) => setProfile({ ...profile, regulatory: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn--primary btn--large" style={{ marginTop: '1rem' }}>
            Save Company Profile
          </button>
        </form>
      </div>
    </div>
  );
}
