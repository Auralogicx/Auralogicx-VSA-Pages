import { Link } from 'react-router-dom';
import { getTestimonials, getClients } from '../../utils/storage';

export default function AdminDashboard() {
  const testimonials = getTestimonials();
  const clients = getClients();
  const publishedTestimonials = testimonials.filter(t => t.published).length;
  const publishedClients = clients.filter(c => c.published).length;

  return (
    <div>
      <h1 style={{ marginBottom: '0.5rem' }}>Dashboard</h1>
      <p style={{ color: 'var(--neutral-gray)', marginBottom: '2rem' }}>
        Manage your website content from here.
      </p>

      <div className="admin-dashboard__grid">
        <Link to="/admin/testimonials" className="admin-dash-card">
          <div className="admin-dash-card__icon">💬</div>
          <div className="admin-dash-card__title">Testimonials</div>
          <div className="admin-dash-card__count">
            {publishedTestimonials} published / {testimonials.length} total
          </div>
        </Link>
        <Link to="/admin/clients" className="admin-dash-card">
          <div className="admin-dash-card__icon">🏢</div>
          <div className="admin-dash-card__title">Client List</div>
          <div className="admin-dash-card__count">
            {publishedClients} published / {clients.length} total
          </div>
        </Link>
        <Link to="/admin/company-profile" className="admin-dash-card">
          <div className="admin-dash-card__icon">⚙️</div>
          <div className="admin-dash-card__title">Company Profile</div>
          <div className="admin-dash-card__count">
            Tagline, about, contact info
          </div>
        </Link>
      </div>

      <div className="admin-content-card">
        <div className="admin-content-card__header">
          <h2>Quick Tips</h2>
        </div>
        <div className="admin-content-card__body">
          <ul style={{ listStyle: 'disc', paddingLeft: '1.25rem', color: 'var(--neutral-gray)', lineHeight: 2 }}>
            <li>Changes are saved to your browser's local storage and take effect immediately.</li>
            <li>Toggle the "Published" switch to control which items appear on the public site.</li>
            <li>Use the "View Site" link in the top bar to preview your changes.</li>
            <li>Client logos can be uploaded via the Clients section (stored as base64).</li>
            <li>The Company Profile section lets you edit the tagline, about text, and contact details.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
