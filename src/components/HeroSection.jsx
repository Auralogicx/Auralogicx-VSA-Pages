import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section className="hero" ref={ref} id="hero">
      <motion.div className="hero__bg" style={{ y: bgY }}>
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />
      </motion.div>

      <div className="hero__bolt">⚡</div>

      <motion.div className="hero__content" style={{ opacity }}>
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero__badge-dot" />
          Class 1 Licensed Electrical Contractor
        </motion.div>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          Powering Progress
          <br />
          with <span className="hero__title-accent">Excellence</span>
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
        >
          End-to-end HT/LT electrical contracting — installation, energy audits,
          control panels, and regulatory approvals with CEIG, BESCOM & KPTCL.
        </motion.p>

        <motion.div
          className="hero__buttons"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <Link to="/services" className="btn btn--primary btn--large" id="hero-cta-services">
            Our Services
          </Link>
          <Link to="/contact" className="btn btn--outline-white btn--large" id="hero-cta-contact">
            Get in Touch
          </Link>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <div>
            <div className="hero__stat-value">
              10<span>+</span>
            </div>
            <div className="hero__stat-label">Years of Excellence</div>
          </div>
          <div>
            <div className="hero__stat-value">
              8<span>+</span>
            </div>
            <div className="hero__stat-label">Industry Sectors</div>
          </div>
          <div>
            <div className="hero__stat-value">
              100<span>+</span>
            </div>
            <div className="hero__stat-label">Projects Delivered</div>
          </div>
          <div>
            <div className="hero__stat-value">
              3<span></span>
            </div>
            <div className="hero__stat-label">Regulatory Bodies</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
