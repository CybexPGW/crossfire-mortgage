import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['North Central FL', 'Home Buying', 'Loan Programs', 'Refinancing']),
    tags: z.array(z.string()).default([]),
    author: z.string().default('Meaghan Teckenbrock'),
    authorRole: z.string().default('Broker | Owner · NMLS #2269852'),
    featured: z.boolean().default(false),
    relatedLoanId: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
