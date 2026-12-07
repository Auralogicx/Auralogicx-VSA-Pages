import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getTestimonials } from '../utils/storage';
import ScrollReveal from './ScrollReveal';

export default function TestimonialCarousel() {
  const [testimonials, setTestimonials] = useState([]);
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTestimonials(getTestimonials(true));
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, [testimonials.length]);

  if (testimonials.length === 0) return null;

  const goTo = (idx) => {
    setCurrent(idx);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % testimonials.length);
    }, 5000);
  };

  const t = testimonials[current];

  return (
    <ScrollReveal>
      <div className="testimonial-carousel" id="testimonials">
        <div className="testimonial-carousel__quote-mark">"</div>
        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            className="testimonial-carousel__slide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <p className="testimonial-carousel__text">"{t.quote}"</p>
            <div className="testimonial-carousel__author">
              <div className="testimonial-carousel__avatar">
                {t.clientName.charAt(0)}
              </div>
              <div>
                <div className="testimonial-carousel__name">{t.clientName}</div>
                <div className="testimonial-carousel__role">
                  {t.role}, {t.company}
                </div>
              </div>
            </div>
            {t.rating && (
              <div className="testimonial-carousel__stars">
                {Array.from({ length: t.rating }, (_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {testimonials.length > 1 && (
          <div className="testimonial-carousel__dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonial-carousel__dot ${i === current ? 'testimonial-carousel__dot--active' : ''}`}
                onClick={() => goTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </ScrollReveal>
  );
}
