import { useEffect } from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import ScrollReveal from '../components/ScrollReveal';
import { getCompanyProfile } from '../utils/storage';
import './Contact.css';

export default function Contact() {
  const profile = getCompanyProfile();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <motion.div
            className="contact-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge">Contact Us</span>
            <h1>Let's Power Your Next Project</h1>
            <div className="accent-line" />
            <p>
              Reach out to discuss your electrical contracting needs. We're ready to deliver excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact section */}
      <section className="section" id="contact-main">
        <div className="container">
          <div className="contact-layout">
            {/* Left — Info */}
            <div className="contact-info">
              <ScrollReveal>
                <h2>Get in Touch</h2>
                <div className="accent-line accent-line--left" />
                <p style={{ marginTop: '0.5rem' }}>
                  Whether you need a complete electrical installation, energy audit, or regulatory
                  approval support, our team is ready to help.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="contact-info__item">
                  <div className="contact-info__icon">📍</div>
                  <div>
                    <div className="contact-info__label">Office Address</div>
                    <div className="contact-info__value">{profile.contact.address}</div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <div className="contact-info__item">
                  <div className="contact-info__icon">📞</div>
                  <div>
                    <div className="contact-info__label">Phone</div>
                    <div className="contact-info__value">
                      <a href={`tel:${profile.contact.phone}`}>{profile.contact.phone}</a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="contact-info__item">
                  <div className="contact-info__icon">✉️</div>
                  <div>
                    <div className="contact-info__label">Email</div>
                    <div className="contact-info__value">
                      <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.25}>
                <a
                  href={profile.contact.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-map"
                >
                  <span className="contact-map__icon">🗺️</span>
                  <span>View on Google Maps</span>
                </a>
              </ScrollReveal>
            </div>

            {/* Right — Form */}
            <ScrollReveal direction="right">
              <div className="contact-form-wrapper">
                <h3>Send an Enquiry</h3>
                <p>Fill in the form below and we'll get back to you within 24 hours.</p>
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Regulatory */}
      <section className="section section--alt" id="contact-regulatory">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              badge="Regulatory Expertise"
              title="Seamless Approvals & Compliance"
            />
            <p className="text-center" style={{ maxWidth: 700, margin: '0 auto 2rem', color: 'var(--neutral-gray)' }}>
              {profile.regulatory}
            </p>
            <div className="regulatory-inline" style={{ justifyContent: 'center' }}>
              <div className="regulatory-inline__item">🏛️ CEIG Approved</div>
              <div className="regulatory-inline__item">⚡ BESCOM Registered</div>
              <div className="regulatory-inline__item">🔌 KPTCL Licensed</div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Empanelment CTA */}
      <section className="section" id="empanelment">
        <div className="container">
          <ScrollReveal>
            <div className="empanelment-banner">
              <div className="empanelment-banner__icon">🤝</div>
              <div className="empanelment-banner__text">
                <h3>Empanel VSA Electricals as Your Contractor</h3>
                <p>
                  We invite companies across all sectors to empanel VSA Electricals as a trusted
                  electrical contractor. Our Class 1 license, proven track record, and regulatory
                  expertise make us the reliable partner your projects need.
                </p>
                <motion.a
                  href={`mailto:${profile.contact.email}?subject=Empanelment Enquiry`}
                  className="btn btn--primary"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Enquire About Empanelment
                </motion.a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
