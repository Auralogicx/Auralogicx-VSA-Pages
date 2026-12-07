/**
 * ==============================================================================
 * Default Mock Data
 * ==============================================================================
 * This file houses pre-populated data for services, projects, testimonials,
 * clients, and company pillars. This data serves as defaults for localStorage
 * and can be edited in real-time through the built-in /admin CMS portal.
 */

export const defaultCompanyProfile = {
  tagline: 'Engineering the Future of Scalable Infrastructure',
  about: 'We are a premier engineering and contracting firm specializing in end-to-end turnkey infrastructure, industrial automation, and enterprise engineering solutions with strict adherence to safety, precision, and compliance standards.',
  vision: 'To be the globally recognized benchmark in innovative infrastructure delivery and technological excellence.',
  mission: 'To empower organizations with robust, reliable, and sustainable engineering solutions delivered on time and within budget.',
  pillars: [
    {
      title: 'Precision & Quality',
      description: 'Zero-compromise engineering standards with Tier-1 certified components and rigorous multi-stage QA protocols.',
      icon: '🛡️'
    },
    {
      title: 'Client-Centric Innovation',
      description: 'Tailored solutions aligned precisely to client operational requirements, scalability roadmaps, and budget.',
      icon: '🤝'
    },
    {
      title: 'Regulatory & Safety Mastery',
      description: 'Comprehensive compliance with national safety codes, environmental standards, and statutory agency clearances.',
      icon: '📜'
    },
    {
      title: 'Turnkey Execution',
      description: 'End-to-end lifecycle management from preliminary design & modeling to deployment, testing, and lifecycle maintenance.',
      icon: '⚡'
    }
  ],
  milestones: [
    { year: '2018', title: 'Company Founded', description: 'Established operations with a core team of 8 senior infrastructure engineers.' },
    { year: '2020', title: 'Grade-A Certification', description: 'Awarded state Grade-A contractor license and completed 50+ enterprise rollouts.' },
    { year: '2022', title: 'Industrial Expansion', description: 'Expanded into automation, smart grids, and clean energy integrations across 4 states.' },
    { year: '2024', title: '300+ Projects Benchmark', description: 'Crossed 300 successful turnkey project deliveries with 99.8% client satisfaction rate.' }
  ],
  regulatory: 'We maintain statutory accreditations with national electricity boards, municipal planning authorities, and ISO 9001:2015 quality standards for streamlined approvals.'
};

