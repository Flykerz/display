import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const photos = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/photos',
  }),

  schema: ({ image }) =>
    z.object({
      title: z.string(),

      category: z.string(),

      date: z.coerce.date().optional(),

      location: z.string().optional(),

      cover: image(),

      coverAlt: z.string(),

      description: z.string().optional(),

      camera: z.string().optional(),

      lens: z.string().optional(),

      focalLength: z.string().optional(),

      aperture: z.string().optional(),

      iso: z.number().optional(),

      shutterSpeed: z.string().optional(),

      featured: z.boolean().default(false)
    }),
});

const illustrations = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/illustrations',
  }),

  schema: ({ image }) =>
    z.object({
      title: z.string(),

      category: z.string(),

      date: z.coerce.date().optional(),

      cover: image(),

      coverAlt: z.string(),

      description: z.string().optional(),

      technique: z.string().optional(),

      software: z.string().optional(),

      dimensions: z.string().optional(),

      featured: z.boolean().default(false)
    }),
});

export const collections = {
  photos,
  illustrations,
};