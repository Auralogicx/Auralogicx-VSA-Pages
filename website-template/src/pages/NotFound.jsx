import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="section" style={{ minHeight: '75vh', display: 'flex', alignItems: 'center', textAlign: 'center' }}>
      <div className="container">
        <span className="badge badge--accent mb-2">Error 404</span>
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1rem' }}>Page Not Found</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto 2rem', fontSize: '1.1rem' }}>
          The page you are looking for might have been moved, renamed, or is temporarily unavailable.
        </p>
        <Link to="/" className="btn btn--primary btn--large">
          Return to Homepage
        </Link>
      </div>
    </div>
  );
}
