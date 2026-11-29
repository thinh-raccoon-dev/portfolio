import type { ProjectFilterTab, ProjectItem } from '../types/portfolio';

export function filterIndexProjects(
  projects: ProjectItem[],
  tab: ProjectFilterTab
): ProjectItem[] {
  if (tab === 'all') return projects;
  if (tab === 'more') return projects.filter((p) => p.tier === 'more');
  return projects.filter((p) => p.categories.includes(tab));
}
