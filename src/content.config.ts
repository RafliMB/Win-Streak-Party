import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const kegiatan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/kegiatan' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.string(),
    summary: z.string(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    isExample: z.boolean().default(true),
  }),
});

export const collections = { kegiatan };
