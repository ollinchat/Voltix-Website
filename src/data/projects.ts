export type ProjectMediaType = 'image' | 'video';

export interface ProjectMedia {
  mediaType: ProjectMediaType;
  mediaUrl: string;
}

export type ProjectExecutor = 'najami' | 'zatout';

export const EXECUTOR_LOGO_PATHS: Record<ProjectExecutor, string> = {
  najami: '/images/sami-najami-logo.png',
  zatout: '/images/sami-zatout-logo.png',
};

export const EXECUTOR_LABELS: Record<ProjectExecutor, string> = {
  najami: 'Executed by Sami Najami',
  zatout: 'Executed by Sami Zatout',
};

export interface Project {
  id: string;
  title: string;
  category: string;
  clientName: string;
  year: string;
  location: string;
  city: string;
  mediaType: ProjectMediaType;
  mediaUrl: string;
  executedBy: ProjectExecutor;
  clientLogo?: string;
  gallery?: ProjectMedia[];
  fullDetails?: string;
  phases?: string[];
  materials?: string[];
  keyPartners?: string[];
}

export function getProjectMediaItems(project: Project): ProjectMedia[] {
  const primary: ProjectMedia = {
    mediaType: project.mediaType,
    mediaUrl: project.mediaUrl,
  };
  return [primary, ...(project.gallery ?? [])];
}

