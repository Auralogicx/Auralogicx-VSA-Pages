import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function CapabilityModal({ capability, onClose }) {
  const [activeImg, setActiveImg] = useState(0);

  if (!capability) return null;

  const images = capability.images || [];

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content capability-modal"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="capability-modal__header">
            <span className="capability-modal__icon">{capability.icon}</span>
            <div>
              <h3 className="capability-modal__title">{capability.title}</h3>
              <span className="badge badge--blue">Technical Capability</span>
            </div>
            <button
              className="capability-modal__close"
              onClick={onClose}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          <div className="capability-modal__body">
            <p>{capability.description}</p>

            {images.length > 0 && (
              <div className="capability-modal__gallery">
                <div className="capability-modal__main-image">
                  <motion.img
                    key={activeImg}
                    src={images[activeImg]}
                    alt={`${capability.title} - Photo ${activeImg + 1}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                {images.length > 1 && (
                  <div className="capability-modal__thumbs">
                    {images.map((img, i) => (
                      <button
                        key={i}
                        className={`capability-modal__thumb ${i === activeImg ? 'capability-modal__thumb--active' : ''}`}
                        onClick={() => setActiveImg(i)}
                      >
                        <img src={img} alt={`Thumbnail ${i + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="capability-modal__footer">
            <a href="/contact" className="btn btn--primary">
              Enquire About This Service
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
