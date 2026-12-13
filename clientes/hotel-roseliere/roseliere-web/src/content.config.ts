// Blog de la Guía local: artículos en Markdown en src/content/blog/<tema>/<slug>.md
// Plantilla y reglas: cerebro/12-seo-plan-editorial.md · cola de temas: cerebro/blog-cola.md
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const TEMAS = ['que-hacer', 'escapadas', 'gastronomia', 'viajero', 'salud', 'negocios', 'bienestar', 'parejas', 'familias', 'noticias', 'pueblos'] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(110),
    seoTitle: z.string().max(62).optional(), // <title> si el título editorial es largo
    description: z.string().max(160), // Google corta ~155
    tema: z.enum(TEMAS),
    keyword: z.string(),
    secundarias: z.array(z.string()).default([]),
    publicado: z.coerce.date(),
    actualizado: z.coerce.date().optional(),
    imagen: z.string(),
    imagenAlt: z.string(),
    autor: z.string().default('Equipo Hotel Roseliere'),
    resumen: z.string(), // respuesta rápida: 2-3 frases que citan los buscadores con IA
    cta: z.object({ text: z.string(), href: z.string() }),
    faq: z.array(z.object({ p: z.string(), r: z.string() })).default([]),
    fuentes: z.array(z.object({ nombre: z.string(), url: z.string().url() })).default([]),
    borrador: z.boolean().default(false),
    destacado: z.boolean().default(false), // sale primero en /blog a igual fecha
  }),
});

export const collections = { blog };
export { TEMAS };
