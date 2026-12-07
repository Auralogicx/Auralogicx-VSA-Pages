import { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { getClients } from '../utils/storage';
import { defaultSectors } from '../data/mockData';
import './Clients.css';

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [selectedSector, setSelectedSector] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setClients(getClients(true));
  }, []);

  const filteredClients = clients.filter((c) => {
    const matchesSector =
      selectedSector === 'all' ||
      (c.sector && c.sector.toLowerCase().includes(selectedSector.toLowerCase()));
    const matchesSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.sector && c.sector.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSector && matchesSearch;
  });

  return (
    <div className="page-clients">
      {/* 1. Header */}
      <section className="clients-header">
        <div className="container text-center">
          <span className="badge badge--accent mb-2">Our Partnerships</span>
          <h1 className="clients-header__title">Industry Leaders We Serve</h1>
          <p className="clients-header__subtitle">
            Partnering with premier semiconductor fabs, tech campuses, multi-specialty hospitals, and industrial power plants.
          </p>

          {/* Search Bar */}
          <div className="clients-search-box">
            <input
              type="text"
              placeholder="Search partner by company name or sector..."
              className="form-input clients-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Sector Filter Pills */}
          <div className="clients-filter-pills">
            {defaultSectors.map((sec) => (
              <button
                key={sec.id}
                className={`filter-pill ${selectedSector === sec.id ? 'filter-pill--active' : ''}`}
                onClick={() => setSelectedSector(sec.id)}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Clients Grid */}
      <section className="section" id="clients-grid-section">
        <div className="container">
          {filteredClients.length === 0 ? (
            <div className="text-center py-5">
              <p className="clients-empty">No partners found matching your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-4 clients-grid">
              {filteredClients.map((client, idx) => (
                <ScrollReveal key={client.id} delay={idx * 0.05}>
                  <div className="card client-card">
                    {client.logo ? (
                      <img src={client.logo} alt={client.name} className="client-card__logo" />
                    ) : (
                      <div className="client-card__avatar">{client.name.charAt(0)}</div>
                    )}
                    <h4 className="client-card__name">{client.name}</h4>
                    <span className="client-card__sector">{client.sector || 'Enterprise'}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
