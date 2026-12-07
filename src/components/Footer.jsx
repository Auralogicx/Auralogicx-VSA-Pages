import { Link } from 'react-router-dom';
import { getCompanyProfile } from '../utils/storage';
import { assetPath } from '../utils/paths';
import './Footer.css';

export default function Footer() {
  const profile = getCompanyProfile();

  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand column */}
          <div>
            <img
              src={assetPath('VSANewLogo.PNG')}
              alt="VSA Electricals"
              className="footer__brand-logo"
            />
            <p className="footer__brand-desc">
              Class 1 licensed electrical contractor powering progress with excellence since 2016. End-to-end HT/LT electrical contracting solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer__heading">Quick Links</h4>
            <Link to="/" className="footer__link">Home</Link>
            <Link to="/about" className="footer__link">About Us</Link>
            <Link to="/services" className="footer__link">Services</Link>
            <Link to="/clients" className="footer__link">Clients</Link>
            <Link to="/projects" className="footer__link">Projects</Link>
            <Link to="/contact" className="footer__link">Contact</Link>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer__heading">Services</h4>
            <Link to="/services" className="footer__link">Fit-Outs & Electrification</Link>
            <Link to="/services" className="footer__link">Energy Audits</Link>
            <Link to="/services" className="footer__link">Power Factor Analysis</Link>
            <Link to="/services" className="footer__link">Control Panels</Link>
            <Link to="/services" className="footer__link">Cable Trays & Bus Ducts</Link>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer__heading">Contact Us</h4>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              <span className="footer__contact-text">{profile.contact.address}</span>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📞</span>
              <span className="footer__contact-text">{profile.contact.phone}</span>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">✉️</span>
              <span className="footer__contact-text">{profile.contact.email}</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} VSA Electricals. All rights reserved.
          </p>
          <div className="footer__regulatory">
            <span className="footer__reg-badge">CEIG Approved</span>
            <span className="footer__reg-badge">BESCOM</span>
            <span className="footer__reg-badge">KPTCL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
