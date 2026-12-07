# 🚀 Modern Corporate & Enterprise Website Template

A production-ready, ultra-fast, and modular website boilerplate built with **React 19**, **Vite 8**, **React Router v7**, **Motion 13**, and a token-driven **Vanilla CSS Design System**. Includes a built-in **CMS / Admin Portal** for easy client content management without requiring an external backend.

---

## 🌟 Key Highlights & Features

- ⚡ **Cutting-Edge Tech Stack**: React 19 + Vite 8 for blazing fast builds and instant HMR.
- 🎨 **Tokenized Design System**: Easily re-theme fonts, primary/accent colors, gradients, elevation shadows, and border radii in one CSS file (`src/styles/index.css`).
- ⚙️ **Central Configuration**: Configure company branding, navigation, contact details, social links, and CTAs inside `src/config/siteConfig.js`.
- 📱 **Fully Responsive & Fluid**: Desktop, tablet, and mobile optimized with smooth animated drawer menus.
- 💫 **Motion Animations**: Scroll reveal transitions, active navigation pill indicators, modal dialogs, and auto-playing testimonial carousels.
- 💼 **Built-In CMS / Admin Portal**: Complete client-side management (`/admin`) for testimonials, client directory, and company profile with `localStorage` persistence.
- 🌐 **Production Server Configs**: Pre-configured `.htaccess` (Apache) and `web.config` (IIS / Windows Server) for seamless Single-Page App (SPA) routing.

---

## 📁 Project Structure

```text
website-template/
├── public/
│   ├── .htaccess             # Apache SPA rewrite rules
│   ├── web.config            # Windows IIS SPA rewrite rules
│   └── favicon.svg           # Scalable vector logo/favicon
├── src/
│   ├── config/
│   │   └── siteConfig.js     # Single config for brand, contacts, navigation & CTAs
│   ├── data/
│   │   └── mockData.js       # Default services, projects, testimonials & clients
│   ├── utils/
│   │   └── storage.js        # LocalStorage CMS CRUD operations & auth helpers
│   ├── styles/
│   │   └── index.css         # Design tokens, variables, typography, and utility classes
│   ├── components/
│   │   ├── Navbar.jsx        # Glassmorphic header with animated mobile drawer
│   │   ├── Footer.jsx        # Enterprise footer with dynamic copyright year
│   │   ├── HeroSection.jsx   # High-conversion hero with metrics counter grid
│   │   ├── SectionHeading.jsx# Reusable section title with pill badges
│   │   ├── ScrollReveal.jsx  # Viewport intersection animation wrapper
│   │   ├── ServiceCard.jsx   # Interactive service cards
│   │   ├── CapabilityModal.jsx# Service detail dialog modal
│   │   ├── TestimonialCarousel.jsx # Reviews carousel with auto-play
│   │   ├── ClientLogoStrip.jsx# Client logo showcase strip
│   │   └── ContactForm.jsx   # Form validation & submission state
│   ├── pages/
│   │   ├── Home.jsx          # Landing page with all feature showcases
│   │   ├── About.jsx         # Mission, vision, core values, milestones timeline
│   │   ├── Services.jsx      # Categorized services with interactive modals
│   │   ├── Projects.jsx      # Portfolio case studies with category filtering
│   │   ├── Clients.jsx       # Client directory with search and sector filters
│   │   ├── Contact.jsx       # Inquiries form, office cards, Google Maps embed
│   │   ├── NotFound.jsx      # 404 fallback page
│   │   └── admin/            # CMS Portal
│   │       ├── AdminLayout.jsx
│   │       ├── AdminLogin.jsx
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminTestimonials.jsx
│   │       ├── AdminClients.jsx
│   │       ├── AdminCompanyProfile.jsx
│   │       └── Admin.css
│   ├── App.jsx               # Router, layouts, and scroll restoration
│   └── main.jsx              # React 19 entry point
├── package.json
├── vite.config.js
├── ARCHITECTURE.md           # Comprehensive technical architecture & deployment guide
├── TEMPLATE_GUIDE.md         # 15-minute quickstart guide to clone for new clients
└── README.md
```

---

## 🛠️ Quick Start & Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

### 3. Build for Production
```bash
npm run build
```
The optimized static output bundle will be generated in `dist/`.

---

## 🔐 Admin CMS Portal Credentials

- **URL**: `http://localhost:3000/admin/login`
- **Default Password**: `admin` *(configurable in `src/config/siteConfig.js`)*

---

## 📚 Detailed Documentation

- 🏛️ **[ARCHITECTURE.md](./ARCHITECTURE.md)**: In-depth technical guide covering architecture layers, design tokens, data persistence, and web server deployments.
- ⚡ **[TEMPLATE_GUIDE.md](./TEMPLATE_GUIDE.md)**: Step-by-step checklist to re-brand and launch a new website in minutes.
