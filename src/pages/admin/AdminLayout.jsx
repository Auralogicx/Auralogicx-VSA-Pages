import { Navigate, Outlet, Link, useLocation } from 'react-router-dom';
import { isAdminAuthenticated, adminLogout } from '../../utils/storage';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="admin-layout">
      <div className="admin-topbar">
        <div className="admin-topbar__inner">
          <Link to="/admin" className="admin-topbar__brand">
            <img src={`${import.meta.env.BASE_URL}vsa-electricals-logo.png`} alt="VSA Electricals" />
            <span className="admin-topbar__label">Admin</span>
          </Link>
          <div className="admin-topbar__actions">
            <Link
              to="/admin"
              className={`admin-topbar__nav-link ${isActive('/admin') ? 'admin-topbar__nav-link--active' : ''}`}
            >
              Dashboard
            </Link>
            <Link
              to="/admin/testimonials"
              className={`admin-topbar__nav-link ${isActive('/admin/testimonials') ? 'admin-topbar__nav-link--active' : ''}`}
            >
              Testimonials
            </Link>
            <Link
              to="/admin/clients"
              className={`admin-topbar__nav-link ${isActive('/admin/clients') ? 'admin-topbar__nav-link--active' : ''}`}
            >
              Clients
            </Link>
            <Link
              to="/admin/company-profile"
              className={`admin-topbar__nav-link ${isActive('/admin/company-profile') ? 'admin-topbar__nav-link--active' : ''}`}
            >
              Profile
            </Link>
            <Link to="/" className="admin-topbar__nav-link">
              ← View Site
            </Link>
            <button onClick={handleLogout} className="admin-logout-btn">
              Logout
            </button>
          </div>
        </div>
      </div>
      <div className="admin-main">
        <Outlet />
      </div>
    </div>
  );
}
