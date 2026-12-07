import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './TestimonialCarousel.css';

export default function TestimonialCarousel({ testimonials = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeTestimonials = testimonials.filter((t) => t.published !== false);

  useEffect(() => {
    if (isPaused || activeTestimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeTestimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, activeTestimonials.length]);

  if (!activeTestimonials.length) return null;

  const current = activeTestimonials[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? activeTestimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeTestimonials.length);
  };

  return (
    <div
      className="testimonial-carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="testimonial-card glass-panel">
        <div className="testimonial-quote-icon">“</div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id || currentIndex}
            className="testimonial-content"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
          >
            <div className="testimonial-rating">
              {Array.from({ length: current.rating || 5 }).map((_, i) => (
                <span key={i} className="star">★</span>
              ))}
            </div>

            <blockquote className="testimonial-quote">
              {current.quote}
            </blockquote>

            <div className="testimonial-author-box">
              <div className="testimonial-avatar">
                {current.clientName.charAt(0)}
              </div>
              <div className="testimonial-author-meta">
                <h4 className="testimonial-author-name">{current.clientName}</h4>
                <p className="testimonial-author-role">
                  {current.role} • <span className="company">{current.company}</span>
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation */}
        <div className="testimonial-controls">
          <div className="testimonial-dots">
            {activeTestimonials.map((_, idx) => (
              <button
                key={idx}
                className={`testimonial-dot ${idx === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="testimonial-arrows">
            <button className="carousel-btn" onClick={handlePrev} aria-label="Previous testimonial">
              ←
            </button>
            <button className="carousel-btn" onClick={handleNext} aria-label="Next testimonial">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
