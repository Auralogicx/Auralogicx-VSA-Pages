import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { siteConfig } from '../config/siteConfig';
import './HeroSection.css';

export default function HeroSection({
  badge = 'Next-Gen Engineering & Infrastructure',
  title = 'Empowering Critical Infrastructure With Unrivaled Precision',
  subtitle = 'Turnkey high-voltage contracting, custom automation panels, and statutory compliance engineered to accelerate operational efficiency.',
  primaryCtaText = 'Explore Solutions',
  primaryCtaLink = '/services',
  secondaryCtaText = 'Request Consultation',
  secondaryCtaLink = '/contact',
}) {
  return (
    <section className="hero-section" id="hero">
      {/* Dynamic Background Glow Elements */}
      <div className="hero-bg-glow hero-bg-glow--1" />
      <div className="hero-bg-glow hero-bg-glow--2" />

      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge badge--accent hero-badge">
              <span className="hero-badge-dot" /> {badge}
            </span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link to={primaryCtaLink} className="btn btn--primary btn--large">
              {primaryCtaText} →
            </Link>
            <Link to={secondaryCtaLink} className="btn btn--outline btn--large">
              {secondaryCtaText}
            </Link>
          </motion.div>
        </div>

        {/* Hero Floating Metrics Cards */}
        <motion.div
          className="hero-stats-grid"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {siteConfig.heroStats.map((stat, idx) => (
            <div key={idx} className="hero-stat-card glass-panel">
              <span className="hero-stat-value">{stat.value}</span>
              <span className="hero-stat-label">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
