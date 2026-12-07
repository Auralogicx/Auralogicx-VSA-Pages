import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin, isAdminAuthenticated } from '../../utils/storage';
import { Navigate } from 'react-router-dom';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (adminLogin(password)) {
      navigate('/admin');
    } else {
      setError('Invalid password. Please try again.');
      setPassword('');
    }
  };

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        <img src={`${import.meta.env.BASE_URL}vsa-electricals-logo.png`} alt="VSA Electricals" />
        <h2>Admin Panel</h2>
        <p>Enter your password to manage site content.</p>

        {error && <div className="admin-login__error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="password"
              className="form-input"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError('');
              }}
              autoFocus
              id="admin-password"
            />
          </div>
          <button type="submit" className="btn btn--primary" style={{ width: '100%' }} id="admin-login-btn">
            Sign In
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--neutral-gray-light)' }}>
          Default password: admin123
        </p>
      </div>
    </div>
  );
}
