export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface ClientProfile {
  name: string;
  sector: string;
  logo?: string;
}

export interface ScaleBadge {
  value: string;
  label: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  organization: string;
  badge: string;
}

export const ABOUT_HERO = {
  label: 'About VOLTIX',
  title: 'ENGINEERING THE FUTURE',
  tagline: 'PRESERVING THE LEGACY',
  subtitle:
    'VOLTIX is the operational alliance that unites the fabrication mastery of Sami Najami with the heavy-lift and EPC execution power of Sami Zatout. Together, we deliver a single accountable command for national-scale energy, infrastructure, and industrial mandates — honoring decades of field-proven legacy while engineering the next generation of mega-project execution.',
};

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '1980s',
    title: 'Sami Najami — Structural Foundations',
    description:
      'Sami Najami establishes an industrial execution platform rooted in structural steel fabrication, welding discipline, and on-site mechanical works across Israel emerging energy and infrastructure sectors.',
  },
  {
    year: '1980s — 1990s',
    title: 'Sami Zatout — Heavy Lift & Field Logistics',
    description:
      'Sami Zatout builds a complementary industrial operation focused on heavy lifting, engineered transport, and complex site logistics for refineries, power assets, and national infrastructure programs.',
  },
  {
    year: '2000s — 2010s',
    title: 'Fabrication Scale & National Mandates',
    description:
      'Both firms expand manufacturing footprints, ISO-aligned welding frameworks, and recurring contracts with refineries, railways, and public infrastructure authorities as trusted national execution partners.',
  },
  {
    year: '2010s',
    title: 'Modular Execution Breakthroughs',
    description:
      'Off-site precision fabrication, rapid modular assembly, and heavy-lift logistics enable complex projects from power plants to aviation logistics with reduced site risk and accelerated schedules.',
  },
  {
    year: 'Present',
    title: 'The VOLTIX Alliance Unification',
    description:
      'Sami Najami and Sami Zatout formally unite under the VOLTIX brand — one command structure, one accountability chain, and one industrial front for the region most demanding EPC and fabrication programs.',
  },
];

export const PREMIER_CLIENTS: ClientProfile[] = [
  {
    name: 'Intel',
    sector: 'Semiconductor Infrastructure',
    logo: '/images/projects/clients/fab38-roof-structural-lift.png',
  },
  {
    name: 'Bazan Group',
    sector: 'Refining & Petrochemical',
    logo: '/images/projects/clients/bazan-group-ongoing-maintenance.png',
  },
  {
    name: 'Israel Railways',
    sector: 'National Rail Infrastructure',
    logo: '/images/partners/israel-railways.png',
  },
  {
    name: 'Chevron / Noble Energy',
    sector: 'Energy & Offshore Development',
    logo: '/images/projects/clients/noble-energy-chevron-leviathan-terminal.png',
  },
  {
    name: 'Israel Electric Corporation',
    sector: 'Power Generation',
    logo: '/images/projects/clients/iec-orot-rabin-fire-protection-upgrade.png',
  },
  {
    name: 'ICL Dead Sea Works',
    sector: 'Heavy Industrial Processing',
    logo: '/images/projects/clients/icl-dead-sea-works-industrial.png',
  },
  {
    name: 'H2Pro',
    sector: 'Clean Energy Infrastructure',
    logo: '/images/projects/clients/h2pro-hydrogen-production-facility.png',
  },
  {
    name: 'Israel Airports Authority',
    sector: 'Aviation Logistics',
    logo: '/images/projects/clients/airport-baggage-conveyor-reinforcement.png',
  },
];

export const SCALE_BADGES: ScaleBadge[] = [
  {
    value: '40+',
    label: 'Years of Combined Field Execution',
  },
  {
    value: '82K+',
    label: 'Sqm Fabrication Capacity',
  },
  {
    value: 'Zero-Harm',
    label: 'Safety Track Record Commitment',
  },
];

export const EXECUTIVE_TESTIMONIALS: Testimonial[] = [
  {
    id: 'testimonial-01',
    quote:
      'VOLTIX demonstrated exceptional structural discipline across a high-risk modular roof assembly. Their fabrication quality, weld traceability, and site coordination met every technical gate without compromise.',
    author: 'Senior Technical Inspector',
    title: 'Lead Structural Verification Authority',
    organization: 'Semiconductor Mega-Fab Program',
    badge: 'ISO 3834 / EN 1090 Verified',
  },
  {
    id: 'testimonial-02',
    quote:
      'The alliance delivered a complex refinery maintenance scope with zero safety incidents and transparent daily reporting. Single-point accountability eliminated the interface gaps we typically see on multi-contractor programs.',
    author: 'Lead Infrastructure Project Manager',
    title: 'Operations & Maintenance Directorate',
    organization: 'National Refining Complex',
    badge: 'Zero-Harm Site Protocol',
  },
  {
    id: 'testimonial-03',
    quote:
      'From heavy-lift boiler relocation to live-plant piping tie-ins, execution was precise, methodical, and fully aligned with our operational safety envelope. VOLTIX is a partner we trust for mission-critical mandates.',
    author: 'Chief Mechanical Engineer',
    title: 'Energy Assets Division',
    organization: 'Power & Process Infrastructure',
    badge: 'ASME B31 Compliant Execution',
  },
  {
    id: 'testimonial-04',
    quote:
      'Their modular fabrication approach reduced on-site assembly risk dramatically. Engineering, logistics, and field teams operated as one unit — exactly the integrated model large infrastructure programs require.',
    author: 'Director of Capital Projects',
    title: 'National Transport Infrastructure',
    organization: 'Public Infrastructure Authority',
    badge: 'EPC Single-Point Delivery',
  },
];

export const QUALITY_BADGES = [
  'ISO 3834 Welding Quality',
  'EN 1090 Structural Steel',
  'ASME B31 Process Piping',
  'DUNS 100 Recognized',
  'BDi CODE Industrial Leadership',
  'Zero-Harm Safety Governance',
] as const;
