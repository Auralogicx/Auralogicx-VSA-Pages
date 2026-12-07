import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTestimonials, getClients, getProjects, getServices, resetFactoryDefaults } from '../../utils/storage';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    testimonials: 0,
    clients: 0,
    projects: 0,
    services: 0,
  });
  const [message, setMessage] = useState('');

  const loadStats = () => {
    setStats({
      testimonials: getTestimonials().length,
      clients: getClients().length,
      projects: getProjects().length,
      services: getServices().length,
    });
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleReset = () => {
    if (window.confirm('Reset all CMS content to factory defaults? Any custom additions will be reverted.')) {
      resetFactoryDefaults();
      loadStats();
      setMessage('Content successfully reset to factory defaults.');
      setTimeout(() => setMessage(''), 4000);
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Overview & Statistics</h1>
          <p className="admin-page-subtitle">Manage dynamic site content, testimonials, client directories, and profile settings.</p>
        </div>
      </div>

      {message && <div className="admin-alert admin-alert--success">{message}</div>}

      <div className="admin-metrics-grid">
        <div className="admin-metric-card card">
          <span className="admin-metric-label">Testimonials</span>
          <span className="admin-metric-value">{stats.testimonials}</span>
          <Link to="/admin/testimonials" className="admin-metric-link">Manage Testimonials →</Link>
        </div>

        <div className="admin-metric-card card">
          <span className="admin-metric-label">Clients & Partners</span>
          <span className="admin-metric-value">{stats.clients}</span>
          <Link to="/admin/clients" className="admin-metric-link">Manage Directory →</Link>
        </div>

        <div className="admin-metric-card card">
          <span className="admin-metric-label">Featured Projects</span>
          <span className="admin-metric-value">{stats.projects}</span>
          <span className="admin-metric-info">Configured in mockData.js</span>
        </div>

        <div className="admin-metric-card card">
          <span className="admin-metric-label">Active Services</span>
          <span className="admin-metric-value">{stats.services}</span>
          <span className="admin-metric-info">Configured in mockData.js</span>
        </div>
      </div>

      <div className="admin-system-actions card mt-4">
        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Data Management & Maintenance</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
          All CMS modifications are persisted in browser LocalStorage. You can reset to initial factory data at any time.
        </p>
        <button className="btn btn--outline" onClick={handleReset}>
          ⚠️ Reset CMS to Initial Factory Defaults
        </button>
      </div>
    </div>
  );
}
