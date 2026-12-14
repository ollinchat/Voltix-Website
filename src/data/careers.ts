export interface CareerPosition {
  id: string;
  title: string;
  department: string;
  description: string;
  requirements: string[];
}

export const GENERAL_APPLICATION_ID = 'general-application';

/** Canonical open roles — localized copy lives in locale files under careers.positions */
export const CAREER_POSITION_IDS = [
  'qa-qc-welding-inspector',
  'electrical-project-manager',
  'mechanical-project-manager',
] as const;

export type CareerPositionId = (typeof CAREER_POSITION_IDS)[number];

export const CAREER_POSITIONS: CareerPosition[] = [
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
    id: 'electrical-project-manager',
    title: 'Electrical Project Manager',
    department: 'Project Management',
    description:
      'Lead end-to-end delivery of electrical packages on utility-scale power and heavy industrial EPC mandates — BOP electrical, MV/LV distribution, cable systems, and commissioning interfaces — under VOLTIX single-point accountability.',
    requirements: [
      'Bachelor degree in Electrical Engineering or equivalent practical engineering qualification',
      '7+ years managing electrical scopes on power plants or heavy industrial sites',
      'Proven ownership of schedule, cost, subcontractors, and client reporting for electrical packages',
      'Strong command of MV/LV systems, cable routing, and energization readiness protocols',
      'Fluent Hebrew and English; site mobility across active construction locations',
    ],
  },
  {
    id: 'mechanical-project-manager',
    title: 'Mechanical Project Manager',
    department: 'Project Management',
    description:
      'Lead mechanical execution packages across power generation and heavy process infrastructure — rotating equipment, HRSG and BOP mechanical systems, high-pressure piping, and heavy lifts — from engineering interface through site handover.',
    requirements: [
      'Bachelor degree in Mechanical Engineering or equivalent practical engineering qualification',
      '7+ years managing mechanical scopes on power plants or heavy industrial EPC projects',
      'Proven track record with turbines, HRSG, process piping, or heavy mechanical erection',
      'Strong command of schedule, cost, subcontractors, and multi-discipline interfaces',
      'Fluent Hebrew and English; site mobility across fabrication yards and active construction sites',
    ],
  },
];

export function getCareerPosition(id: string): CareerPosition | undefined {
  return CAREER_POSITIONS.find((position) => position.id === id);
}
