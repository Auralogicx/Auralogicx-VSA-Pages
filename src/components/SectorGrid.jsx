import { motion } from 'motion/react';
import ScrollReveal from './ScrollReveal';
import { sectors } from '../data/sectors';

export default function SectorGrid() {
  return (
    <div className="grid-4">
      {sectors.map((sector, i) => (
        <ScrollReveal key={sector.id} delay={i * 0.06}>
          <motion.div
            className="sector-item"
            whileHover={{ y: -4, boxShadow: '0 12px 36px rgba(0, 104, 173, 0.1)' }}
          >
            <span className="sector-item__icon">{sector.icon}</span>
            <span className="sector-item__name">{sector.name}</span>
          </motion.div>
        </ScrollReveal>
      ))}
    </div>
  );
}
