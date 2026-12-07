import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../../utils/storage';
import { siteConfig } from '../../config/siteConfig';
import './Admin.css';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminLogin(password)) {
      navigate('/admin');
    } else {
      setError('Invalid password. Default password is: ' + (siteConfig.admin?.defaultPassword || 'admin'));
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-card card">
        <div className="text-center mb-4">
          <span className="badge badge--accent mb-2">Internal Administration</span>
          <h2 className="admin-login-title">{siteConfig.brandName} Portal</h2>
          <p className="admin-login-sub">Enter your security key to manage site content</p>
        </div>

        {error && <div className="admin-error-box">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label" htmlFor="admin-pwd">Administrator Password</label>
            <input
              id="admin-pwd"
              type="password"
              className="form-input"
              placeholder="Enter password..."
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              autoFocus
            />
            <small style={{ color: 'var(--text-muted)', marginTop: '0.4rem', display: 'block' }}>
              Default credentials password: <code>{siteConfig.admin?.defaultPassword || 'admin'}</code>
            </small>
          </div>

          <button type="submit" className="btn btn--primary btn--large" style={{ width: '100%', marginTop: '1rem' }}>
            Authenticate & Enter →
          </button>
        </form>
      </div>
    </div>
  );
}
