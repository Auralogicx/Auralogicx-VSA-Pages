import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './CapabilityModal.css';

export default function CapabilityModal({ isOpen, onClose, data }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen || !data) return null;

  return (
    <AnimatePresence>
      <div className="modal-backdrop" onClick={onClose}>
        <motion.div
          className="modal-container"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
        >
          <div className="modal-header">
            <div className="modal-header-info">
              {data.badge && <span className="badge badge--accent mb-2">{data.badge}</span>}
              <h2 className="modal-title">{data.title}</h2>
            </div>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              ✕
            </button>
          </div>

          <div className="modal-body">
            <p className="modal-lead">{data.fullDescription || data.shortDesc}</p>

            {data.capabilities && data.capabilities.length > 0 && (
              <div className="modal-section">
                <h4 className="modal-section-title">Core Capabilities & Scope</h4>
                <ul className="modal-list">
                  {data.capabilities.map((cap, i) => (
                    <li key={i} className="modal-list-item">
                      <span className="modal-check">✓</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.deliverables && data.deliverables.length > 0 && (
              <div className="modal-section">
                <h4 className="modal-section-title">Key Deliverables & Documentation</h4>
                <div className="modal-tags">
                  {data.deliverables.map((del, i) => (
                    <span key={i} className="modal-tag">
                      📁 {del}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button className="btn btn--outline" onClick={onClose}>
              Close Window
            </button>
            <a href="/contact" className="btn btn--primary">
              Request Project Proposal
            </a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
