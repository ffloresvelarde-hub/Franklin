import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().min(5, 'El título debe tener al menos 5 caracteres'),
    date: z.coerce.date(),
    category: z.enum(['Ciencia', 'Tecnología', 'Innovación']),
    summary: z.string().min(10, 'El resumen debe tener al menos 10 caracteres'),
    linkedinUrl: z.string().url('linkedinUrl debe ser una URL válida'),
    featured: z.boolean().default(false),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
  }),
});

export const collections = { posts };
