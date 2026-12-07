import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Repeating site content lives in src/content/<collection>/<slug>.yaml — one file per entry.
 * The layout is kept Keystatic-compatible so a CMS can be added later without moving files:
 *   - the filename is the slug (entry id)
 *   - fields are flat or simple lists
 *   - images are relative paths to src/assets/images/<collection>/
 *   - relationships (project ↔ developer, testimonial → project) are slug references
 * Images are optional: components render a branded placeholder until a real image is added.
 */

const developers = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/developers' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      photo: image().optional(),
      // Framing of the photo in the 4:5 card: a CSS object-position (e.g. "50% 20%") and an
      // optional zoom for photos where the face is small (e.g. a full-length shot).
      photoPosition: z.string().optional(),
      photoZoom: z.number().min(1).max(4).default(1),
      role: z.string(),
      // Leadership position; people without one appear under "The team" on /team.
      position: z.enum(['Founder', 'Co-Founder', 'Director']).optional(),
      practice: z.enum(['technology', 'creative']).optional(),
      department: z.string().optional(),
      skills: z.array(z.string()).default([]),
      links: z
        .object({
          github: z.url().optional(),
          linkedin: z.url().optional(),
          portfolio: z.url().optional(),
        })
        .default({}),
      order: z.number().default(100),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string(),
      type: z.string(),
      summary: z.string(),
      tech: z.array(z.string()).default([]),
      developers: z.array(reference('developers')).default([]),
      images: z.array(image()).default([]),
      liveUrl: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      // Optional short label for compact cards (Home); falls back to `name`.
      shortName: z.string().optional(),
      practice: z.enum(['technology', 'creative']),
      // One short line for compact cards; the full description belongs on the Services page.
      summary: z.string(),
      description: z.string(),
      included: z.array(z.string()).default([]),
      image: image().optional(),
      featured: z.boolean().default(false),
      order: z.number().default(100),
    }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/testimonials' }),
  schema: z.object({
    quote: z.string(),
    clientName: z.string(),
    company: z.string().optional(),
    project: reference('projects').optional(),
  }),
});

const roles = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/roles' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['full-time', 'part-time', 'contract', 'internship']),
    location: z.string(),
    summary: z.string(),
    responsibilities: z.array(z.string()).default([]),
    requirements: z.array(z.string()).default([]),
    open: z.boolean().default(true),
  }),
});

export const collections = { developers, projects, services, testimonials, roles };
