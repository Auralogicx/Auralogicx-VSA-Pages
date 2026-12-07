import { defaultCompanyProfile, defaultTestimonials, defaultClients, defaultProjects, defaultServices } from '../data/mockData';
import { siteConfig } from '../config/siteConfig';

const DATA_VERSION = 1;

const KEYS = {
  TESTIMONIALS: 'app_testimonials',
  CLIENTS: 'app_clients',
  PROJECTS: 'app_projects',
  SERVICES: 'app_services',
  COMPANY_PROFILE: 'app_company_profile',
  ADMIN_AUTH: 'app_admin_auth',
  DATA_VERSION: 'app_data_version',
};

// Data migration logic for schema updates
(function migrateData() {
  try {
    const storedVersion = parseInt(localStorage.getItem(KEYS.DATA_VERSION) || '0', 10);
    if (storedVersion < DATA_VERSION) {
      localStorage.setItem(KEYS.DATA_VERSION, DATA_VERSION.toString());
    }
  } catch (err) {
    console.warn('LocalStorage unavailable:', err);
  }
})();

// Generic Storage Get/Set
function getItem(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
    return fallback;
  } catch {
    return fallback;
  }
}

function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
}

// ---------------- Testimonials CRUD ----------------
export function getTestimonials(publishedOnly = false) {
  const data = getItem(KEYS.TESTIMONIALS, defaultTestimonials);
  const sorted = [...data].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  return publishedOnly ? sorted.filter(t => t.published !== false) : sorted;
}

export function saveTestimonials(testimonials) {
  setItem(KEYS.TESTIMONIALS, testimonials);
}

export function addTestimonial(testimonial) {
  const current = getTestimonials();
  const newItem = {
    ...testimonial,
    id: Date.now().toString(),
    displayOrder: current.length + 1,
    published: testimonial.published ?? true
  };
  saveTestimonials([...current, newItem]);
  return newItem;
}

export function updateTestimonial(id, updates) {
  const current = getTestimonials();
  const updated = current.map(t => (t.id === id ? { ...t, ...updates } : t));
  saveTestimonials(updated);
}

export function deleteTestimonial(id) {
  const current = getTestimonials();
  saveTestimonials(current.filter(t => t.id !== id));
}

// ---------------- Clients / Partners CRUD ----------------
export function getClients(publishedOnly = false) {
  const data = getItem(KEYS.CLIENTS, defaultClients);
  const sorted = [...data].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
  return publishedOnly ? sorted.filter(c => c.published !== false) : sorted;
}

export function saveClients(clients) {
  setItem(KEYS.CLIENTS, clients);
}

export function addClient(client) {
  const current = getClients();
  const newItem = {
    ...client,
    id: Date.now().toString(),
    displayOrder: current.length + 1,
    published: client.published ?? true
  };
  saveClients([...current, newItem]);
  return newItem;
}

export function updateClient(id, updates) {
  const current = getClients();
  const updated = current.map(c => (c.id === id ? { ...c, ...updates } : c));
  saveClients(updated);
}

export function deleteClient(id) {
  const current = getClients();
  saveClients(current.filter(c => c.id !== id));
}

// ---------------- Projects / Portfolio CRUD ----------------
export function getProjects() {
  return getItem(KEYS.PROJECTS, defaultProjects);
}

export function saveProjects(projects) {
  setItem(KEYS.PROJECTS, projects);
}

// ---------------- Services CRUD ----------------
export function getServices() {
  return getItem(KEYS.SERVICES, defaultServices);
}

export function saveServices(services) {
  setItem(KEYS.SERVICES, services);
}

// ---------------- Company Profile ----------------
export function getCompanyProfile() {
  return getItem(KEYS.COMPANY_PROFILE, defaultCompanyProfile);
}

export function saveCompanyProfile(profile) {
  setItem(KEYS.COMPANY_PROFILE, profile);
}

// ---------------- Admin Authentication ----------------
export function adminLogin(password) {
  const expectedPassword = siteConfig.admin?.defaultPassword || 'admin';
  if (password === expectedPassword) {
    sessionStorage.setItem(KEYS.ADMIN_AUTH, 'true');
    return true;
  }
  return false;
}

export function isAdminAuthenticated() {
  return sessionStorage.getItem(KEYS.ADMIN_AUTH) === 'true';
}

export function adminLogout() {
  sessionStorage.removeItem(KEYS.ADMIN_AUTH);
}

// ---------------- Reset Data to Factory Defaults ----------------
export function resetFactoryDefaults() {
  localStorage.removeItem(KEYS.TESTIMONIALS);
  localStorage.removeItem(KEYS.CLIENTS);
  localStorage.removeItem(KEYS.PROJECTS);
  localStorage.removeItem(KEYS.SERVICES);
  localStorage.removeItem(KEYS.COMPANY_PROFILE);
}
