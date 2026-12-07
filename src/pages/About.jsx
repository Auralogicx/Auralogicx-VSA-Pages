import { useEffect } from 'react';
import { motion } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import PillarCard from '../components/PillarCard';
import ScrollReveal from '../components/ScrollReveal';
import { getCompanyProfile } from '../utils/storage';
import { equipment } from '../data/services';
import './About.css';

export default function About() {
  const profile = getCompanyProfile();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <motion.div
            className="about-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge">About Us</span>
            <h1>Our Story</h1>
            <div className="accent-line" />
            <p>
              A decade of powering India's progress through excellence in electrical contracting.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="section" id="about-story">
        <div className="container">
          <div className="about-story">
            <ScrollReveal direction="left">
              <div className="about-story__text">
                <span className="section-badge">Est. 2016</span>
                <h2>Who We Are</h2>
                <div className="accent-line accent-line--left" />
                <p>{profile.about}</p>
                <p>
                  With a commitment to safety, quality, and timeline adherence, we have established
                  ourselves as a trusted partner for organizations across eight major industry sectors.
                </p>
                <div className="about-story__highlight">
                  <p>"{profile.commitment}"</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="about-story__visual">
                <motion.div className="about-stat-card" whileHover={{ y: -4 }}>
                  <div className="about-stat-card__value">2016</div>
                  <div className="about-stat-card__label">Established</div>
                </motion.div>
                <motion.div className="about-stat-card" whileHover={{ y: -4 }}>
                  <div className="about-stat-card__value">Class <span>1</span></div>
                  <div className="about-stat-card__label">License</div>
                </motion.div>
                <motion.div className="about-stat-card" whileHover={{ y: -4 }}>
                  <div className="about-stat-card__value">8<span>+</span></div>
                  <div className="about-stat-card__label">Sectors Served</div>
                </motion.div>
                <motion.div className="about-stat-card" whileHover={{ y: -4 }}>
                  <div className="about-stat-card__value">100<span>+</span></div>
                  <div className="about-stat-card__label">Projects</div>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="section section--alt" id="about-pillars">
        <div className="container">
          <SectionHeading
            badge="Our Foundation"
            title="Four Pillars of Excellence"
            subtitle="The principles that drive everything we do at VSA Electricals."
          />
          <div className="grid-4">
            {profile.pillars.map((pillar, i) => (
              <PillarCard key={i} pillar={pillar} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="section" id="about-equipment">
        <div className="container">
          <SectionHeading
            badge="Our Tools"
            title="Professional Equipment & Tooling"
            subtitle="Industry-grade tools and equipment for precision, safety, and reliability."
          />
          <div className="equipment-grid">
            {equipment.map((cat, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <motion.div
                  className="equipment-card"
                  whileHover={{ y: -4 }}
                >
                  <div className="equipment-card__icon">{cat.icon}</div>
                  <h4 className="equipment-card__category">{cat.category}</h4>
                  <ul className="equipment-card__list">
                    {cat.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Regulatory */}
      <section className="section section--dark" id="about-regulatory">
        <div className="container">
          <SectionHeading
            badge="Certifications"
            title="Regulatory Expertise"
            subtitle="Strong standing with key regulatory bodies for seamless approvals."
          />
          <div className="regulatory-grid">
            {[
              { name: 'CEIG', full: 'Chief Electrical Inspector to Government', icon: '🏛️' },
              { name: 'BESCOM', full: 'Bangalore Electricity Supply Company', icon: '⚡' },
              { name: 'KPTCL', full: 'Karnataka Power Transmission Corp. Ltd.', icon: '🔌' },
            ].map((reg, i) => (
              <ScrollReveal key={reg.name} delay={i * 0.1}>
                <motion.div
                  className="regulatory-card"
                  whileHover={{ y: -6 }}
                >
                  <div className="regulatory-card__icon">{reg.icon}</div>
                  <div className="regulatory-card__name">{reg.name}</div>
                  <div className="regulatory-card__full">{reg.full}</div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
