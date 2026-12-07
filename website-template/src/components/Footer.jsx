import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="main-footer">
      <div className="container footer__container">
        <div className="footer__grid">
          {/* Col 1: Brand & Bio */}
          <div className="footer__col footer__col--brand">
            <Link to="/" className="footer__brand">
              <span className="footer__brand-text">
                {siteConfig.logo.text}
                <span className="footer__brand-accent">{siteConfig.logo.accentText}</span>
              </span>
            </Link>
            <p className="footer__bio">{siteConfig.tagline}</p>
            <div className="footer__socials">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-btn"
                  aria-label={social.name}
                >
                  {social.name.charAt(0)}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer__col">
            <h4 className="footer__heading">Navigation</h4>
            <ul className="footer__links">
              {siteConfig.navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="footer__link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services & Solutions */}
          <div className="footer__col">
            <h4 className="footer__heading">Solutions</h4>
            <ul className="footer__links">
              <li><Link to="/services" className="footer__link">HT/LT Contracting</Link></li>
              <li><Link to="/services" className="footer__link">Automation & Panels</Link></li>
              <li><Link to="/services" className="footer__link">Cable Management</Link></li>
              <li><Link to="/services" className="footer__link">Energy Diagnostics</Link></li>
              <li><Link to="/services" className="footer__link">Statutory Approvals</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="footer__col">
            <h4 className="footer__heading">Direct Office</h4>
            <div className="footer__contact-info">
              <p className="footer__contact-item">
                <span className="footer__contact-icon">📍</span>
                <span>{siteConfig.contact.address.line1}, {siteConfig.contact.address.city}, {siteConfig.contact.address.state}</span>
              </p>
              <p className="footer__contact-item">
                <span className="footer__contact-icon">📞</span>
                <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a>
              </p>
              <p className="footer__contact-item">
                <span className="footer__contact-icon">✉️</span>
                <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="footer__bottom-links">
            <Link to="/contact" className="footer__bottom-link">Privacy Policy</Link>
            <span className="footer__divider">•</span>
            <Link to="/contact" className="footer__bottom-link">Terms of Service</Link>
            <span className="footer__divider">•</span>
            <Link to="/admin/login" className="footer__bottom-link">Portal Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
