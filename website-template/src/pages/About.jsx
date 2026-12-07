import { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { getCompanyProfile } from '../utils/storage';
import { siteConfig } from '../config/siteConfig';
import './About.css';

export default function About() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    setProfile(getCompanyProfile());
  }, []);

  return (
    <div className="page-about">
      {/* 1. Header Banner */}
      <section className="about-header">
        <div className="container text-center">
          <span className="badge badge--accent mb-2">About Our Organization</span>
          <h1 className="about-header__title">Pioneering Engineering Excellence & Infrastructure Integrity</h1>
          <p className="about-header__subtitle">
            Founded with a vision to deliver world-class infrastructure engineering, we combine deep technical rigor with client-focused innovation.
          </p>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="section" id="vision-mission">
        <div className="container">
          <div className="grid grid-2 vision-grid">
            <ScrollReveal direction="left">
              <div className="card vision-card">
                <span className="vision-badge">🎯 Our Mission</span>
                <h3 className="vision-title">Empowering Reliable Progress</h3>
                <p className="vision-desc">
                  {profile.mission || 'To empower organizations with robust, reliable, and sustainable engineering solutions delivered on time and within budget.'}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="card vision-card">
                <span className="vision-badge">🔭 Our Vision</span>
                <h3 className="vision-title">Setting Global Standards</h3>
                <p className="vision-desc">
                  {profile.vision || 'To be the globally recognized benchmark in innovative infrastructure delivery, technological leadership, and safety excellence.'}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Core Values / Pillars */}
      <section className="section section--alt" id="about-pillars">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              badge="Our Operating Philosophy"
              title="Principles That Guide Every Project"
              subtitle="We build enduring client relationships on a foundation of craftsmanship, integrity, and safety."
            />
          </ScrollReveal>

          <div className="grid grid-4 about-pillars-grid">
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

      {/* 4. Journey & Milestones Timeline */}
      <section className="section" id="milestones-timeline">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              badge="Growth Journey"
              title="Key Milestones in Our Evolution"
              subtitle="A track record of continuous capability growth, expanding licenses, and high-impact project completions."
            />
          </ScrollReveal>

          <div className="timeline-wrapper">
            {(profile.milestones || []).map((ms, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.15}>
                <div className="timeline-item">
                  <div className="timeline-year-badge">{ms.year}</div>
                  <div className="timeline-content card">
                    <h4 className="timeline-title">{ms.title}</h4>
                    <p className="timeline-desc">{ms.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Statutory & Regulatory Approvals */}
      <section className="section section--dark" id="regulatory-compliance">
        <div className="container">
          <div className="about-regulatory-box">
            <span className="badge badge--dark mb-2">Statutory Accreditation</span>
            <h2 className="about-regulatory-title">Uncompromising Quality & Regulatory Compliance</h2>
            <p className="about-regulatory-desc">
              {profile.regulatory || 'We maintain statutory accreditations with national electricity boards, municipal planning authorities, and ISO 9001:2015 quality standards for streamlined approvals.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
