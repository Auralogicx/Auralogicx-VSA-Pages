# 📋 Step-by-Step Template Customization Guide

Use this checklist to adapt this starter template for a new client or project in **under 15 minutes**.

---

## ⏱️ Quick Setup Checklist

### Step 1: Clone or Copy Template
Copy the `website-template` folder into your new project directory:
```bash
cp -r website-template my-new-client-website
cd my-new-client-website
npm install
```

---

### Step 2: Configure Site Identity (`src/config/siteConfig.js`)
Open `src/config/siteConfig.js` and modify:
1. **Brand Names & Tagline**:
   ```javascript
   brandName: 'QuantumBuild',
   legalName: 'QuantumBuild Construction & Engineering LLC',
   tagline: 'Precision Civil & Structural Engineering',
   ```
2. **Contact Info**: Update email, phone, office address, and Google Maps embed URL.
3. **Social Links**: Replace with client LinkedIn, Twitter, YouTube URLs.
4. **Hero Stats**: Adjust the 4 key metrics displayed in the hero section.

---

### Step 3: Customize Theme Colors & Fonts (`src/styles/index.css`)
To change the site's entire color palette, simply edit the CSS variables in `src/styles/index.css`:
```css
:root {
  /* Change brand primary color */
  --primary-color: #0284c7;        /* Sky Blue */
  --primary-hover: #0369a1;
  --primary-gradient: linear-gradient(135deg, #0284c7 0%, #075985 100%);
  --primary-glow: rgba(2, 132, 199, 0.35);

  /* Change accent color */
  --accent-color: #10b981;         /* Emerald Green */
}
```

---

### Step 4: Update Mock Content (`src/data/mockData.js`)
Edit default business services, projects, and testimonials in `src/data/mockData.js`:
- **`defaultServices`**: Titles, short descriptions, categories, capabilities checklist, and deliverables.
- **`defaultProjects`**: Case studies, clients, years, scopes, and key highlights.
- **`defaultCompanyProfile`**: Company founding history, vision, mission, and regulatory accreditations.

---

### Step 5: Replace Branding Assets (`public/`)
1. Replace `public/favicon.svg` with the client's vector logo or icon.
2. Place client partner logos or case study photos in `public/clients/` and `public/projects/`.

---

### Step 6: Test & Build
Run the local dev server to preview changes:
```bash
npm run dev
```

When ready, build the production bundle:
```bash
npm run build
```
Upload the contents of the `dist/` directory to your web hosting provider (Netlify, Vercel, cPanel, IIS, etc.).
