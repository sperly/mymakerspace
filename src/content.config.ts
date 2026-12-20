import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const categories = {
  hardware: 'Hardware & PCB',
  embedded: 'Embedded',
  desktop: 'Desktop apps',
  games: 'Games & mods',
} as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.enum(Object.keys(categories) as [keyof typeof categories]),
      repo: z.string().url(),
      summary: z.string(),
      featured: z.boolean().default(false),
      order: z.number().default(999),
      image: image().optional(),
      imageAlt: z.string().optional(),
      tags: z.array(z.string()).default([]),
    }),
});

export const collections = { projects };
