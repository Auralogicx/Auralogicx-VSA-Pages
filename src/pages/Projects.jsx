import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import { capabilities } from '../data/services';
import './Projects.css';

export default function Projects() {
  const [lightbox, setLightbox] = useState(null); // { capIndex, imgIndex }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (lightbox) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);

  // Only show capabilities that have project images
  const projects = capabilities.filter(c => c.images && c.images.length > 0);

  const openLightbox = (capIndex, imgIndex = 0) => {
    setLightbox({ capIndex, imgIndex });
  };

  const closeLightbox = () => setLightbox(null);

  const navImage = (dir) => {
    if (!lightbox) return;
    const cap = projects[lightbox.capIndex];
    const total = cap.images.length;
    const next = (lightbox.imgIndex + dir + total) % total;
    setLightbox({ ...lightbox, imgIndex: next });
  };

  return (
    <main>
      {/* Hero */}
      <section className="projects-hero">
        <div className="container">
          <motion.div
            className="projects-hero__content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-badge">Our Projects</span>
            <h1>Portfolio of Excellence</h1>
            <div className="accent-line" />
            <p>
              Explore our completed projects — from fire station electrical systems
              and transformer installations to precision control panels and cable management.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section" id="project-gallery">
        <div className="container">
          <SectionHeading
            badge="Gallery"
            title="Project Showcase"
            subtitle="Click any project to view the full photo gallery."
          />
          <div className="project-gallery">
            {projects.map((cap, capIdx) => (
              <ScrollReveal key={cap.id} delay={capIdx * 0.05}>
                <motion.div
                  className="project-card"
                  whileHover={{ y: -4 }}
                  onClick={() => openLightbox(capIdx)}
                >
                  <div className="project-card__image">
                    <img src={cap.images[0]} alt={cap.title} />
                  </div>
                  <div className="project-card__body">
                    <div className="project-card__title">{cap.title}</div>
                    <div className="project-card__desc">{cap.description}</div>
                    <div className="project-card__photo-count">
                      📸 {cap.images.length} photo{cap.images.length > 1 ? 's' : ''}
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="project-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="project-lightbox__inner"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="project-lightbox__header">
                <h3>
                  <span>{projects[lightbox.capIndex].icon}</span>
                  {projects[lightbox.capIndex].title}
                </h3>
                <button className="project-lightbox__close" onClick={closeLightbox}>✕</button>
              </div>

              <div className="project-lightbox__main-img">
                <motion.img
                  key={lightbox.imgIndex}
                  src={projects[lightbox.capIndex].images[lightbox.imgIndex]}
                  alt={`${projects[lightbox.capIndex].title} - Photo ${lightbox.imgIndex + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />
              </div>

              {projects[lightbox.capIndex].images.length > 1 && (
                <>
                  <div className="project-lightbox__nav">
                    <button className="project-lightbox__nav-btn" onClick={() => navImage(-1)}>←</button>
                    <span className="project-lightbox__counter">
                      {lightbox.imgIndex + 1} / {projects[lightbox.capIndex].images.length}
                    </span>
                    <button className="project-lightbox__nav-btn" onClick={() => navImage(1)}>→</button>
                  </div>
                  <div className="project-lightbox__thumbs">
                    {projects[lightbox.capIndex].images.map((img, i) => (
                      <button
                        key={i}
                        className={`project-lightbox__thumb ${i === lightbox.imgIndex ? 'project-lightbox__thumb--active' : ''}`}
                        onClick={() => setLightbox({ ...lightbox, imgIndex: i })}
                      >
                        <img src={img} alt={`Thumb ${i + 1}`} />
                      </button>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
