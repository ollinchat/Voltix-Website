export interface CareerPosition {
  id: string;
  title: string;
  department: string;
  description: string;
  requirements: string[];
}

export const GENERAL_APPLICATION_ID = 'general-application';

export const CAREER_POSITIONS: CareerPosition[] = [
  {
    id: 'project-manager-heavy-infrastructure',
    title: 'Project Manager (Heavy Infrastructure)',
    department: 'Project Management',
    description:
      'Lead end-to-end delivery of heavy infrastructure mandates including structural steel, pipe racks, and EPC packages. Coordinate engineering, fabrication, site execution, and client reporting under Voltix single-point accountability.',
    requirements: [
      'Bachelor degree in Civil, Mechanical, or Industrial Engineering',
      '8+ years managing heavy industrial or infrastructure projects',
      'Proven track record with steel fabrication and site erection scopes',
      'Strong command of schedule, cost, and subcontractor interfaces',
      'Fluent Hebrew and English; Arabic an advantage',
    ],
  },
  {
    id: 'qa-qc-welding-inspector',
    title: 'QA/QC Welding Inspector',
    department: 'Quality Assurance',
    description:
      'Inspect welding and fabrication activities across shop and field environments. Enforce ISO 3834, EN 1090, and project-specific WPS/PQR compliance while maintaining traceable inspection records.',
    requirements: [
      'CSWIP, AWS CWI, or equivalent welding inspector certification',
      '5+ years QA/QC experience in structural steel or process piping',
      'Working knowledge of NDT methods and weld defect classification',
      'Ability to review ITPs, hold points, and non-conformance reports',
      'Field-ready with safety certification and mobility across sites',
    ],
  },
  {
    id: 'industrial-piping-installer',
    title: 'Industrial Piping Installer',
    department: 'Piping & Process',
    description:
      'Execute installation of high-pressure process piping, supports, and tie-ins at refinery, energy, and industrial plant sites. Work within coordinated crews under approved isometrics and method statements.',
    requirements: [
      '3+ years industrial piping installation experience',
      'Competence with carbon and alloy steel pipe fit-up and alignment',
      'Familiarity with hydrostatic testing and flange management protocols',
      'Valid work-at-height and confined-space training',
      'Ability to read P&IDs and isometric drawings',
    ],
  },
  {
    id: 'senior-structural-steel-detailer',
    title: 'Senior Structural Steel Detailer (3D Tekla / Modeler)',
    department: 'Engineering & Design',
    description:
      'Produce fabrication-ready structural models and shop drawings for complex steel assemblies. Collaborate with engineering and production teams to optimize detailing for CNC, welding, and site erection sequences.',
    requirements: [
      'Advanced proficiency in Tekla Structures or equivalent 3D modeling platforms',
      '6+ years structural steel detailing for industrial projects',
      'Strong understanding of connection design and EN 1090 execution classes',
      'Experience exporting NC files and managing BIM coordination clashes',
      'Detail-oriented with ability to manage multi-discipline revision cycles',
    ],
  },
  {
    id: 'site-safety-officer-hse',
    title: 'Site Safety Officer (HSE)',
    department: 'Health, Safety & Environment',
    description:
      'Implement Voltix HSE standards across active construction and fabrication sites. Conduct toolbox talks, inspections, incident investigations, and permit-to-work oversight for high-risk industrial activities.',
    requirements: [
      'Certified Safety Officer (NEBOSH, IOSH, or Israeli equivalent)',
      '4+ years HSE leadership on industrial construction sites',
      'Experience with hot work, lifting operations, and excavation controls',
      'Strong documentation skills for audits and regulatory compliance',
      'Assertive communication with contractors and client representatives',
    ],
  },
  {
    id: 'electrical-commissioning-engineer',
    title: 'Electrical Commissioning Engineer',
    department: 'Electrical & Commissioning',
    description:
      'Support BOP electrical integration, testing, and commissioning for power and industrial facilities. Verify cable routing, terminations, protection systems, and energization sequences per approved procedures.',
    requirements: [
      'Bachelor degree in Electrical Engineering or practical engineering equivalent',
      '5+ years commissioning experience in power or process plants',
      'Knowledge of MV/LV systems, VFDs, and protection relay testing',
      'Ability to prepare and execute commissioning checklists and punch lists',
      'Willingness to work extended site hours during energization windows',
    ],
  },
  {
    id: 'procurement-logistics-coordinator',
    title: 'Procurement & Logistics Coordinator',
    department: 'Supply Chain',
    description:
      'Coordinate material procurement, vendor qualification, and logistics for steel, piping, and EPC deliverables. Track inbound shipments, customs clearance, and site delivery schedules against project milestones.',
    requirements: [
      '3+ years procurement or logistics experience in industrial EPC',
      'Strong ERP or MRP system proficiency',
      'Negotiation skills with domestic and international suppliers',
      'Understanding of Incoterms, import documentation, and lead-time planning',
      'Excellent organizational skills and bilingual correspondence capability',
    ],
  },
];

export function getCareerPosition(id: string): CareerPosition | undefined {
  return CAREER_POSITIONS.find((position) => position.id === id);
}
