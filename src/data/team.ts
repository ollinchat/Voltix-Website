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
];
