import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Courses — one Markdown file per course, editable by the club.
 * Schedules are NOT stored per course: the flyer only lists two shared slots (club.ts).
 */
const cours = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cours' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Display order on the site. */
      order: z.number().int(),
      /** Short line shown above the title on cards (ages or audience). */
      kicker: z.string(),
      photo: image(),
      photoAlt: z.string(),
      /** CSS object-position for the card crop. */
      photoPosition: z.string().default('center'),
      /** "propose" = offered today, "a-confirmer" = status to be confirmed by the club. */
      status: z.enum(['propose', 'a-confirmer']),
      /** One-line editorial summary — to be validated by the club. */
      summary: z.string(),
    }),
});

export const collections = { cours };
