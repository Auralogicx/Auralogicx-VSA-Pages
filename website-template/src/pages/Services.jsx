import { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import ServiceCard from '../components/ServiceCard';
import CapabilityModal from '../components/CapabilityModal';
import { getServices } from '../utils/storage';
import './Services.css';

export default function Services() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');

  useEffect(() => {
    setServices(getServices());
  }, []);

  const categories = ['All', ...new Set(services.map((s) => s.category).filter(Boolean))];

  const filteredServices =
    filterCategory === 'All'
      ? services
      : services.filter((s) => s.category === filterCategory);

  return (
    <div className="page-services">
      {/* 1. Header */}
      <section className="services-header">
        <div className="container text-center">
          <span className="badge badge--accent mb-2">Our Capabilities</span>
          <h1 className="services-header__title">Specialized Engineering Services</h1>
          <p className="services-header__subtitle">
            Explore our end-to-end technical capabilities across high-voltage contracting, control panels, safety systems, and energy diagnostics.
          </p>

          {/* Category Filter Pills */}
          <div className="services-filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${filterCategory === cat ? 'filter-pill--active' : ''}`}
                onClick={() => setFilterCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Services Grid */}
      <section className="section" id="services-grid-section">
        <div className="container">
          <div className="grid grid-3">
            {filteredServices.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.08}>
                <ServiceCard
                  service={service}
                  onLearnMore={(srv) => setSelectedService(srv)}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Workflow / Delivery Process */}
      <section className="section section--alt" id="engineering-process">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              badge="Execution Methodology"
              title="How We Deliver Complex Projects"
              subtitle="A battle-tested 4-phase delivery framework ensuring milestone certainty and zero safety compromise."
            />
          </ScrollReveal>

          <div className="grid grid-4 process-grid">
            <ScrollReveal delay={0.1}>
              <div className="card process-card">
                <span className="process-step">01</span>
                <h3 className="process-title">Feasibility & Load Study</h3>
                <p className="process-desc">Site survey, soil resistivity testing, single-line schematics, and load demand calculations.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="card process-card">
                <span className="process-step">02</span>
                <h3 className="process-title">Statutory Clearances</h3>
                <p className="process-desc">Utility liaisoning, CEIG drawing approvals, environmental safety clearances, and sanction permits.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="card process-card">
                <span className="process-step">03</span>
                <h3 className="process-title">Procurement & Erection</h3>
                <p className="process-desc">CPRI-certified switchgear fabrication, cable tray routing, substation transformer commissioning.</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="card process-card">
                <span className="process-step">04</span>
                <h3 className="process-title">Testing & Energization</h3>
                <p className="process-desc">High-pot testing, relay calibration, secondary injection testing, hand-over documentation, and AMC.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Modal View */}
      <CapabilityModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        data={selectedService}
      />
    </div>
  );
}
