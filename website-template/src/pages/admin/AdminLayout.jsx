import { useEffect } from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { isAdminAuthenticated, adminLogout } from '../../utils/storage';
import { siteConfig } from '../../config/siteConfig';
import './Admin.css';

export default function AdminLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      {/* Admin Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Link to="/" className="admin-brand-link">
            <span className="admin-brand-title">{siteConfig.brandName}</span>
            <span className="badge badge--accent admin-badge">CMS</span>
          </Link>
        </div>

        <nav className="admin-nav">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            📊 Dashboard
          </NavLink>
          <NavLink
            to="/admin/testimonials"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            💬 Testimonials
          </NavLink>
          <NavLink
            to="/admin/clients"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            🏢 Clients & Partners
          </NavLink>
          <NavLink
            to="/admin/company-profile"
            className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
          >
            ⚙️ Company Profile
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-item admin-nav-link-site" target="_blank">
            🌐 View Live Website
          </Link>
          <button className="admin-logout-btn" onClick={handleLogout}>
            🚪 Log Out
          </button>
        </div>
      </aside>

      {/* Admin Main Body */}
      <main className="admin-main">
        <header className="admin-topbar">
          <h2 className="admin-topbar-title">Content Management System</h2>
          <div className="admin-user-tag">Logged in as Administrator</div>
        </header>

        <div className="admin-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
