import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per book per language: src/content/books/<lang>/<slug>.md
// Frontmatter holds the book details; the Markdown body is the prologue.
const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    order: z.number(), // position in menus and lists (1 = first)
    tagline: z.string(),
    cover: z.string(), // path under /public, e.g. /img/cover.webp
    year: z.coerce.string(),
    pages: z.number(),
    publisher: z.string(),
    isbn: z.string(),
    buyLabel: z.string(),
    amazon: z.url(), // default Amazon link (US for English)
    amazonUK: z.url().optional(), // shown to UK visitors on English pages
    summary: z.string(), // Markdown
    reviews: z
      .array(
        z.object({
          quote: z.string(),
          source: z.string(),
          author: z.string().optional(),
          url: z.url().optional(),
          date: z.coerce.date().optional(),
          rating: z.number().min(0).max(5).optional(),
        }),
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

// Legal pages: src/content/legal/<name>.<lang>.md (e.g. privacy.en.md)
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    updated: z.coerce.date().optional(),
    lang: z.string().optional(),
  }),
});

export const collections = { books, legal };
