import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import PillarCard from '../components/PillarCard';
import ServiceCard from '../components/ServiceCard';
import SectorGrid from '../components/SectorGrid';
import TestimonialCarousel from '../components/TestimonialCarousel';
import ClientLogoStrip from '../components/ClientLogoStrip';
import ScrollReveal from '../components/ScrollReveal';
import { getCompanyProfile } from '../utils/storage';
import { services } from '../data/services';
import './Home.css';

export default function Home() {
  const profile = getCompanyProfile();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Hero */}
      <HeroSection />

      {/* About Teaser — 4 Pillars */}
      <section className="section" id="about-teaser">
        <div className="container">
          <SectionHeading
            badge="Who We Are"
            title="Built on Four Pillars of Excellence"
            subtitle="Since 2016, VSA Electricals has been delivering world-class electrical solutions across industries."
          />
          <div className="grid-4">
            {profile.pillars.map((pillar, i) => (
              <PillarCard key={i} pillar={pillar} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="section section--alt" id="services-teaser">
        <div className="container">
          <SectionHeading
            badge="What We Do"
            title="Comprehensive Electrical Services"
            subtitle="From energy audits to full-scale installations, we cover every aspect of electrical contracting."
          />
          <div className="grid-3">
            {services.slice(0, 6).map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="services-teaser__link">
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section" id="industries">
        <div className="container">
          <SectionHeading
            badge="Industries"
            title="Sectors We Serve"
            subtitle="Trusted by leading organizations across eight major industry verticals."
          />
          <SectorGrid />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section--alt" id="testimonials-section">
        <div className="container">
          <SectionHeading
            badge="Testimonials"
            title="What Our Clients Say"
            subtitle="Hear from the organizations that trust VSA Electricals for their critical electrical infrastructure."
          />
          <TestimonialCarousel />
        </div>
      </section>

      {/* Client Logo Strip */}
      <section className="section" id="clients-preview">
        <div className="container">
          <SectionHeading
            badge="Our Clients"
            title="Trusted by Industry Leaders"
          />
          <ClientLogoStrip />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section" id="cta-section">
        <div className="container">
          <ScrollReveal>
            <div className="cta-banner">
              <span className="cta-banner__bolt">⚡</span>
              <h2>Ready to Power Your Next Project?</h2>
              <p>Partner with VSA Electricals for reliable, high-quality electrical solutions.</p>
              <Link to="/contact" className="btn btn--primary btn--large" id="cta-contact">
                Get a Free Quote
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
