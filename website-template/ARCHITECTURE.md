# 🏛️ Architecture & Technical Blueprint

This document explains the technical stack, architectural patterns, directory structure, data layer, styling system, and deployment blueprints for this corporate website template.

---

## 1. Technical Stack Overview

| Category | Technology | Version | Justification |
| :--- | :--- | :--- | :--- |
| **Core Framework** | React | 19.x | Modern functional components with Concurrent React, Actions, and seamless DOM rendering. |
| **Build Tool & Bundler** | Vite | 8.x | Sub-millisecond HMR during development and optimized Rollup tree-shaken production bundles. |
| **Client-Side Routing** | React Router DOM | 7.x | Declarative, nested routing with automatic scroll restoration and layout hierarchies. |
| **Animations & Transitions** | Motion (`motion/react`) | 13.x | Lightweight, hardware-accelerated declarative animations for enter transitions, drawers, and modal dialogs. |
| **Styling & Design System** | Token-Driven Vanilla CSS | CSS3 | Maximum CSS-in-CSS performance, zero runtime overhead, CSS custom property theming, and full design freedom. |
| **State & CMS Persistence** | Browser `localStorage` / `sessionStorage` | Native Web API | Serverless content management allowing non-technical editors to update testimonials, clients, and company details without needing a dedicated SQL/NoSQL backend. |

---

## 2. Architectural Layers

The codebase is organized into four clean, decoupled architectural layers:

```mermaid
graph TD
    A[Configuration Layer: siteConfig.js] --> B[Presentation Layer: Pages & Components]
    C[Mock Data & Storage Layer: mockData.js & storage.js] --> B
    D[Design System Layer: index.css tokens] --> B
    B --> E[Router & Layout Layer: App.jsx]
    E --> F[Client Browser / Viewport]
    G[Admin CMS Portal: /admin] --> C
```

### 1. Configuration Layer (`src/config/siteConfig.js`)
- Central source of truth for global metadata (brand name, legal company title, tagline, year established).
- Direct contact info (address, phone numbers, email addresses, Google Maps iframe URL).
- Main navigation array, header CTA buttons, and social channels.

### 2. Mock Data & Storage Layer (`src/data/mockData.js` & `src/utils/storage.js`)
- **Default Seed Data**: Contains structured datasets for services, projects/portfolio, testimonials, clients, and company pillars.
- **LocalStorage Abstraction**: `storage.js` provides atomic CRUD functions (`getTestimonials`, `addTestimonial`, `updateTestimonial`, `deleteTestimonial`, `getClients`, `saveCompanyProfile`).
- **Data Migration**: Automatically reconciles versioning schemas (`DATA_VERSION`) to ensure client caches receive new data without breaking.

### 3. Styling & Design Tokens (`src/styles/index.css`)
- Centralized CSS Custom Properties defined under `:root`:
  - **Colors**: `--primary-color`, `--primary-gradient`, `--accent-color`, `--bg-page`, `--bg-surface`, `--bg-dark`, `--text-main`, `--text-muted`.
  - **Typography**: Space Grotesk / Plus Jakarta Sans for headings, Inter for clean body copy.
  - **Elevations & Radii**: `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-glow`, `--radius-md`, `--radius-lg`, `--radius-pill`.
  - **Responsive Grid**: `.grid`, `.grid-2`, `.grid-3`, `.grid-4` with built-in responsive media queries.

### 4. Router & Layout Architecture (`src/App.jsx`)
- **ScrollRestoration (`<ScrollToTop />`)**: Listens to React Router location changes and restores the window scroll position to `(0, 0)`.
- **Public Layout (`<PublicLayout />`)**: Wraps all consumer-facing pages with `<Navbar />` and `<Footer />`.
- **Admin Layout (`<AdminLayout />`)**: Provides an isolated sidebar navigation shell protected by authentication checks (`isAdminAuthenticated()`).

---

## 3. Component Hierarchy & Patterns

### 1. Reusable Core Components
- **`Navbar.jsx`**:
  - Automatically switches from a transparent navbar to a backdrop-blurred solid bar upon scrolling 40px down.
  - Uses `AnimatePresence` and `motion.div` to power the slide-in mobile navigation drawer.
- **`HeroSection.jsx`**:
  - Displays high-conversion badge, headline, and subtext with staggered entrance animations.
  - Features a responsive 4-column metrics counter strip.
- **`ScrollReveal.jsx`**:
  - Reusable motion wrapper using `whileInView` and `viewport={{ once: true }}` for smooth, hardware-accelerated fade-up animations.
- **`ServiceCard.jsx` & `CapabilityModal.jsx`**:
  - Displays service summary cards and opens a details modal with full capabilities, scope, and deliverables without navigating away.
- **`TestimonialCarousel.jsx`**:
  - Interactive carousel supporting auto-play timer (6s), hover pause, direct dot navigation, and next/prev controls.
- **`ContactForm.jsx`**:
  - Controlled inputs, dynamic subject selector, and visual submission feedback.

---

## 4. Production Deployment Blueprints

### 1. Static Hosting (Vercel / Netlify / Cloudflare Pages)
Add a redirect configuration for client-side routing.

**For Netlify** (`public/_redirects`):
```text
/*    /index.html   200
```

**For Vercel** (`vercel.json`):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### 2. Traditional Linux / Apache / cPanel Hosting
The included `public/.htaccess` automatically rewrites all non-file requests to `/index.html`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```

### 3. Windows Server / IIS Hosting
The included `public/web.config` ensures IIS forwards routing requests to `index.html`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="React SPA Routing" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/index.html" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>
</configuration>
```

### 4. Nginx Server Configuration
```nginx
server {
    listen 80;
    server_name example.com www.example.com;
    root /var/www/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml image/svg+xml;
}
```

---

## 5. Security & Best Practices

- **Zero-Dependency Core**: Only utilizes trusted libraries (`react`, `react-router-dom`, `motion`, `vite`).
- **Sanitized Client Storage**: JSON parse safeguards protect against corrupted `localStorage` payloads.
- **Accessible HTML5**: All buttons, links, and forms include appropriate `aria-label`, semantic elements, and keyboard navigability.
