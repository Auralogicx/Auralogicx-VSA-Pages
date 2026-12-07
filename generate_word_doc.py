import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=120, bottom=120, left=150, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'''
        <w:tcMar {nsdecls("w")}>
            <w:top w:w="{top}" w:type="dxa"/>
            <w:bottom w:w="{bottom}" w:type="dxa"/>
            <w:left w:w="{left}" w:type="dxa"/>
            <w:right w:w="{right}" w:type="dxa"/>
        </w:tcMar>
    ''')
    tcPr.append(tcMar)

def create_document():
    doc = docx.Document()
    
    # Page Margins
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(0.8)
        section.bottom_margin = Inches(0.8)
        section.left_margin = Inches(0.8)
        section.right_margin = Inches(0.8)

    # Styles & Fonts
    PRIMARY_COLOR = RGBColor(30, 58, 138)    # Deep Navy
    SECONDARY_COLOR = RGBColor(37, 99, 235)  # Royal Blue
    ACCENT_COLOR = RGBColor(217, 119, 6)     # Amber
    DARK_TEXT = RGBColor(15, 23, 42)         # Slate 900
    MUTED_TEXT = RGBColor(100, 116, 139)     # Slate 500

    # Document Header / Title
    title_p = doc.add_paragraph()
    title_p.paragraph_format.space_before = Pt(0)
    title_p.paragraph_format.space_after = Pt(4)
    run_title = title_p.add_run("Corporate Website Template & Architecture Guide")
    run_title.font.name = "Arial"
    run_title.font.size = Pt(22)
    run_title.font.bold = True
    run_title.font.color.rgb = PRIMARY_COLOR

    sub_p = doc.add_paragraph()
    sub_p.paragraph_format.space_after = Pt(16)
    run_sub = sub_p.add_run("Production-Ready Full-Stack Web Architecture, Reusable Starter Template & Customization Guide")
    run_sub.font.name = "Arial"
    run_sub.font.size = Pt(11)
    run_sub.font.italic = True
    run_sub.font.color.rgb = MUTED_TEXT

    # Meta banner table
    meta_table = doc.add_table(rows=1, cols=1)
    meta_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_cell = meta_table.cell(0, 0)
    set_cell_background(meta_cell, "F1F5F9")
    set_cell_margins(meta_cell, top=140, bottom=140, left=180, right=180)
    meta_p = meta_cell.paragraphs[0]
    meta_p.paragraph_format.space_after = Pt(0)
    m_run = meta_p.add_run("📂 Template Location: ")
    m_run.font.bold = True
    m_run.font.size = Pt(9.5)
    meta_p.add_run("D:\\VSA\\website-template\n").font.size = Pt(9.5)
    m2 = meta_p.add_run("⚡ Tech Stack: ")
    m2.font.bold = True
    m2.font.size = Pt(9.5)
    meta_p.add_run("React 19 • Vite 8 • React Router v7 • Motion 13 • Tokenized Design System • LocalStorage CMS").font.size = Pt(9.5)

    doc.add_paragraph().paragraph_format.space_after = Pt(10)

    # 1. Executive Summary
    h1 = doc.add_paragraph()
    h1.paragraph_format.space_before = Pt(14)
    h1.paragraph_format.space_after = Pt(6)
    r_h1 = h1.add_run("1. Executive Summary & Core Concept")
    r_h1.font.name = "Arial"
    r_h1.font.size = Pt(14)
    r_h1.font.bold = True
    r_h1.font.color.rgb = PRIMARY_COLOR

    p_exec = doc.add_paragraph()
    p_exec.paragraph_format.line_spacing = 1.15
    p_exec.paragraph_format.space_after = Pt(8)
    p_exec.add_run(
        "This project provides a robust, reusable website starter template extracted from the D:\\VSA codebase. "
        "It decouples business-specific branding from modern engineering best practices, allowing you to rapidly "
        "spin up scalable, high-performance corporate web applications in less than 15 minutes."
    )

    # Key Features Bullet List
    bullet_items = [
        ("Modular Design System", "All typography, colors, shadows, and radii are tokenized via CSS custom properties in a single master stylesheet."),
        ("Single Source Configuration", "Global branding, contacts, social channels, and navigation items are configured via siteConfig.js."),
        ("Interactive Animation Layer", "Hardware-accelerated scroll reveals, interactive modals, responsive drawers, and carousels using Motion 13."),
        ("Built-In Serverless CMS Portal", "An administrative dashboard at /admin allows non-technical editors to update testimonials, clients, and company details stored in LocalStorage."),
        ("Multi-Host Deployment Ready", "Pre-configured .htaccess (Apache/cPanel) and web.config (Windows IIS) ensure seamless client-side SPA routing.")
    ]
    for title, desc in bullet_items:
        bp = doc.add_paragraph(style='List Bullet')
        bp.paragraph_format.space_after = Pt(4)
        r_b_title = bp.add_run(f"{title}: ")
        r_b_title.font.bold = True
        r_b_title.font.color.rgb = SECONDARY_COLOR
        bp.add_run(desc)

    # 2. Technical Stack
    h2 = doc.add_paragraph()
    h2.paragraph_format.space_before = Pt(16)
    h2.paragraph_format.space_after = Pt(6)
    r_h2 = h2.add_run("2. Technical Stack Breakdown")
    r_h2.font.name = "Arial"
    r_h2.font.size = Pt(14)
    r_h2.font.bold = True
    r_h2.font.color.rgb = PRIMARY_COLOR

    table = doc.add_table(rows=7, cols=3)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False

    headers = ["Layer", "Technology", "Role & Benefits"]
    for i, h in enumerate(headers):
        cell = table.cell(0, i)
        set_cell_background(cell, "1E3A8A")
        set_cell_margins(cell, top=140, bottom=140, left=140, right=140)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h)
        r.font.bold = True
        r.font.size = Pt(9.5)
        r.font.color.rgb = RGBColor(255, 255, 255)

    stack_data = [
        ("Core UI Framework", "React 19.x", "Modern functional components, Concurrent mode, high performance rendering."),
        ("Build Tool & Bundler", "Vite 8.x", "Sub-millisecond Hot Module Replacement (HMR) and optimized Rollup builds."),
        ("Client Routing", "React Router DOM 7.x", "Declarative SPA routing with automated ScrollToTop and nested layouts."),
        ("Animations", "Motion 13.x", "Lightweight declarative animations for scroll reveals, mobile menu, and modals."),
        ("Design System", "Vanilla CSS3", "Token-based design system with CSS custom properties for rapid theme changes."),
        ("Persistence & CMS", "Browser LocalStorage", "Serverless CRUD operations for testimonials, clients, and company profile.")
    ]

    for row_idx, (layer, tech, role) in enumerate(stack_data, start=1):
        bg = "FFFFFF" if row_idx % 2 != 0 else "F8FAFC"
        row_cells = [table.cell(row_idx, 0), table.cell(row_idx, 1), table.cell(row_idx, 2)]
        data_vals = [layer, tech, role]
        for c_idx, cell in enumerate(row_cells):
            set_cell_background(cell, bg)
            set_cell_margins(cell, top=100, bottom=100, left=120, right=120)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(data_vals[c_idx])
            r.font.size = Pt(9)
            if c_idx == 0:
                r.font.bold = True

    # 3. Directory Structure
    h3 = doc.add_paragraph()
    h3.paragraph_format.space_before = Pt(16)
    h3.paragraph_format.space_after = Pt(6)
    r_h3 = h3.add_run("3. Project Architecture & Directory Layout")
    r_h3.font.name = "Arial"
    r_h3.font.size = Pt(14)
    r_h3.font.bold = True
    r_h3.font.color.rgb = PRIMARY_COLOR

    tree_text = """d:\\VSA\\website-template\\
├── public/
│   ├── .htaccess                   # Apache & cPanel SPA URL rewrite rules
│   ├── web.config                  # Windows IIS server SPA rewrite rules
│   └── favicon.svg                 # Scalable brand vector logo/favicon
├── src/
│   ├── config/
│   │   └── siteConfig.js           # Single configuration for brand, contacts, & nav
│   ├── data/
│   │   └── mockData.js             # Default services, projects, testimonials, & clients
│   ├── utils/
│   │   └── storage.js              # LocalStorage CRUD manager & auth helpers
│   ├── styles/
│   │   └── index.css               # Design system tokens, variables, & utilities
│   ├── components/
│   │   ├── Navbar.jsx / .css       # Header with scroll blur & mobile drawer
│   │   ├── Footer.jsx / .css       # Footer with legal links & dynamic copyright
│   │   ├── HeroSection.jsx / .css  # High-impact hero with metrics counter grid
│   │   ├── SectionHeading.jsx/.css # Standardized section title with badges
│   │   ├── ScrollReveal.jsx        # Viewport intersection animation wrapper
│   │   ├── ServiceCard.jsx / .css  # Service/feature cards
│   │   ├── CapabilityModal.jsx/.css# Popup modal dialog for detailed scope
│   │   ├── TestimonialCarousel.jsx # Reviews carousel with auto-play
│   │   ├── ClientLogoStrip.jsx/.css# Client & partner logo ticker
│   │   └── ContactForm.jsx / .css  # Inquiries form with status feedback
│   ├── pages/
│   │   ├── Home.jsx / .css         # Main landing page
│   │   ├── About.jsx / .css        # Company history, vision, & milestones
│   │   ├── Services.jsx / .css     # Filterable services showcase
│   │   ├── Projects.jsx / .css     # Portfolio & case studies
│   │   ├── Clients.jsx / .css      # Client directory with search & filters
│   │   ├── Contact.jsx / .css      # Inquiries form, cards, & map embed
│   │   ├── NotFound.jsx            # 404 fallback page
│   │   └── admin/                  # CMS Management Portal (/admin)
│   │       ├── AdminLayout.jsx     # Admin sidebar layout with auth guard
│   │       ├── AdminLogin.jsx      # Admin login authentication screen
│   │       ├── AdminDashboard.jsx  # Overview metrics & factory reset
│   │       ├── AdminTestimonials.jsx # Testimonials CRUD manager
│   │       ├── AdminClients.jsx    # Client directory manager
│   │       ├── AdminCompanyProfile.jsx # Company profile & tagline editor
│   │       └── Admin.css
│   ├── App.jsx                     # Router & layout wrappers
│   └── main.jsx                    # React 19 entry point
├── package.json                    # Dependencies & build scripts
├── vite.config.js                  # Vite configuration
├── README.md                       # Quickstart guide
├── ARCHITECTURE.md                 # Technical architecture blueprint
└── TEMPLATE_GUIDE.md               # 15-minute quickstart guide"""

    code_table = doc.add_table(rows=1, cols=1)
    code_table.alignment = WD_TABLE_ALIGNMENT.CENTER
    c_cell = code_table.cell(0, 0)
    set_cell_background(c_cell, "0F172A")
    set_cell_margins(c_cell, top=140, bottom=140, left=160, right=160)
    cp = c_cell.paragraphs[0]
    cp.paragraph_format.space_after = Pt(0)
    c_run = cp.add_run(tree_text)
    c_run.font.name = "Consolas"
    c_run.font.size = Pt(8.5)
    c_run.font.color.rgb = RGBColor(226, 232, 240)

    # 4. Step-by-Step Customization Guide
    h4 = doc.add_paragraph()
    h4.paragraph_format.space_before = Pt(18)
    h4.paragraph_format.space_after = Pt(6)
    r_h4 = h4.add_run("4. Step-by-Step Guide: How to Clone & Use for New Projects")
    r_h4.font.name = "Arial"
    r_h4.font.size = Pt(14)
    r_h4.font.bold = True
    r_h4.font.color.rgb = PRIMARY_COLOR

    steps = [
        ("Step 1: Clone the Starter Directory",
         "Copy the template directory to your new destination folder:\n"
         "  cp -r D:\\VSA\\website-template D:\\my-new-website\n"
         "  cd D:\\my-new-website\n"
         "  npm install"),
        ("Step 2: Update Site Identity (src/config/siteConfig.js)",
         "Open siteConfig.js to customize:\n"
         "• brandName, legalName, tagline, and yearEstablished\n"
         "• contact info (email, phone numbers, physical address, Google Maps URL)\n"
         "• heroStats (the 4 metrics shown on the hero section)\n"
         "• navLinks and header CTA link"),
        ("Step 3: Modify Theme Colors & Palette (src/styles/index.css)",
         "Customize brand styling by updating the CSS variables at the top of index.css:\n"
         "• --primary-color & --primary-gradient (brand dominant color)\n"
         "• --accent-color (secondary highlights, badges, and accents)\n"
         "• --font-heading & --font-body (Google Fonts typography)"),
        ("Step 4: Update Content & Capabilities (src/data/mockData.js)",
         "Update default data arrays for your specific industry:\n"
         "• defaultServices: Services with capabilities checklist & deliverables\n"
         "• defaultProjects: Case studies with project highlights\n"
         "• defaultTestimonials: Client reviews and star ratings\n"
         "• defaultCompanyProfile: History milestones, mission, vision, & accreditations"),
        ("Step 5: Run Development Server & Admin Portal",
         "Start the local development server:\n"
         "  npm run dev\n"
         "Access the CMS Admin Portal at http://localhost:3000/admin/login (Password: admin) to edit testimonials, clients, and company profile interactively."),
        ("Step 6: Build for Production Deployment",
         "Generate the optimized production bundle:\n"
         "  npm run build\n"
         "Deploy the generated dist/ folder directly to Vercel, Netlify, Apache/cPanel, or Windows IIS.")
    ]

    for step_title, step_desc in steps:
        sp = doc.add_paragraph()
        sp.paragraph_format.space_before = Pt(8)
        sp.paragraph_format.space_after = Pt(2)
        sr = sp.add_run(step_title)
        sr.font.name = "Arial"
        sr.font.size = Pt(11)
        sr.font.bold = True
        sr.font.color.rgb = SECONDARY_COLOR

        dp = doc.add_paragraph()
        dp.paragraph_format.line_spacing = 1.15
        dp.paragraph_format.space_after = Pt(6)
        dp.add_run(step_desc).font.size = Pt(9.5)

    # 5. Production Deployment Guide
    h5 = doc.add_paragraph()
    h5.paragraph_format.space_before = Pt(18)
    h5.paragraph_format.space_after = Pt(6)
    r_h5 = h5.add_run("5. Production Web Server Configuration")
    r_h5.font.name = "Arial"
    r_h5.font.size = Pt(14)
    r_h5.font.bold = True
    r_h5.font.color.rgb = PRIMARY_COLOR

    servers = [
        ("Apache / cPanel Hosting (.htaccess)",
         "The included public/.htaccess file handles SPA rewrite rules:\n"
         "<IfModule mod_rewrite.c>\n"
         "  RewriteEngine On\n"
         "  RewriteBase /\n"
         "  RewriteRule ^index\\.html$ - [L]\n"
         "  RewriteCond %{REQUEST_FILENAME} !-f\n"
         "  RewriteCond %{REQUEST_FILENAME} !-d\n"
         "  RewriteRule . /index.html [L]\n"
         "</IfModule>"),
        ("Windows Server / IIS Hosting (web.config)",
         "The included public/web.config file configures IIS rewrite rules:\n"
         "<configuration>\n"
         "  <system.webServer>\n"
         "    <rewrite>\n"
         "      <rules>\n"
         "        <rule name=\"React SPA\" stopProcessing=\"true\">\n"
         "          <match url=\".*\" />\n"
         "          <conditions logicalGrouping=\"MatchAll\">\n"
         "            <add input=\"{REQUEST_FILENAME}\" matchType=\"IsFile\" negate=\"true\" />\n"
         "            <add input=\"{REQUEST_FILENAME}\" matchType=\"IsDirectory\" negate=\"true\" />\n"
         "          </conditions>\n"
         "          <action type=\"Rewrite\" url=\"/index.html\" />\n"
         "        </rule>\n"
         "      </rules>\n"
         "    </rewrite>\n"
         "  </system.webServer>\n"
         "</configuration>")
    ]

    for s_title, s_code in servers:
        sp = doc.add_paragraph()
        sp.paragraph_format.space_before = Pt(6)
        sp.paragraph_format.space_after = Pt(2)
        sr = sp.add_run(s_title)
        sr.font.name = "Arial"
        sr.font.size = Pt(10.5)
        sr.font.bold = True
        sr.font.color.rgb = DARK_TEXT

        sc_table = doc.add_table(rows=1, cols=1)
        sc_table.alignment = WD_TABLE_ALIGNMENT.CENTER
        sc_cell = sc_table.cell(0, 0)
        set_cell_background(sc_cell, "F8FAFC")
        set_cell_margins(sc_cell, top=100, bottom=100, left=120, right=120)
        scp = sc_cell.paragraphs[0]
        scp.paragraph_format.space_after = Pt(0)
        sc_run = scp.add_run(s_code)
        sc_run.font.name = "Consolas"
        sc_run.font.size = Pt(8.5)

    # Footer note
    doc.add_paragraph().paragraph_format.space_after = Pt(10)
    foot_p = doc.add_paragraph()
    foot_p.paragraph_format.space_before = Pt(14)
    foot_r = foot_p.add_run("Document generated on March 1, 2026 • Verified & Tested for React 19 + Vite 8")
    foot_r.font.size = Pt(8.5)
    foot_r.font.italic = True
    foot_r.font.color.rgb = MUTED_TEXT

    # Save
    out_path = r"D:\VSA\Website_Template_Architecture_and_Guide.docx"
    doc.save(out_path)
    print(f"Successfully generated: {out_path}")

if __name__ == "__main__":
    create_document()
