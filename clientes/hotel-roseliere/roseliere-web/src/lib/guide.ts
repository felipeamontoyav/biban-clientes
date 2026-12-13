// Utilidades de la Guía local / Roseliere Recomienda: artículos publicados y temas con contenido.
import { getCollection, type CollectionEntry } from 'astro:content';
import { TOPICS, type Topic } from '../data/guide';

export type Post = CollectionEntry<'blog'>;

export async function publishedPosts(): Promise<Post[]> {
  return (await getCollection('blog'))
    .filter((p) => !p.data.borrador)
    .sort((a, b) => +b.data.publicado - +a.data.publicado || Number(b.data.destacado) - Number(a.data.destacado));
}

/** Solo los temas que ya tienen artículos: la guía nunca muestra secciones vacías ni "próximamente". */
export function topicsWithPosts(posts: Post[]): (Topic & { count: number })[] {
  return TOPICS.map((t) => ({ ...t, count: posts.filter((p) => p.data.tema === t.slug).length })).filter((t) => t.count > 0);
}

export const postHref = (p: Post) => `/guia-local/${p.data.tema}/${p.id.split('/').pop()}`;
export const topicName = (slug: string) => TOPICS.find((t) => t.slug === slug)?.name || slug;
export const fechaCorta = (x: Date) => x.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const minutosLectura = (p: Post) => Math.max(3, Math.round((p.body || '').split(/\s+/).length / 220));
export const nArticulos = (n: number) => `${n} ${n === 1 ? 'artículo' : 'artículos'}`;
