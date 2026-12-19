import type { Project } from '../data/projects';
import type { Translation } from '../i18n/types';

export function localizeProject(project: Project, copy: Translation['projects']) {
  return {
    title: copy.titles[project.id] ?? project.title,
    category: copy.categories[project.category] ?? project.category,
    city: copy.cities[project.city] ?? project.city,
    year: project.year.replace(/^Since (\d{4})$/, (_, year: string) => copy.since.replace('{year}', year)),
    clientName: copy.clients?.[project.id] ?? project.clientName,
    location: copy.locations?.[project.id] ?? project.location,
    fullDetails: copy.fullDetails?.[project.id] ?? project.fullDetails,
  };
}
