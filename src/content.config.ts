import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Le Mag : un fichier Markdown par article dans src/content/mag. `draft: true` = non publié. */
const mag = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/mag' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['Coupe', 'Barbe', 'Produits', 'Quartier']),
    date: z.coerce.date(),
    readingTime: z.number().default(4),
    photo: z.string().default('fade-boucles'),
    draft: z.boolean().default(false),
    service: z.string().optional(),
  }),
});

export const collections = { mag };
