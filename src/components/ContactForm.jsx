import { useState } from 'react';
import { motion } from 'motion/react';

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would POST to a backend
    console.log('Contact form submitted:', form);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', phone: '', company: '', message: '' });
    }, 4000);
  };

  if (submitted) {
    return (
      <motion.div
        className="contact-form__success"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="contact-form__success-icon">✓</div>
        <h3>Thank You!</h3>
        <p>Your enquiry has been submitted. We'll get back to you shortly.</p>
      </motion.div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
      <div className="grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="cf-name">Full Name *</label>
          <input
            type="text"
            id="cf-name"
            name="name"
            className="form-input"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="cf-email">Email Address *</label>
          <input
            type="email"
            id="cf-email"
            name="email"
            className="form-input"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="you@company.com"
          />
        </div>
      </div>
      <div className="grid-2">
        <div className="form-group">
          <label className="form-label" htmlFor="cf-phone">Phone Number</label>
          <input
            type="tel"
            id="cf-phone"
            name="phone"
            className="form-input"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91-XXXXX XXXXX"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="cf-company">Company Name</label>
          <input
            type="text"
            id="cf-company"
            name="company"
            className="form-input"
            value={form.company}
            onChange={handleChange}
            placeholder="Your company"
          />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label" htmlFor="cf-message">Your Message *</label>
        <textarea
          id="cf-message"
          name="message"
          className="form-textarea"
          value={form.message}
          onChange={handleChange}
          required
          placeholder="Tell us about your project requirements..."
          rows={5}
        />
      </div>
      <motion.button
        type="submit"
        className="btn btn--primary btn--large"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        id="contact-submit"
      >
        Send Enquiry
      </motion.button>
    </form>
  );
}
