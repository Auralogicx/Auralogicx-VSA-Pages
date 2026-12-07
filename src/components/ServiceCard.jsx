import { motion } from 'motion/react';
import ScrollReveal from './ScrollReveal';

export default function ServiceCard({ service, index, onClick }) {
  return (
    <ScrollReveal delay={index * 0.08}>
      <motion.div
        className="card service-card"
        whileHover={{ y: -6, boxShadow: '0 16px 48px rgba(0, 104, 173, 0.12)' }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        style={{ cursor: onClick ? 'pointer' : 'default' }}
      >
        <div className="service-card__icon">{service.icon}</div>
        <h4 className="service-card__title">{service.title}</h4>
        <p className="service-card__desc">{service.description}</p>
        {onClick && (
          <span className="service-card__arrow">→</span>
        )}
      </motion.div>
    </ScrollReveal>
  );
}
