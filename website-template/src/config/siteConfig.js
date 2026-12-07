/**
 * ==============================================================================
 * Site Configuration File
 * ==============================================================================
 * This single configuration file controls global site settings, branding,
 * navigation, contacts, social channels, and key call-to-actions.
 * Customize this to quickly re-skin and repurpose this template for any brand.
 */

export const siteConfig = {
  // Brand Identity
  brandName: 'ApexCorp',
  legalName: 'Apex Innovations & Solutions Pvt. Ltd.',
  tagline: 'Engineering the Future of Scalable Infrastructure',
  slogan: 'Precision • Performance • Trust',
  yearEstablished: 2018,
  
  // Logos & Icons
  logo: {
    type: 'text', // 'text' or 'image'
    text: 'ApexCorp',
    accentText: 'Solutions',
    imageSrc: '/favicon.svg', // Path to brand logo in public/
    badge: 'Enterprise',
  },

  // Contact Details
  contact: {
    email: 'contact@apexcorp-solutions.com',
    supportEmail: 'support@apexcorp-solutions.com',
    phone: '+1 (800) 555-0199',
    alternatePhone: '+1 (800) 555-0200',
    address: {
      line1: '100 Innovation Boulevard, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94105',
      country: 'USA'
    },
    googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086488349586!2d-122.39997198468205!3d37.78802207975734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085807d9f7a77d3%3A0x280e5e0d463b7e7!2sSan+Francisco%2C+CA!5e0!3m2!1sen!2sus!4v1565246738927!5m2!1sen!2sus'
  },

  // Main Navigation Links
  navLinks: [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/projects', label: 'Projects' },
    { to: '/clients', label: 'Clients' },
    { to: '/contact', label: 'Contact' },
  ],

  // Header Call-to-action
  cta: {
    label: 'Get a Quote',
    link: '/contact'
  },

  // Hero Quick Metrics
  heroStats: [
    { value: '12+', label: 'Years of Excellence' },
    { value: '350+', label: 'Projects Delivered' },
    { value: '99.8%', label: 'On-Time Delivery' },
    { value: '100%', label: 'Safety & Compliance' }
  ],

  // Social Links
  socials: [
    { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
    { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
    { name: 'GitHub', url: 'https://github.com', icon: 'github' },
    { name: 'YouTube', url: 'https://youtube.com', icon: 'youtube' },
  ],

  // Admin Portal Configuration
  admin: {
    defaultPassword: 'admin',
    portalTitle: 'Apex CMS Management',
  }
};
