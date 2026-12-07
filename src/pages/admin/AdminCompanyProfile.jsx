import { useState, useEffect } from 'react';
import { getCompanyProfile, saveCompanyProfile } from '../../utils/storage';

export default function AdminCompanyProfile() {
  const [profile, setProfile] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  if (!profile) return null;

  const handleChange = (field, value) => {
    setProfile(p => ({ ...p, [field]: value }));
    setSaved(false);
  };

  const handleContactChange = (field, value) => {
    setProfile(p => ({
      ...p,
      contact: { ...p.contact, [field]: value },
    }));
    setSaved(false);
  };

  const handlePillarChange = (index, field, value) => {
    setProfile(p => ({
      ...p,
      pillars: p.pillars.map((pil, i) =>
        i === index ? { ...pil, [field]: value } : pil
      ),
    }));
    setSaved(false);
  };

  const handleSave = () => {
    saveCompanyProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ marginBottom: '0.25rem' }}>Company Profile</h1>
          <p style={{ color: 'var(--neutral-gray)', fontSize: '0.9rem' }}>
            Edit your company information displayed across the website.
          </p>
        </div>
        <button
          className={`btn btn--sm ${saved ? '' : 'btn--primary'}`}
          onClick={handleSave}
          style={saved ? { background: '#10b981', color: '#fff', pointerEvents: 'none' } : {}}
        >
          {saved ? '✓ Saved' : 'Save Changes'}
        </button>
      </div>

      {/* Tagline & About */}
      <div className="admin-content-card" style={{ marginBottom: '1.5rem' }}>
        <div className="admin-content-card__header">
          <h2>General Information</h2>
        </div>
        <div className="admin-content-card__body">
          <div className="form-group">
            <label className="form-label">Tagline</label>
            <input
              type="text"
              className="form-input"
              value={profile.tagline}
              onChange={e => handleChange('tagline', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">About / Introduction Text</label>
            <textarea
              className="form-textarea"
              value={profile.about}
              onChange={e => handleChange('about', e.target.value)}
              rows={4}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Our Commitment</label>
            <textarea
              className="form-textarea"
              value={profile.commitment}
              onChange={e => handleChange('commitment', e.target.value)}
              rows={3}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Regulatory Expertise Text</label>
            <textarea
              className="form-textarea"
              value={profile.regulatory}
              onChange={e => handleChange('regulatory', e.target.value)}
              rows={3}
            />
          </div>
        </div>
      </div>

      {/* Four Pillars */}
      <div className="admin-content-card" style={{ marginBottom: '1.5rem' }}>
        <div className="admin-content-card__header">
          <h2>Four Pillars</h2>
        </div>
        <div className="admin-content-card__body">
          {profile.pillars.map((pillar, i) => (
            <div key={i} style={{
              padding: '1.25rem',
              background: 'var(--surface-lighter)',
              borderRadius: 'var(--radius-md)',
              marginBottom: i < 3 ? '1rem' : 0,
            }}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem' }}>
                <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                  <label className="form-label">Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={pillar.title}
                    onChange={e => handlePillarChange(i, 'title', e.target.value)}
                  />
                </div>
                <div className="form-group" style={{ width: 80, marginBottom: 0 }}>
                  <label className="form-label">Icon</label>
                  <input
                    type="text"
                    className="form-input"
                    value={pillar.icon}
                    onChange={e => handlePillarChange(i, 'icon', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  value={pillar.description}
                  onChange={e => handlePillarChange(i, 'description', e.target.value)}
                  rows={2}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info */}
      <div className="admin-content-card">
        <div className="admin-content-card__header">
          <h2>Contact Information</h2>
        </div>
        <div className="admin-content-card__body">
          <div className="form-group">
            <label className="form-label">Address</label>
            <input
              type="text"
              className="form-input"
              value={profile.contact.address}
              onChange={e => handleContactChange('address', e.target.value)}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="text"
                className="form-input"
                value={profile.contact.phone}
                onChange={e => handleContactChange('phone', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                value={profile.contact.email}
                onChange={e => handleContactChange('email', e.target.value)}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Google Maps Link</label>
            <input
              type="url"
              className="form-input"
              value={profile.contact.mapLink}
              onChange={e => handleContactChange('mapLink', e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
