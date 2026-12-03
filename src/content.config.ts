import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Le Mag : un fichier Markdown par article dans src/content/mag. `draft: true` = non publié. */
const mag = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/mag' }),
  schema: z.object({
    /** Titre affiché sur la page (H1) */
    title: z.string(),
    /** Titre pour Google (balise title), 60 caractères max conseillés */
    seoTitle: z.string().optional(),
    /** Description pour Google, 155 caractères max conseillés */
    description: z.string(),
    category: z.enum(['Coupe', 'Barbe', 'Produits', 'Quartier', 'Salon']),
    date: z.coerce.date(),
    /** Ordre d'affichage dans Le Mag (plus petit = plus haut) */
    order: z.number().default(99),
    readingTime: z.number().default(4),
    photo: z.string().default('fade-boucles'),
    photoAlt: z.string().optional(),
    /** Cadrage de la photo (ex. « 50% 0% » pour garder le haut) */
    photoPosition: z.string().default('50% 40%'),
    draft: z.boolean().default(false),
    service: z.string().optional(),
    /** Questions fréquentes affichées en bas de l'article et envoyées à Google (FAQPage) */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { mag };
