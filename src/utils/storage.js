import { defaultCompanyProfile, defaultTestimonials, defaultClients } from '../data/defaultContent';

// Bump this version when default data changes to force a refresh
const DATA_VERSION = 2;

const KEYS = {
  TESTIMONIALS: 'vsa_testimonials',
  CLIENTS: 'vsa_clients',
  COMPANY_PROFILE: 'vsa_company_profile',
  ADMIN_AUTH: 'vsa_admin_auth',
  DATA_VERSION: 'vsa_data_version',
};

// Check and reset stale data on load
(function migrateData() {
  const storedVersion = parseInt(localStorage.getItem(KEYS.DATA_VERSION) || '0', 10);
  if (storedVersion < DATA_VERSION) {
    localStorage.removeItem(KEYS.CLIENTS);
    localStorage.removeItem(KEYS.TESTIMONIALS);
    localStorage.setItem(KEYS.DATA_VERSION, DATA_VERSION.toString());
  }
})();

// ---- Generic helpers ----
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
  localStorage.setItem(key, JSON.stringify(value));
}

// ---- Testimonials ----
export function getTestimonials(publishedOnly = false) {
  const data = getItem(KEYS.TESTIMONIALS, defaultTestimonials);
  const sorted = [...data].sort((a, b) => a.displayOrder - b.displayOrder);
  return publishedOnly ? sorted.filter(t => t.published) : sorted;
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
  };
  saveTestimonials([...current, newItem]);
  return newItem;
}

export function updateTestimonial(id, updates) {
  const current = getTestimonials();
  const updated = current.map(t => t.id === id ? { ...t, ...updates } : t);
  saveTestimonials(updated);
}

export function deleteTestimonial(id) {
  const current = getTestimonials();
  saveTestimonials(current.filter(t => t.id !== id));
}

// ---- Clients ----
export function getClients(publishedOnly = false) {
  const data = getItem(KEYS.CLIENTS, defaultClients);
  const sorted = [...data].sort((a, b) => a.displayOrder - b.displayOrder);
  return publishedOnly ? sorted.filter(c => c.published) : sorted;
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
  };
  saveClients([...current, newItem]);
  return newItem;
}

export function updateClient(id, updates) {
  const current = getClients();
  const updated = current.map(c => c.id === id ? { ...c, ...updates } : c);
  saveClients(updated);
}

export function deleteClient(id) {
  const current = getClients();
  saveClients(current.filter(c => c.id !== id));
}

// ---- Company Profile ----
export function getCompanyProfile() {
  return getItem(KEYS.COMPANY_PROFILE, defaultCompanyProfile);
}

export function saveCompanyProfile(profile) {
  setItem(KEYS.COMPANY_PROFILE, profile);
}

// ---- Admin Auth ----
const ADMIN_PASSWORD = 'admin123';

export function adminLogin(password) {
  if (password === ADMIN_PASSWORD) {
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
