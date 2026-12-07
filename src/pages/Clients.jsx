import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import TestimonialCarousel from '../components/TestimonialCarousel';
import ScrollReveal from '../components/ScrollReveal';
import { getClients } from '../utils/storage';
import './Clients.css';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    setClients(getClients(true));
  }, []);

  const sectors = useMemo(() => {
    const unique = [...new Set(clients.map(c => c.sector))];
    return ['All', ...unique.sort()];
  }, [clients]);

  const filtered = activeFilter === 'All'
    ? clients
    : clients.filter(c => c.sector === activeFilter);

  return (
    <main>
      {/* Hero */}
      <section className="clients-hero">
        <div className="container">
          <motion.div
            className="clients-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge">Our Clients</span>
            <h1>Trusted Partners Across Industries</h1>
            <div className="accent-line" />
            <p>
              We're proud to work with leading organizations in software, hospitality,
              healthcare, manufacturing, and more.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Client Grid */}
      <section className="section" id="client-grid">
        <div className="container">
          <SectionHeading
            badge="Portfolio"
            title="Our Client Network"
          />

          {/* Filter tabs */}
          <div className="clients-filters">
            {sectors.map(s => (
              <button
                key={s}
                className={`clients-filter-btn ${activeFilter === s ? 'clients-filter-btn--active' : ''}`}
                onClick={() => setActiveFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div className="grid-4" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((client) => (
                <motion.div
                  key={client.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="client-grid-card">
                    <div className="client-grid-card__logo-area">
                      {client.logo ? (
                        <img src={client.logo} alt={client.name} />
                      ) : (
                        client.name.split(' ').map(w => w[0]).join('').slice(0, 2)
                      )}
                    </div>
                    <div className="client-grid-card__name">{client.name}</div>
                    <span className="client-grid-card__sector">{client.sector}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section--alt" id="client-testimonials">
        <div className="container">
          <SectionHeading
            badge="Testimonials"
            title="What Our Clients Say"
            subtitle="Real feedback from the organizations we serve."
          />
          <TestimonialCarousel />
        </div>
      </section>
    </main>
  );
}
