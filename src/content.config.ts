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
    z
      .object({
        title: z.string(),
        // One short line for the project card stating the result, e.g. "A booking site that cut
        // phone enquiries in half." Under 20 words; the full story stays on the case study page.
        summary: z
          .string()
          .refine((s) => s.trim().split(/\s+/).filter(Boolean).length < 20, {
            message: 'Keep the summary under 20 words: one short line stating the result.',
          }),
        // Shown as the client's name, or "Confidential Client" when clientConfidential is true.
        client: z.string().optional(),
        clientConfidential: z.boolean().default(false),
        practice: z.enum(['technology', 'creative']),
        // Slugs of entries in src/content/services; a typo fails the build.
        services: z.array(reference('services')).default([]),
        // Optional: "The challenge" and "The outcome" sections only show when given.
        challenge: z.string().optional(),
        work: z.string(),
        tools: z.array(z.string()).default([]),
        // State the result or current status accurately (no unevidenced claims).
        outcome: z.string().optional(),
        // The client's real, approved words only: never invented or paraphrased. Shown as a pull
        // quote after "The outcome" on the case study page.
        testimonial: z
          .object({
            quote: z.string(),
            name: z.string(),
            role: z.string(),
          })
          .optional(),
        liveUrl: z.url().optional(),
        // Card and case study image. Required as soon as any gallery images are added.
        cover: image().optional(),
        images: z.array(image()).max(4).default([]),
        // Image descriptions for screen readers: coverAlt for the cover, imageAlts in the same
        // order as images. Without them the alt text falls back to "Cover image for <title>" /
        // "<title>, image N of M".
        coverAlt: z.string().optional(),
        // Videos (video projects). Files go in public/videos/ and load only when the visitor presses
        // play; each needs a poster image (a still from the video, same shape as the video).
        videos: z
          .array(
            z.object({
              src: z.string().regex(/^\/videos\/[\w-]+\.mp4$/, 'Use a path like /videos/name.mp4 (file in public/videos/).'),
              poster: image(),
              title: z.string(),
              description: z.string(),
            }),
          )
          .max(4)
          .default([]),
        imageAlts: z.array(z.string()).default([]),
        // Contributors. Kept in the schema but not rendered while the Team page is hidden.
        developers: z.array(reference('developers')).default([]),
        featured: z.boolean().default(false),
        order: z.number().default(100),
      })
      .refine((p) => p.images.length === 0 || p.cover, {
        message: 'Add a cover image: it is required when a project has gallery images.',
        path: ['cover'],
      })
      .refine((p) => p.imageAlts.length <= p.images.length, {
        message: 'imageAlts has more entries than images: list one description per image, in the same order.',
        path: ['imageAlts'],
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
