import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navClass = `navbar ${
    scrolled || !isHome || mobileOpen ? 'navbar--solid' : 'navbar--transparent'
  }`;

  return (
    <>
      <nav className={navClass} id="main-navbar">
        <div className="container navbar__container">
          <Link to="/" className="navbar__brand" id="brand-logo">
            {siteConfig.logo.type === 'image' && (
              <img src={siteConfig.logo.imageSrc} alt={siteConfig.brandName} className="navbar__logo-img" />
            )}
            <span className="navbar__brand-text">
              {siteConfig.logo.text}
              <span className="navbar__brand-accent">{siteConfig.logo.accentText}</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar__desktop-menu">
            <div className="navbar__nav-items">
              {siteConfig.navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                    id={`nav-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                    {isActive && <motion.div layoutId="nav-indicator" className="navbar__active-indicator" />}
                  </Link>
                );
              })}
            </div>

            <Link to={siteConfig.cta.link} className="btn btn--primary navbar__cta-btn">
              {siteConfig.cta.label}
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--active' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            id="mobile-menu-toggle"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="navbar__mobile-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="navbar__mobile-header">
                <span className="navbar__brand-text">
                  {siteConfig.logo.text}
                  <span className="navbar__brand-accent">{siteConfig.logo.accentText}</span>
                </span>
                <button
                  className="navbar__mobile-close"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              <div className="navbar__mobile-links">
                {siteConfig.navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                  >
                    <Link
                      to={link.to}
                      className={`navbar__mobile-link ${
                        location.pathname === link.to ? 'navbar__mobile-link--active' : ''
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="navbar__mobile-footer">
                <Link
                  to={siteConfig.cta.link}
                  className="btn btn--primary btn--large"
                  style={{ width: '100%' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {siteConfig.cta.label}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
