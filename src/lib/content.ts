import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Book = CollectionEntry<'books'> & { slug: string; lang: Lang };

function split(id: string): { lang: Lang; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

export async function getBooks(lang: Lang): Promise<Book[]> {
  const all = await getCollection('books', ({ data }) => !data.draft);
  return all
    .map((e) => ({ ...e, ...split(e.id) }))
    .filter((b) => b.lang === lang)
    .sort((a, b) => a.data.order - b.data.order);
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
