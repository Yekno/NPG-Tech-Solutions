// Projects helpers shared by /our-work, the case study pages and the home page.
import { getCollection, getEntries, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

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

/** Short display names of a project's services, in the order the file lists them. */
export async function serviceNames(p: Project): Promise<string[]> {
  const entries = await getEntries(p.data.services);
  return entries.map((s) => s.data.shortName ?? s.data.name);
}
