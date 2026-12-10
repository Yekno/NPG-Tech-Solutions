// Projects helpers shared by /our-work, the case study pages and the home page.
import { getCollection, getEntries, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Practice = Project['data']['practice'];

/** Practice filters appear on /our-work (and their pages are built) from this many projects. */
export const FILTER_MIN_PROJECTS = 6;

/** Practices to offer as filters: none below the threshold, and only practices that have projects. */
export function filterPractices(projects: Project[]): Practice[] {
  if (projects.length < FILTER_MIN_PROJECTS) return [];
  return (['technology', 'creative'] as const).filter((p) => projects.some((x) => x.data.practice === p));
}

/** URL of a practice filter page (static, so it works without JavaScript). */
export const practiceFilterHref = (p: Practice) => `/our-work/practice/${p}`;

/** Featured projects first, then by `order`, then by title. */
export async function sortedProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.order - b.data.order ||
      a.data.title.localeCompare(b.data.title),
  );
}

/** What to show for the client: a name, "Confidential Client", or nothing. */
export const clientLabel = (p: Project): string | undefined =>
  p.data.clientConfidential ? 'Confidential Client' : p.data.client;

/** Alt text for a project's cover: its coverAlt, or the generic fallback. */
export const coverAlt = (p: Project): string => p.data.coverAlt ?? `Cover image for ${p.data.title}`;

/** Short display names of a project's services, in the order the file lists them. */
export async function serviceNames(p: Project): Promise<string[]> {
  const entries = await getEntries(p.data.services);
  return entries.map((s) => s.data.shortName ?? s.data.name);
}