export const defaultServices = [
  {
    id: 'turnkey-electrical',
    title: 'High-Tension & Low-Tension Contracting',
    shortDesc: 'Comprehensive HT/LT substations, transformer commissioning, switchgear, and utility distribution networks.',
    icon: '⚡',
    badge: 'Core Competency',
    category: 'Infrastructure',
    fullDescription: 'We deliver complete HT & LT engineering contracts covering high-voltage substations, distribution transformers, ring main units (RMU), busduct trunking, and power factor correction systems.',
    capabilities: [
      'Substation design & commissioning (up to 66kV / 11kV)',
      'Transformer installation, filtration & oil testing',
      'HT/LT cable laying, jointing, end-termination & trenching',
      'Power Factor Correction Panels (APFC) & harmonic filtration',
      'Liaison and statutory load approvals with local utilities'
    ],
    deliverables: ['Design schematics', 'As-built single line diagrams', 'Statutory test certificates', 'Annual maintenance plan']
  },
  {
    id: 'industrial-automation',
    title: 'Control Panels & SCADA Automation',
    shortDesc: 'Custom-designed Motor Control Centers (MCC), PLC control panels, and synchronized automation desks.',
    icon: '🎛️',
    badge: 'High Demand',
    category: 'Automation',
    fullDescription: 'Custom fabrication and programming of modular CPRI-tested switchboards, intelligent motor control systems, and automated SCADA monitoring dashboards for mission-critical facilities.',
    capabilities: [
      'Modular Power Control Centers (PCC) and Motor Control Centers (MCC)',
      'PLC/SCADA programming and telemetry integration',
      'Variable Frequency Drives (VFD) and Soft Starter integration',
      'Synchronizing and auto-changeover (AMF) panels for captive power',
      'Custom IP55 / IP65 weather-proof outdoor enclosures'
    ],
    deliverables: ['Panel GA drawings', 'PLC program logic files', 'CPRI test certificates', 'Factory acceptance test (FAT) report']
  },
  {
    id: 'cable-management',
    title: 'Cable Management & Busduct Systems',
    shortDesc: 'Perforated, ladder, and wire mesh cable tray systems engineered for high mechanical strength and thermal dissipation.',
    icon: '🏗️',
    badge: 'Turnkey',
    category: 'Installation',
    fullDescription: 'Heavy-duty cable containment solutions engineered to international standards, ensuring optimal thermal management, seismic stability, and ease of routing in complex architectural layouts.',
    capabilities: [
      'Hot-dip galvanized perforated & ladder cable trays',
      'Seismic-rated structural supports, hangers & raceways',
      'Compact sandwich busbar trunking systems',
      'Underfloor raceways & raised access floor distribution',
      'Fire-stop sealing and transit barrier installations'
    ],
    deliverables: ['Load calculation sheets', 'BIM coordinate models', 'Corrosion test certification', 'Inspection sign-offs']
  },
  {
    id: 'energy-audits',
    title: 'Energy Audits & Harmonic Analysis',
    shortDesc: 'Certified power quality audits, infrared thermography, and efficiency optimization to slash operational costs.',
    icon: '📊',
    badge: 'Cost Saver',
    category: 'Consulting',
    fullDescription: 'Comprehensive diagnostic audits conducted by certified energy managers to uncover power losses, harmonic distortions, phase imbalances, and actionable avenues for energy conservation.',
    capabilities: [
      'Class-A power quality analysis & harmonic recording',
      'Infrared thermographic scanning of panels & switchgear',
      'Specific energy consumption (SEC) benchmarking',
      'ROI-backed retrofitting roadmaps for solar & LED conversions',
      'Carbon footprint reduction strategies & ESG compliance'
    ],
    deliverables: ['Detailed audit report', 'Thermal imaging heatmaps', 'Payback analysis spreadsheet', 'Corrective action plan']
  },
  {
    id: 'safety-earthing',
    title: 'Earthing & Lightning Protection',
    shortDesc: 'Chemical earthing pits, copper mesh grids, and advanced Early Streamer Emission (ESE) lightning protection.',
    icon: '🛡️',
    badge: 'Safety',
    category: 'Protection',
    fullDescription: 'Protect people and sensitive digital electronics with maintenance-free chemical ground enhancement pits and high-radius lightning dissipation systems compliant with IS 3043 & IEC 62305.',
    capabilities: [
      'Maintenance-free copper-bonded chemical earthing electrodes',
      'Earth pit resistance testing and grid network continuity',
      'Early Streamer Emission (ESE) lightning arrestors',
      'Surge Protection Devices (SPD Class I & II) integration',
      'Equipotential bonding for cleanrooms and data centers'
    ],
    deliverables: ['Soil resistivity report', 'Earth resistance certificates (< 1 Ohm)', 'Lightning protection radius plot']
  },
  {
    id: 'regulatory-approvals',
    title: 'Regulatory & Utility Liaisoning',
    shortDesc: 'Fast-track liaisoning for sanction of power load, CEIG safety certificates, and grid synchronization.',
    icon: '🏛️',
    badge: 'Fast Track',
    category: 'Compliance',
    fullDescription: 'End-to-end statutory document management, engineering representation, drawing approvals, and safety inspections with municipal utilities and state electricity inspectorates.',
    capabilities: [
      'Initial load sanction and supplementary load applications',
      'Electrical Inspectorate (CEIG) drawing approvals & safety inspections',
      'Captive DG set approvals & net-metering solar sanctions',
      'Permanent HT/LT power connection charging supervision',
      'Tariff optimization and billing dispute resolution'
    ],
    deliverables: ['CEIG safety approval letters', 'Utility sanction orders', 'Energization certificates']
  }
];

