import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ScrollReveal from '../components/ScrollReveal';
import CapabilityModal from '../components/CapabilityModal';
import { services, capabilities } from '../data/services';
import './Services.css';

export default function Services() {
  const [selectedCapability, setSelectedCapability] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedCapability) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedCapability]);

  return (
    <main>
      {/* Hero */}
      <section className="services-hero">
        <div className="container">
          <motion.div
            className="services-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge">Our Services</span>
            <h1>Electrical Solutions That Power Your Business</h1>
            <div className="accent-line" />
            <p>
              End-to-end electrical contracting services — from energy audits and
              project management to precision installations and regulatory approvals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Services */}
      <section className="section" id="core-services">
        <div className="container">
          <SectionHeading
            badge="Services"
            title="What We Offer"
            subtitle="Comprehensive electrical services tailored to your industry needs."
          />
          <div className="grid-3">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Portfolio */}
      <section className="section section--alt" id="capabilities">
        <div className="container">
          <SectionHeading
            badge="Capabilities"
            title="Technical Portfolio"
            subtitle="Click on any capability to learn more about our expertise."
          />
          <div className="grid-4">
            {capabilities.map((cap, i) => (
              <ScrollReveal key={cap.id} delay={i * 0.05}>
                <motion.div
                  className="capability-card"
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedCapability(cap)}
                >
                  <div className="capability-card__icon">{cap.icon}</div>
                  <div className="capability-card__title">{cap.title}</div>
                  <div className="capability-card__hint">
                    Learn more →
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Stats Banner */}
      <section className="section section--dark" id="equipment-stats">
        <div className="container">
          <SectionHeading
            badge="Equipment"
            title="Professional-Grade Tooling"
            subtitle="We invest in industry-leading equipment for precision and safety on every project."
          />
          <div className="equipment-banner">
            <ScrollReveal delay={0}>
              <div className="equipment-banner__item">
                <div className="equipment-banner__value">500V<span>–</span>2500V</div>
                <div className="equipment-banner__label">Insulation Testing Range</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="equipment-banner__item">
                <div className="equipment-banner__value">400<span>mm²</span></div>
                <div className="equipment-banner__label">Hydraulic Crimping Capacity</div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="equipment-banner__item">
                <div className="equipment-banner__value">22<span>KV</span></div>
                <div className="equipment-banner__label">Safety Glove Rating</div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Capability Detail Modal */}
      {selectedCapability && (
        <CapabilityModal
          capability={selectedCapability}
          onClose={() => setSelectedCapability(null)}
        />
      )}
    </main>
  );
}
