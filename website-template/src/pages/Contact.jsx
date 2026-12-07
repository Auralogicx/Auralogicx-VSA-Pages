import SectionHeading from '../components/SectionHeading';
import ScrollReveal from '../components/ScrollReveal';
import ContactForm from '../components/ContactForm';
import { siteConfig } from '../config/siteConfig';
import './Contact.css';

export default function Contact() {
  return (
    <div className="page-contact">
      {/* 1. Header */}
      <section className="contact-header">
        <div className="container text-center">
          <span className="badge badge--accent mb-2">Get in Touch</span>
          <h1 className="contact-header__title">Let’s Discuss Your Engineering Requirements</h1>
          <p className="contact-header__subtitle">
            Whether you are planning a high-voltage substation commissioning, panel fabrication, or statutory load sanctioning, our team is ready to assist.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Section */}
      <section className="section" id="contact-main">
        <div className="container">
          <div className="contact-grid">
            {/* Left Col: Contact Information Cards */}
            <ScrollReveal direction="left">
              <div className="contact-info-column">
                <div className="card contact-info-card">
                  <div className="contact-icon-box">📍</div>
                  <h4 className="contact-info-title">Corporate Headquarters</h4>
                  <p className="contact-info-text">
                    {siteConfig.contact.address.line1}<br />
                    {siteConfig.contact.address.city}, {siteConfig.contact.address.state} {siteConfig.contact.address.postalCode}<br />
                    {siteConfig.contact.address.country}
                  </p>
                </div>

                <div className="card contact-info-card">
                  <div className="contact-icon-box">📞</div>
                  <h4 className="contact-info-title">Direct Telephone</h4>
                  <p className="contact-info-text">
                    Primary: <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a><br />
                    Support: <a href={`tel:${siteConfig.contact.alternatePhone}`}>{siteConfig.contact.alternatePhone}</a>
                  </p>
                </div>

                <div className="card contact-info-card">
                  <div className="contact-icon-box">✉️</div>
                  <h4 className="contact-info-title">Email Inquiries</h4>
                  <p className="contact-info-text">
                    Sales: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a><br />
                    Support: <a href={`mailto:${siteConfig.contact.supportEmail}`}>{siteConfig.contact.supportEmail}</a>
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Col: Interactive Contact Form */}
            <ScrollReveal direction="right">
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Google Maps Embed Placeholder */}
      <section className="contact-map-section">
        <div className="container">
          <div className="contact-map-wrapper card">
            <iframe
              title="Office Location Map"
              src={siteConfig.contact.googleMapsEmbedUrl}
              width="100%"
              height="380"
              style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
