import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      date: z.string(),
      place: z.string(),
      result: z.string(),
      // The signal path, drawn as a diagram. "via" is the link to the next part.
      chain: z.array(z.object({ part: z.string(), via: z.string().optional() })),
      stack: z.array(z.string()),
      // Optional text under a photo, by file name. Photos live in src/assets/projects/<project>/
      captions: z.record(z.string(), z.string()).default({}),
      // A plain link works too, and gets a label by itself
      links: z
        .array(
          z.union([
            z.object({ label: z.string(), href: z.string() }),
            z.string().transform((href) => ({
              label: /lnkd\.in|linkedin\.com/.test(href) ? 'See the post on LinkedIn' : /github\.com/.test(href) ? 'View the code on GitHub' : 'Open the link',
              href,
            })),
          ]),
        )
        .default([]),
    }),
});

export const collections = { projects };
