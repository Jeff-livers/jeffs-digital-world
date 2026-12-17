import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';
import { KINDS, RELATIONS, STATUSES, PLACES, SEASONS, LAYOUTS, VISIBILITIES, COLLECTION_MODES } from './lib/vocab';

const daysIn = (y: number, m: number) => new Date(y, m, 0).getDate();
const isLink = (v: string) => /^https?:\/\//.test(v) || v.startsWith('/');
const isMedia = (v: string) =>
  /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(v) || /^\/media\/.+\.(jpe?g|png|gif|webp)$/i.test(v);

const entries = defineCollection({
  // The ID is the filename exactly as written (no slugifying), so validateAll()
  // can reject bad filenames instead of Astro quietly fixing them.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/entries',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    year: z.number().int().min(1900).max(2100),
    season: z.enum(SEASONS).optional(),
    month: z.number().int().min(1).max(12).optional(),
    day: z.number().int().min(1).max(31).optional(),
    kind: z.enum(KINDS),
    relation: z.enum(RELATIONS),
    one_line: z.string().optional(),          // required to publish (checked below)
    status: z.enum(STATUSES).optional(),
    part_of: reference('entries').optional(),
    where: z.enum(PLACES).optional(),
    materials: z.string().optional(),
    people: z.array(z.string()).default([]),
    topics: z.array(z.string()).default([]),
    picture: z.string().optional(),
    media: z.array(z.string().refine(isMedia, 'Media must be a YouTube URL or a /media/ image')).default([]),
    action: z.object({ text: z.string(), link: z.string().refine(isLink, 'Link must be https://… or start with /') }).optional(),
    layout: z.enum(LAYOUTS).default('auto'),
    visibility: z.enum(VISIBILITIES).default('draft'),
    added: z.coerce.date(),
  }).superRefine((e, ctx) => {
    if (e.season && e.month) ctx.addIssue({ code: 'custom', message: 'Pick a season OR a month, not both' });
    if (e.day && !e.month) ctx.addIssue({ code: 'custom', message: 'A day needs a month' });
    if (e.month && e.day && e.day > daysIn(e.year, e.month)) ctx.addIssue({ code: 'custom', message: 'That day does not exist in that month' });
    if (e.visibility === 'published' && !e.one_line) ctx.addIssue({ code: 'custom', message: 'One line is required to publish' });
  }),
});

// A collection: a saved view of entries (spec §9). Rule = every published entry matching
// ALL conditions; picks = these entries, in this order. The filename is the slug (/c/<slug>).
const collectionsCol = defineCollection({
  loader: glob({ pattern: '**/*.yml', base: './src/content/collections' }),
  schema: z.object({
    title: z.string().min(1),
    intro: z.string(),
    mode: z.enum(COLLECTION_MODES),
    rule: z.object({
      kind: z.array(z.enum(KINDS)).optional(),
      relation: z.enum(RELATIONS).optional(),
      status: z.enum(STATUSES).optional(),
      where: z.array(z.enum(PLACES)).optional(),
      topic: z.string().optional(),
      has_pieces: z.boolean().optional(),   // for the Threads collection
      has_people: z.boolean().optional(),   // for Friends' websites
    }).optional(),
    picks: z.array(reference('entries')).optional(),
  }).superRefine((c, ctx) => {
    if (c.mode === 'rule' && !c.rule) ctx.addIssue({ code: 'custom', message: 'A rule collection needs a rule' });
    if (c.mode === 'picks' && !c.picks?.length) ctx.addIssue({ code: 'custom', message: 'A picks collection needs picks' });
  }),
});

// Home (spec §10): favorites (entries, in order) and rooms (collections, in order).
// Spots (home-earth): the clickable places on the Earth. `link` is an entry slug, `c/<collection>`,
// `everything` or `collections`; x/y are percent across/down the Earth picture (the spot's middle).
// The file() loader reads a YAML object whose keys become IDs, so home.yml holds one key, `home:`.
const home = defineCollection({
  loader: file('./src/content/home.yml'),
  schema: z.object({
    favorites: z.array(reference('entries')),
    rooms: z.array(reference('collectionsCol')),
    spots: z.array(z.object({
      link: z.string().min(1),
      name: z.string().optional(),      // blank = the entry's or collection's title
      x: z.number().min(0).max(100),
      y: z.number().min(0).max(100),
      picture: z.string().optional(),   // your drawing, later; blank = a placeholder square
    })).default([]),
  }),
});

export const collections = { entries, collectionsCol, home };
