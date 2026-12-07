import { motion } from 'motion/react';
import ScrollReveal from './ScrollReveal';

export default function PillarCard({ pillar, index }) {
  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        className="card pillar-card"
        whileHover={{ y: -6, boxShadow: '0 16px 48px rgba(0, 104, 173, 0.12)' }}
        transition={{ duration: 0.25 }}
      >
        <div className="pillar-card__icon">{pillar.icon}</div>
        <h3 className="pillar-card__title">{pillar.title}</h3>
        <p className="pillar-card__desc">{pillar.description}</p>
      </motion.div>
    </ScrollReveal>
  );
}
