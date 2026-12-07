import { useState, useEffect } from 'react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { getProjects } from '../utils/storage';
import './Projects.css';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="page-projects">
      {/* 1. Header */}
      <section className="projects-header">
        <div className="container text-center">
          <span className="badge badge--accent mb-2">Portfolio & Case Studies</span>
          <h1 className="projects-header__title">Featured Project Deliveries</h1>
          <p className="projects-header__subtitle">
            Take a look at our turnkey high-voltage substations, multi-tenant commercial parks, hospital isolated grids, and automation installations.
          </p>

          {/* Filter Tabs */}
          <div className="projects-filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${activeCategory === cat ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Projects List */}
      <section className="section" id="projects-list-section">
        <div className="container">
          <div className="grid grid-2 projects-grid">
            {filteredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.1}>
                <div className="card project-card">
                  <div className="project-card__header">
                    <span className="badge badge--accent">{project.sector}</span>
                    <span className="project-card__year">{project.year}</span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__client">Client: <strong>{project.client}</strong> • {project.location}</p>
                  
                  <div className="project-card__scope">
                    <p>{project.scope}</p>
                  </div>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="project-card__highlights">
                      <h5 className="highlights-heading">Key Project Outcomes:</h5>
                      <ul className="highlights-list">
                        {project.highlights.map((h, i) => (
                          <li key={i}>✓ {h}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
