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
      /** Search-result title (~40 characters; the club name is appended). Defaults to « {title} à Cayenne, Guyane ». */
      seoTitle: z.string().optional(),
    }),
});

/**
 * Galas — one Markdown file per gala (src/content/galas/AAAA-MM-JJ-nom.md), added by the club.
 * Upcoming / past is decided from the date at build time. Empty until the club provides dates.
 */
const galas = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/galas' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Date of the gala, AAAA-MM-JJ. */
      date: z.coerce.date(),
      /** Optional start time, e.g. « 18 h 00 ». */
      time: z.string().optional(),
      venue: z.string(),
      city: z.string().default('Cayenne'),
      /** Host club, when the club is invited by another one. */
      organizer: z.string().optional(),
      /** Optional video of a past gala (file in public/videos/, web-encoded, under 50 MB). */
      video: z
        .object({
          /** Path under public/, e.g. /videos/aftermovie-xxx.mp4 */
          src: z.string().startsWith('/videos/'),
          poster: image(),
          /** ISO 8601 duration, e.g. PT2M3S (search engines). */
          duration: z.string().regex(/^PT/),
          description: z.string(),
        })
        .optional(),
    }),
});

export const collections = { cours, galas };