export const defaultProjects = [
  {
    id: 'p-1',
    title: '66/11kV Substation & Power Infrastructure',
    client: 'Apex Semiconductor Park',
    sector: 'Manufacturing',
    location: 'Silicon Valley, CA',
    year: '2024',
    scope: 'Turnkey HT substation, dual redundant 10MVA transformers, SCADA integration, and Class-A cleanroom power distribution.',
    highlights: ['Delivered 3 weeks ahead of schedule', 'Zero lost-time safety incidents', '100% first-pass CEIG clearance'],
    category: 'Industrial'
  },
  {
    id: 'p-2',
    title: 'Multi-Tenant Tech Park Electrification',
    client: 'Horizon Commercial Real Estate',
    sector: 'Commercial Real Estate',
    location: 'Austin, TX',
    year: '2023',
    scope: '1.2 Million sq. ft. commercial tower electrification, intelligent busduct risers, smart sub-metering, and emergency power backup.',
    highlights: ['35% reduction in installation downtime', 'Integrated 2.5MW emergency diesel generator setup', 'LEED Platinum energy rating'],
    category: 'Commercial'
  },
  {
    id: 'p-3',
    title: 'Mission-Critical Hospital Power Grid',
    client: 'Metro Health Medical Center',
    sector: 'Healthcare',
    location: 'Chicago, IL',
    year: '2023',
    scope: 'Isolated power systems for ICU/OT suites, fast-acting static transfer switches (STS), medical gas grounding, and harmonic mitigation.',
    highlights: ['99.999% uptime redundancy', 'Sub-millisecond power transfer switching', 'Zero interference on diagnostic MRI units'],
    category: 'Healthcare'
  },
  {
    id: 'p-4',
    title: 'Smart Warehouse & Logistics Hub',
    client: 'Velocity Global Logistics',
    sector: 'Logistics',
    location: 'Phoenix, AZ',
    year: '2024',
    scope: 'High-bay automated lighting controls, high-speed sorting conveyor MCC panels, and rooftop solar synchronization.',
    highlights: ['500,000 sq. ft. facility', 'Smart daylight harvesting controls', '28% power bill reduction in year 1'],
    category: 'Industrial'
  },
  {
    id: 'p-5',
    title: 'Automated Chemical Processing Plant',
    client: 'Nexus BioChemicals Ltd.',
    sector: 'Pharmaceuticals',
    location: 'Raleigh, NC',
    year: '2022',
    scope: 'Flame-proof IP66 electrical switchgear, hazardous area cabling, intrinsically safe barrier relays, and chemical earthing grid.',
    highlights: ['Hazardous Zone 1 & 2 compliant', 'Custom stainless steel 316L cable trays', 'Full ATEX / IECEx adherence'],
    category: 'Pharma'
  }
];

export const defaultTestimonials = [
  {
    id: 't-1',
    clientName: 'David Chen',
    company: 'Apex Semiconductor Park',
    role: 'Vice President of Facilities',
    quote: 'The engineering depth and project management demonstrated by this team was top-tier. They commissioned our 66kV substation flawlessly with zero disruption to active fab operations.',
    rating: 5,
    displayOrder: 1,
    published: true
  },
  {
    id: 't-2',
    clientName: 'Sarah Jenkins',
    company: 'Horizon Commercial Real Estate',
    role: 'Chief Operations Officer',
    quote: 'From initial single-line drawings to municipal power sanctioning, their turnkey execution saved us months of bureaucratic delays. Transparent, fast, and exceptionally reliable.',
    rating: 5,
    displayOrder: 2,
    published: true
  },
  {
    id: 't-3',
    clientName: 'Dr. Robert Torres',
    company: 'Metro Health Medical Center',
    role: 'Infrastructure Director',
    quote: 'Hospital power systems require zero room for error. Their work on our ICU isolated power systems and transfer switches was impeccably executed. We consider them a permanent engineering partner.',
    rating: 5,
    displayOrder: 3,
    published: true
  },
  {
    id: 't-4',
    clientName: 'Elena Rostova',
    company: 'Nexus BioChemicals Ltd.',
    role: 'Lead Project Engineer',
    quote: 'Their knowledge of explosion-proof wiring and chemical earthing grids made complex compliance audits a breeze. Outstanding craftsmanship and safety rigor.',
    rating: 5,
    displayOrder: 4,
    published: true
  }
];

export const defaultClients = [
  { id: 'c-1', name: 'Apex Semiconductor', sector: 'Industrial', logo: '', displayOrder: 1, published: true },
  { id: 'c-2', name: 'Horizon Commercial', sector: 'Commercial', logo: '', displayOrder: 2, published: true },
  { id: 'c-3', name: 'Metro Health Center', sector: 'Healthcare', logo: '', displayOrder: 3, published: true },
  { id: 'c-4', name: 'Velocity Logistics', sector: 'Industrial', logo: '', displayOrder: 4, published: true },
  { id: 'c-5', name: 'Nexus BioChemicals', sector: 'Pharmaceuticals', logo: '', displayOrder: 5, published: true },
  { id: 'c-6', name: 'Titan Precision Aero', sector: 'Aerospace', logo: '', displayOrder: 6, published: true },
  { id: 'c-7', name: 'Omni Cloud Data Centers', sector: 'Software & IT', logo: '', displayOrder: 7, published: true },
  { id: 'c-8', name: 'Vanguard Solar Systems', sector: 'Renewables', logo: '', displayOrder: 8, published: true }
];

export const defaultSectors = [
  { id: 'all', label: 'All Sectors' },
  { id: 'Industrial', label: 'Industrial & Manufacturing' },
  { id: 'Commercial', label: 'Commercial & Corporate' },
  { id: 'Healthcare', label: 'Hospitals & Healthcare' },
  { id: 'Pharmaceuticals', label: 'Pharmaceuticals & BioTech' },
  { id: 'Software & IT', label: 'Software & Data Centers' },
  { id: 'Renewables', label: 'Renewables & CleanTech' }
];
