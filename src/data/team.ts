export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'hamudi-najami',
    name: 'Hamudi Najami',
    role: 'Director',
    image: '/images/team/hamudi_najami.JPG',
  },
  {
    id: 'rami-zatout',
    name: 'Rami Zatout',
    role: 'Director',
    image: '/images/team/rami_zatout.PNG',
  },
  {
    id: 'alon-hadad',
    name: 'Alon Hadad',
    role: 'Mechanical Project Manager',
    image: '/images/team/alon-hadad.jpg',
  },
  {
    id: 'erez-peles',
    name: 'Erez Peles',
    role: 'CSA Project Manager',
    image: '/images/team/erez_peles.JPG',
  },
  {
    id: 'joseph-safieh',
    name: 'Joseph Safieh',
    role: 'Construction Manager',
    image: '/images/team/joseph_safieh.jpg',
  },
  {
    id: 'allaa-bakri',
    name: 'Allaa Bakri',
    role: 'Project Integrator',
    image: '/images/team/allaa-bakri.jpg',
  },
];
