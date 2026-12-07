import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import ServiceCard from '../components/ServiceCard';
import CapabilityModal from '../components/CapabilityModal';
import TestimonialCarousel from '../components/TestimonialCarousel';
import ClientLogoStrip from '../components/ClientLogoStrip';
import { getServices, getTestimonials, getClients, getCompanyProfile } from '../utils/storage';
import './Home.css';

export default function Home() {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [clients, setClients] = useState([]);
  const [profile, setProfile] = useState({});
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    setServices(getServices());
    setTestimonials(getTestimonials(true));
    setClients(getClients(true));
    setProfile(getCompanyProfile());
  }, []);

  return (
    <div className="page-home">
      {/* 1. Hero Section */}
      <HeroSection
        badge="Engineered for Scalability & Reliability"
        title="Powering Enterprise Infrastructure with Engineering Mastery"
        subtitle={profile.about}
      />

      {/* 2. Client Logo Strip */}
      <ClientLogoStrip clients={clients} />

      {/* 3. Core Pillars / Why Choose Us */}
      <section className="section section--alt" id="pillars-section">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              badge="Strategic Differentiators"
              title="Built on Precision, Safety & Proven Performance"
              subtitle="Our multi-disciplinary methodology ensures seamless execution across complex environments."
            />
          </ScrollReveal>

          <div className="grid grid-4 home-pillars-grid">
            {(profile.pillars || []).map((pillar, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div className="card pillar-card">
                  <div className="pillar-icon">{pillar.icon}</div>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <p className="pillar-desc">{pillar.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Services */}
      <section className="section" id="services-preview">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              badge="End-to-End Solutions"
              title="Full Lifecycle Engineering Capabilities"
              subtitle="From statutory power sanctioning to custom automated control panels and diagnostic audits."
            />
          </ScrollReveal>

          <div className="grid grid-3 home-services-grid">
            {services.slice(0, 6).map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 0.1}>
                <ServiceCard
                  service={service}
                  onLearnMore={(srv) => setSelectedService(srv)}
                />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.3} className="text-center mt-4">
            <Link to="/services" className="btn btn--primary btn--large">
              View All Service Capabilities →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* 5. Proven Impact Numbers */}
      <section className="section section--dark" id="stats-banner">
        <div className="container">
          <div className="home-stats-banner">
            <ScrollReveal direction="left">
              <div className="home-stats-lead">
                <span className="badge badge--dark mb-2">Unmatched Delivery Track Record</span>
                <h2 className="home-stats-title">Setting the Benchmark in Infrastructure Excellence</h2>
                <p className="home-stats-desc">
                  With certified engineering crews and state-of-the-art diagnostic gear, we ensure your facility runs at peak reliability.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="home-stats-box-grid">
                <div className="home-stat-box">
                  <span className="home-stat-num">350+</span>
                  <span className="home-stat-txt">Turnkey Installations</span>
                </div>
                <div className="home-stat-box">
                  <span className="home-stat-num">100%</span>
                  <span className="home-stat-txt">Safety Code Adherence</span>
                </div>
                <div className="home-stat-box">
                  <span className="home-stat-num">22%</span>
                  <span className="home-stat-txt">Avg. Power Bill Savings</span>
                </div>
                <div className="home-stat-box">
                  <span className="home-stat-num">24/7</span>
                  <span className="home-stat-txt">Critical Emergency Support</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="section" id="testimonials-section">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              badge="Client Endorsements"
              title="Trusted by Infrastructure Leaders"
              subtitle="Hear what facility directors and plant managers say about our precision engineering."
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <TestimonialCarousel testimonials={testimonials} />
          </ScrollReveal>
        </div>
      </section>

      {/* 7. Call To Action Banner */}
      <section className="section section--alt" id="cta-banner">
        <div className="container">
          <ScrollReveal>
            <div className="home-cta-card">
              <div className="home-cta-content">
                <span className="badge badge--accent mb-2">Get Started Today</span>
                <h2 className="home-cta-title">Ready to Upgrade Your Power & Automation Infrastructure?</h2>
                <p className="home-cta-desc">
                  Contact our senior engineering consultants for a complimentary site assessment and technical scope consultation.
                </p>
              </div>
              <div className="home-cta-actions">
                <Link to="/contact" className="btn btn--primary btn--large">
                  Request Free Assessment →
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Capability Details Modal */}
      <CapabilityModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        data={selectedService}
      />
    </div>
  );
}
