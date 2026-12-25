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
      // One or two sentences, shown in the list.
      summary: z.string(),
      // Featured projects get a row with a thumbnail and their own page.
      // The rest are one line in the Archive, linking straight to GitHub.
      featured: z.boolean().default(false),
      order: z.number().default(999),
      image: image().optional(),
      imageAlt: z.string().optional(),
      // How the image fills the list thumbnail: contain for renders on white, cover for screenshots.
      thumbFit: z.enum(["contain", "cover"]).default("contain"),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
      // Bill of materials shown in a box on the project page.
      parts: z
        .array(
          z.object({
            name: z.string(),
            role: z.string().optional(),
            url: z.string().url().optional(),
            note: z.string().optional(),
          }),
        )
        .default([]),
      tags: z.array(z.string()).default([]),
    }),
});

export const collections = { projects };
