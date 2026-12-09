// Navigation that depends on content: links marked `requiresProjects` (Our Work) only show once
// src/content/projects has at least one entry, so we never link to an empty or unbuilt page.
import { getCollection } from 'astro:content';
import { footerNav, mainNav, type NavLink } from '../data/site';

export const hasProjects = async (): Promise<boolean> => (await getCollection('projects')).length > 0;

const keep = (projects: boolean) => (link: NavLink) => !link.requiresProjects || projects;

export async function visibleMainNav(): Promise<NavLink[]> {
  return mainNav.filter(keep(await hasProjects()));
}

export async function visibleFooterNav(): Promise<typeof footerNav> {
  const projects = await hasProjects();
  return footerNav.map((group) => ({ ...group, links: group.links.filter(keep(projects)) }));
}