export const PROJECTS: Project[] = [
  {
    id: 'train-station-waiting-shelters',
    executedBy: 'najami',
    title: 'TRAIN STATION — 800-TON WAITING SHELTER STEEL',
    category: 'HEAVY STRUCTURAL STEEL',
    clientName: 'NPTA / Israel Railways',
    year: '2024',
    location: 'Mevasseret-Zikron & Rishon LeZion, Israel',
    city: 'Rishon LeZion',
    mediaType: 'image',
    mediaUrl: '/images/projects/train-station-waiting-shelters.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/train-station-waiting-shelters-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/train-station-waiting-shelters-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/train-station-waiting-shelters.png',
    fullDetails:
      'Fabrication and installation of 800 tons of structural steel for passenger waiting shelters at Mevasseret-Zikron and Rishon LeZion rail stations, executed to NPTA regulatory standards.',
  },
  {
    id: 'bazan-group-ongoing-maintenance',
    executedBy: 'zatout',
    title: 'BAZAN GROUP — ONGOING PLANT MAINTENANCE & REHABILITATION',
    category: 'INDUSTRIAL MAINTENANCE',
    clientName: 'Bazan Group',
    year: 'Since 2000',
    location: 'Bazan Refinery Complex, Haifa, Israel',
    city: 'Haifa',
    mediaType: 'image',
    mediaUrl: '/images/projects/bazan-group-ongoing-maintenance.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/bazan-group-ongoing-maintenance-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/bazan-group-ongoing-maintenance-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/bazan-group-ongoing-maintenance.png',
    fullDetails:
      'VOLTIX operates as the largest on-site contractor at the Bazan facility with approximately 100 personnel across Fuel Area, Tank Farm, Carmel Olefins (CAOL), and Gadiv divisions. Scope includes pipeline rehabilitation, storage tank construction, and diverse infrastructure works supporting Bazan ongoing maintenance and development operations.',
    keyPartners: ['Bazan Group'],
  },
  {
    id: 'kiryat-gat-stadium-pedestrian-bridge',
    executedBy: 'najami',
    title: 'KIRYAT GAT STADIUM PEDESTRIAN BRIDGE',
    category: 'INFRASTRUCTURE BRIDGES',
    clientName: 'Municipal Engineering Sector',
    year: '2024 — 2025',
    location: 'Kiryat Gat, Israel',
    city: 'Kiryat Gat',
    mediaType: 'image',
    mediaUrl: '/images/projects/kiryat-gat-stadium-pedestrian-bridge.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/kiryat-gat-stadium-pedestrian-bridge-02.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/kiryat-gat-stadium-pedestrian-bridge.png',
    fullDetails:
      'Complete design-build execution of a heavy structural steel pedestrian bridge supporting stadium access infrastructure, from engineering definition through fabrication and final erection.',
  },
  {
    id: 'alon-tavor-power-plant-bop-electrical',
    executedBy: 'zatout',
    title: 'ALON TAVOR POWER PLANT — BOP & ELECTRICAL INTEGRATION',
    category: 'ENERGY INFRASTRUCTURE',
    clientName: 'Alon Tavor Power Plant',
    year: '2023 — 2024',
    location: 'Alon Tavor, Israel',
    city: 'Alon Tavor',
    mediaType: 'image',
    mediaUrl: '/images/projects/alon-tavor-power-plant-bop-electrical.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/alon-tavor-power-plant-bop-electrical-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/alon-tavor-power-plant-bop-electrical-03.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/alon-tavor-power-plant-bop-electrical-04.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/alon-tavor-power-plant-bop-electrical.png',
    fullDetails:
      'Full execution of mechanical and piping works including four FT4000 aero-derivative gas turbines, demineralized water tank, and large-scale liquid fuel oil tank. Scope encompassed all Balance of Plant (BOP) systems — fuel and water pipelines, auxiliary systems, and structural supports — plus complete bus duct installation and electrical integration between turbines and plant infrastructure.',
    phases: [
      'Phase 01: Mechanical & Piping (BOP Systems) — Turbine ancillaries, fuel and water pipelines, auxiliary systems, and structural supports.',
      'Phase 02: Bus Duct Installation & Electrical Integration — Precision integration between turbines and electrical infrastructure to international reliability standards.',
    ],
  },
  {
    id: 'h2pro-hydrogen-production-facility',
    executedBy: 'zatout',
    title: 'H2PRO — HYDROGEN PRODUCTION FACILITY',
    category: 'CLEAN ENERGY INFRASTRUCTURE',
    clientName: 'H2Pro',
    year: '2024 — 2025',
    location: 'Israel',
    city: 'Israel',
    mediaType: 'image',
    mediaUrl: '/images/projects/h2pro-hydrogen-production-facility.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/h2pro-hydrogen-production-facility-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/h2pro-hydrogen-production-facility-03.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/h2pro-hydrogen-production-facility-04.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/h2pro-hydrogen-production-facility.png',
    fullDetails:
      'End-to-end construction of an innovative hydrogen production facility based on proprietary Israeli-developed technology. Scope included complex piping systems, industrial hydrogen production equipment, structural steel works, ongoing on-site engineering support, and a custom-built electrical SKID unit with equipment integration, wiring, and site connection preparations.',
    keyPartners: ['H2Pro'],
  },
  {
    id: 'osm-bridge-project',
    executedBy: 'najami',
    title: 'OSM BRIDGE — 2 KM MULTI-LEVEL INFRASTRUCTURE',
    category: 'HEAVY INFRASTRUCTURE',
    clientName: 'National Infrastructure Authority',
    year: '2025 — 2026',
    location: 'Israel',
    city: 'Israel',
    mediaType: 'image',
    mediaUrl: '/images/projects/osm-bridge-project.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/osm-bridge-project-02.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/osm-bridge-project.png',
    fullDetails:
      'A 2-kilometer, five-level bridge delivered via Out-of-Site Manufacturing (OSM), including 70 piping systems, 120,000 meters of piping, 10,000 tons of steel, 20,000 cubic meters of concrete, 500 pile drillings, 800,000 meters of construction, 271 modular units, transports, and lifts.',
    materials: [
      '10,000 T Steel',
      '120,000 M Piping',
      '20,000 M3 Concrete',
      '271 OSM Modules',
    ],
  },
  {
    id: 'fab38-roof-structural-lift',
    executedBy: 'najami',
    title: 'FAB38 ROOF — 40,000-TON MODULAR ROOF ASSEMBLY',
    category: 'HEAVY STRUCTURAL STEEL',
    clientName: 'Intel',
    year: '2025',
    location: 'Kiryat Gat, Israel',
    city: 'Kiryat Gat',
    mediaType: 'image',
    mediaUrl: '/images/projects/fab38-roof-structural-lift.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/fab38-roof-structural-lift-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/fab38-roof-structural-lift-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/fab38-roof-structural-lift.png',
    fullDetails:
      'Massive semiconductor fab roof construction using pre-fabricated production-line components assembled on site and lifted at one unit per day. Preparatory sequencing enabled three weeks of work to be completed in a single day. The program involved 250-ton box lifts with one of the world largest cranes, 40,000 tons assembled, and 72 precision heavy lifts (200,000 kg per box).',
  },
  {
    id: 'noble-energy-chevron-leviathan-terminal',
    executedBy: 'zatout',
    title: 'NOBLE ENERGY / CHEVRON — LEVIATHAN CONDENSATE TERMINAL',
    category: 'ENERGY INFRASTRUCTURE',
    clientName: 'Noble Energy / Chevron',
    year: '2023 — 2024',
    location: 'Leviathan Development, Israel',
    city: 'Caesarea',
    mediaType: 'image',
    mediaUrl: '/images/projects/noble-energy-chevron-leviathan-terminal.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/noble-energy-chevron-leviathan-terminal-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/noble-energy-chevron-leviathan-terminal-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/noble-energy-chevron-leviathan-terminal.png',
    fullDetails:
      'Establishment of a condensate receiving terminal as part of the Leviathan Development Project, designed to dispose and store condensate via truck loading system and dedicated storage tank. Scope included process and firefighting piping, skids and equipment installation, pipe racks and structural fabrication, firefighting storage tank, and procurement with certification services.',
  },
  {
    id: 'chemical-factory-fire-protection',
    executedBy: 'najami',
    title: 'CHEMICAL FACTORY — WET & DRY FIRE PROTECTION SYSTEMS',
    category: 'FIRE PROTECTION SYSTEMS',
    clientName: 'Industrial Chemical Client',
    year: '2024',
    location: 'Israel',
    city: 'Israel',
    mediaType: 'image',
    mediaUrl: '/images/projects/chemical-factory-fire-protection.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/chemical-factory-fire-protection-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/chemical-factory-fire-protection-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/chemical-factory-fire-protection.png',
    fullDetails:
      'Installation of wet and dry fire extinguishing systems across a 47,000 sqm chemical manufacturing building, delivered to full regulatory and operational safety standards.',
  },
  {
    id: 'airport-baggage-conveyor-reinforcement',
    executedBy: 'najami',
    title: 'AIRPORT BAGGAGE CONVEYOR REINFORCEMENT',
    category: 'AVIATION LOGISTICS',
    clientName: 'Israel Airports Authority',
    year: '2025',
    location: 'Israel Airports Authority Facilities, Israel',
    city: 'Tel Aviv',
    mediaType: 'image',
    mediaUrl: '/images/projects/airport-baggage-conveyor-reinforcement.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/airport-baggage-conveyor-reinforcement-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/airport-baggage-conveyor-reinforcement-03.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/airport-baggage-conveyor-reinforcement-04.jpg',
      },
    ],
    fullDetails:
      'Complex structural execution for automated inbound and outbound baggage logistics lines, including support frameworks, technical stairs, safety railings, and heavy-duty shock absorption assemblies.',
    keyPartners: ['Beumer Group'],
    clientLogo: '/images/projects/clients/airport-baggage-conveyor-reinforcement.png',
  },
  {
    id: 'modular-structures-four-story-stairs',
    executedBy: 'najami',
    title: '4-STORY MODULAR STRUCTURAL ASSEMBLY',
    category: 'MODULAR FABRICATION',
    clientName: 'Shikun Binui',
    year: '2025',
    location: 'Israel',
    city: 'Israel',
    mediaType: 'image',
    mediaUrl: '/images/projects/modular-structures-four-story-stairs.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/modular-structures-four-story-stairs-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/modular-structures-four-story-stairs-03.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/modular-structures-four-story-stairs-04.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/modular-structures-four-story-stairs.png',
    fullDetails:
      'Off-site precision fabrication and transport of an 80-ton modular four-story structural staircase package (four high-ceiling staircases), engineered for rapid on-site assembly with reduced installation risk.',
  },
  {
    id: 'boiler-relocation-nier-khedira-bazan',
    executedBy: 'zatout',
    title: 'BOILER RELOCATION — NIER KHEDIRA TO BAZAN HAIFA',
    category: 'HEAVY LIFT ENGINEERING',
    clientName: 'Bazan Group',
    year: '2024',
    location: 'Haifa Refinery, Israel',
    city: 'Haifa',
    mediaType: 'image',
    mediaUrl: '/images/projects/boiler-relocation-nier-khedira-bazan.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/boiler-relocation-nier-khedira-bazan-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/boiler-relocation-nier-khedira-bazan-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/boiler-relocation-nier-khedira-bazan.png',
    fullDetails:
      'Relocation of an approximately 80-ton heavy-duty industrial boiler from the Nier Khedira factory to the Bazan power plant in Haifa. Scope included safe disassembly, specialized transportation, and precise reinstallation within an operational refinery environment — executed with zero errors or incidents.',
  },
  {
    id: 'naoh-storage-tank',
    executedBy: 'najami',
    title: 'NaOH STORAGE TANK — INDUSTRIAL FABRICATION',
    category: 'INDUSTRIAL STORAGE SYSTEMS',
    clientName: 'Industrial Process Client',
    year: '2024',
    location: 'Israel',
    city: 'Israel',
    mediaType: 'image',
    mediaUrl: '/images/projects/naoh-storage-tank.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/naoh-storage-tank-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/naoh-storage-tank-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/naoh-storage-tank.png',
    fullDetails:
      'Fabrication and installation of a NaOH storage tank measuring 8.5 meters in height, 3 meters in width, and approximately 12.5 tons.',
  },
  {
    id: 'icl-dead-sea-works-industrial',
    executedBy: 'zatout',
    title: 'ICL DEAD SEA WORKS — STORAGE, PIPELINE & MATERIAL HANDLING',
    category: 'HEAVY INDUSTRIAL FABRICATION',
    clientName: 'ICL Dead Sea Works',
    year: '2023 — 2025',
    location: 'Dead Sea Works Industrial Complex, Israel',
    city: 'Dead Sea',
    mediaType: 'image',
    mediaUrl: '/images/projects/icl-dead-sea-works-industrial.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/icl-dead-sea-works-industrial-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/icl-dead-sea-works-industrial-03.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/icl-dead-sea-works-industrial-04.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/icl-dead-sea-works-industrial.png',
    fullDetails:
      'Fabrication and installation of a 17-meter diameter soda tank, design and assembly of a dedicated pipe bridge structure supporting pipelines connected to a 25-ton tank, and full engineering, fabrication, and installation of a material handling system including a 24-inch wide conveyor belt extending 70 meters.',
  },
  {
    id: 'ipm-beer-tuvia-diesel-pipeline',
    executedBy: 'zatout',
    title: 'IPM BEER TUVIA — DIESEL PIPELINE & PRMS CONNECTION',
    category: 'INDUSTRIAL PIPING',
    clientName: 'I.P.M. Beer Tuvia Ltd.',
    year: '2025',
    location: 'Beer Tuvia, Israel',
    city: 'Beer Tuvia',
    mediaType: 'image',
    mediaUrl: '/images/projects/ipm-beer-tuvia-diesel-pipeline.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/ipm-beer-tuvia-diesel-pipeline-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/ipm-beer-tuvia-diesel-pipeline-03.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/ipm-beer-tuvia-diesel-pipeline-04.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/ipm-beer-tuvia-diesel-pipeline.png',
    fullDetails:
      'Connection of an existing on-site diesel storage tank to the national diesel transmission system via a new Pressure Reduction and Metering Station (PRMS) near the power station. Two new above-ground pipelines were installed along the route to the final connection point at the storage tank area, replacing tanker-truck filling operations.',
  },
  {
    id: 'iec-orot-rabin-fire-protection-upgrade',
    executedBy: 'zatout',
    title: 'IEC OROT RABIN — FIRE FIGHTING & STORAGE TANK UPGRADE',
    category: 'ENERGY INFRASTRUCTURE',
    clientName: 'Israel Electric Corporation (IEC)',
    year: '2024 — 2025',
    location: 'Orot Rabin Power Station, Israel',
    city: 'Hadera',
    mediaType: 'image',
    mediaUrl: '/images/projects/iec-orot-rabin-fire-protection-upgrade.jpg',
    gallery: [
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/iec-orot-rabin-fire-protection-upgrade-02.jpg',
      },
      {
        mediaType: 'image',
        mediaUrl: '/images/projects/iec-orot-rabin-fire-protection-upgrade-03.jpg',
      },
    ],
    clientLogo: '/images/projects/clients/iec-orot-rabin-fire-protection-upgrade.png',
    fullDetails:
      'Full EPC scope for the fire-fighting system of the entire storage tank facility at Orot Rabin Power Station. Included comprehensive engineering, procurement, installation, and commissioning of upgraded fire-protection infrastructure plus modifications and adaptations to storage tanks in line with updated operational and safety requirements.',
  },
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
