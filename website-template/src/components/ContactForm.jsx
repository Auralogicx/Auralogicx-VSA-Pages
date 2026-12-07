import { useState } from 'react';
import './ContactForm.css';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', message: 'Transmitting inquiry...' });

    // Simulate submission delay
    setTimeout(() => {
      setStatus({
        state: 'success',
        message: 'Thank you! Your inquiry has been received. Our engineering team will contact you within 24 business hours.'
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: '',
      });
    }, 1000);
  };

  return (
    <form className="contact-form card" onSubmit={handleSubmit}>
      {status.state === 'success' && (
        <div className="contact-alert contact-alert--success">
          <span className="contact-alert-icon">✓</span>
          <p>{status.message}</p>
        </div>
      )}

      <div className="contact-form__grid">
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name *</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="form-input"
            placeholder="e.g. John Doe"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Work Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="form-input"
            placeholder="john@organization.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="contact-form__grid">
        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="form-input"
            placeholder="+1 (555) 000-0000"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="subject">Subject / Project Scope *</label>
          <select
            id="subject"
            name="subject"
            className="form-select"
            value={formData.subject}
            onChange={handleChange}
          >
            <option value="General Inquiry">General Inquiry</option>
            <option value="HT/LT Contracting">HT/LT Contracting & Substation</option>
            <option value="Control Panels & SCADA">Control Panels & Automation</option>
            <option value="Energy & Power Quality Audit">Energy & Power Quality Audit</option>
            <option value="Statutory Sanction & Approvals">Statutory Sanctions & Approvals</option>
            <option value="Annual Maintenance Contract">Annual Maintenance Contract (AMC)</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="message">Project Requirements & Scope Details *</label>
        <textarea
          id="message"
          name="message"
          required
          rows="5"
          className="form-textarea"
          placeholder="Please describe your facility requirements, capacity, project location, and timeline..."
          value={formData.message}
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        disabled={status.state === 'loading'}
        className="btn btn--primary btn--large"
        style={{ width: '100%', marginTop: '0.5rem' }}
      >
        {status.state === 'loading' ? 'Processing...' : 'Submit Inquiry →'}
      </button>
    </form>
  );
}
