// Projects helpers shared by /our-work, the case study pages and the home page.
import { getCollection, getEntries, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Practice = Project['data']['practice'];

/**
 * Technology projects get a full case study page. Creative work (design and video) is shown as a
 * visual gallery on /our-work, where each piece opens full screen; its /our-work/<slug> page is
 * only a no-JavaScript fallback (noindex, out of the sitemap).
 */
export const hasCaseStudy = (p: Project): boolean => p.data.practice === 'technology';

/** Where a project card or gallery tile links to. */
export const projectHref = (p: Project): string => (hasCaseStudy(p) ? `/our-work/${p.id}` : `/our-work#${p.id}`);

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
