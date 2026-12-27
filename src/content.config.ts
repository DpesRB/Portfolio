import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      date: z.string(),
      place: z.string(),
      result: z.string(),
      // The signal path, drawn as a diagram. "via" is the link to the next part.
      chain: z.array(z.object({ part: z.string(), via: z.string().optional() })),
      stack: z.array(z.string()),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      photos: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    }),
});

export const collections = { projects };
