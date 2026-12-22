/** Home-only kinetic console / footprint data (VOLTIX unified). */

export const LIFECYCLE_SPECS: Record<
  string,
  { metric: string; value: string; detail: string }[]
> = {
  design: [
    { metric: 'LOD', value: '400', detail: 'Fabrication-ready BIM fidelity' },
    { metric: 'Stations', value: '20+', detail: 'Concurrent engineering seats' },
    { metric: 'Clash', value: '0', detail: 'Critical path model conflicts' },
  ],
  engineering: [
    { metric: 'Packages', value: 'Full', detail: 'CSA · Mech · Piping · Elec' },
    { metric: 'Codes', value: 'ASME', detail: 'B31 / EN 1090 aligned' },
    { metric: 'IFC', value: 'Live', detail: 'Issue-for-construction cadence' },
  ],
  osm: [
    { metric: 'Steel', value: '18kt', detail: 'In-house fabrication / year' },
    { metric: 'Footprint', value: '94k m²', detail: 'Industrial capacity' },
    { metric: 'Modules', value: 'OSM', detail: 'PPMOF & skid throughput' },
  ],
  lift: [
    { metric: 'Fleet', value: 'Crawler', detail: 'Crawler & hydraulic cranes, heavy-transport fleet' },
    { metric: 'PWHT', value: '14', detail: 'Thermal treatment units' },
    { metric: 'Erection', value: '40kt', detail: 'Structural steel / year' },
  ],
  commissioning: [
    { metric: 'Trace', value: '100%', detail: 'Weld & hydro records' },
    { metric: 'Safety', value: 'Zero', detail: 'Harm culture target' },
    { metric: 'Handover', value: 'IFC+', detail: 'Energization readiness' },
  ],
};

export const DOMAIN_SPECS: Record<
  number,
  { metric: string; value: string; detail: string }[]
> = {
  0: [
    { metric: 'Class', value: 'H-Class', detail: 'Utility CCGT turbines' },
    { metric: 'Systems', value: 'HRSG+ACC', detail: 'BOP mechanical scope' },
    { metric: 'Piping', value: 'HP', detail: 'High-pressure networks' },
  ],
  1: [
    { metric: 'Trusses', value: '38,806 t', detail: 'Mega-roof assemblies' },
    { metric: 'UHP', value: 'Orbital', detail: 'Cleanroom piping class' },
    { metric: 'NCR', value: '0 Crit', detail: 'Mission-critical quality' },
  ],
  2: [
    { metric: 'Sites', value: 'Live', detail: 'Refinery & terminal works' },
    { metric: 'Tanks', value: 'Jack', detail: 'Desal & storage lifts' },
    { metric: 'Alloys', value: 'TA', detail: 'Complex turnarounds' },
  ],
};

/** Real project/facility imagery mapped to lifecycle phases */
export const LIFECYCLE_VISUALS: Record<string, { image: string; deliverable: string }> = {
  design: {
    image: '/images/about-industrial.jpg',
    deliverable: 'LOD 400 structural & MEP model packages issued for fabrication certainty.',
  },
  engineering: {
    image: '/images/hero-steel.jpg',
    deliverable: 'Integrated discipline IFC packages for power, process, and heavy industrial scopes.',
  },
  osm: {
    image: '/images/about-factory.jpg',
    deliverable: 'Offsite modular fabrication halls producing steel, skids, and PPMOF assemblies.',
  },
  lift: {
    image: '/images/projects/fab38-roof-structural-lift.jpg',
    deliverable: 'Heavy-lift erection of mega-trusses and multi-ton modules with owned RT fleet.',
  },
  commissioning: {
    image: '/images/projects/alon-tavor-power-plant-bop-electrical.jpg',
    deliverable: 'BOP energization, hydrotesting, and traceable handover to operations.',
  },
};

/** Real project/facility imagery mapped to core domains (index aligned with locale domains[]) */
export const DOMAIN_VISUALS: Array<{ image: string; deliverable: string }> = [
  {
    image: '/images/portfolio-energy.jpg',
    deliverable: 'Utility-scale combined-cycle mechanical packages — turbines, HRSG, ACC & HP piping.',
  },
  {
    image: '/images/projects/fab38-roof-structural-lift-02.jpg',
    deliverable: 'Semiconductor mega-roof and sub-fab integration with zero critical NCRs.',
  },
  {
    image: '/images/bazan-haifa-refinery.jpg',
    deliverable: 'Live-plant refining, terminals, desalination and complex alloy turnarounds.',
  },
];

/** Interactive Israel footprint pins — x/y in SVG viewBox 0..100 × 0..160 */
export const FOOTPRINT_SITES = [
  {
    id: 'haifa',
    x: 38,
    y: 34,
    image: '/images/bazan-haifa-refinery.jpg',
  },
  {
    id: 'hadera',
    x: 40,
    y: 48,
    image: '/images/projects/alon-tavor-power-plant-bop-electrical.jpg',
  },
  {
    id: 'kesem',
    x: 44,
    y: 58,
    image: '/images/portfolio-energy.jpg',
  },
  {
    id: 'sorek',
    x: 42,
    y: 72,
    image: '/images/portfolio-water.jpg',
  },
  {
    id: 'kiryat-gat',
    x: 46,
    y: 92,
    image: '/images/projects/fab38-roof-structural-lift.jpg',
  },
  {
    id: 'rotem',
    x: 52,
    y: 118,
    image: '/images/projects/icl-dead-sea-works-industrial.jpg',
  },
] as const;

/** @deprecated kept for any residual imports */
export const FOOTPRINT_REGIONS = FOOTPRINT_SITES.map((site) => ({
  id: site.id,
  x: site.x,
  y: site.y,
  nameKey: site.id,
}));
