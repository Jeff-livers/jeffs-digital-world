import { getCollection, type CollectionEntry } from 'astro:content';
import { RESERVED_SLUGS } from './vocab';
import { byWhen } from './when';
import { mediaImage } from './images';

export type Entry = CollectionEntry<'entries'>;
export type Collection = CollectionEntry<'collectionsCol'>;
export type Home = CollectionEntry<'home'>;

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Hard build errors (plan §5). Throws on the first problem.
function validateAll(all: Entry[], cols: Collection[], homes: Home[]) {
  const bySlug = new Map(all.map((e) => [e.id, e]));

  for (const e of all) {
    if (RESERVED_SLUGS.includes(e.id)) throw new Error(`Entry "${e.id}": "${e.id}" is a reserved slug`);
    if (!SLUG.test(e.id)) throw new Error(`Entry "${e.id}": filename must be lowercase letters, digits and hyphens only`);

    // Every image a published entry uses must be an uploaded file (src/assets/media).
    // Drafts are skipped: they aren't shown, so a half-finished one can't stop a deploy.
    if (e.data.visibility === 'published') for (const path of [e.data.picture, ...e.data.media.filter((m) => mediaType(m) === 'image')]) {
      if (!path || mediaImage(path)) continue;
      if (!/\.(jpe?g|png|gif|webp)$/i.test(path)) throw new Error(`Entry "${e.id}": "${path}" isn't a .jpg, .png, .gif or .webp image (export it as JPG or PNG and upload that)`);
      throw new Error(`Entry "${e.id}": image "${path}" isn't in src/assets/media (upload it in Pages CMS → Media, or fix the file name)`);
    }

    const parent = e.data.part_of?.id;
    if (!parent) continue;
    if (parent === e.id) throw new Error(`Entry "${e.id}": part_of cannot point to itself`);
    if (!bySlug.has(parent)) throw new Error(`Entry "${e.id}": part_of points to "${parent}", which doesn't exist`);

    // Walk up the part_of chain; coming back to this entry means a loop.
    const seen = new Set([e.id]);
    for (let p: string | undefined = parent; p; p = bySlug.get(p)?.data.part_of?.id) {
      if (seen.has(p)) throw new Error(`Entry "${e.id}": part_of makes a loop (${[...seen, p].join(' → ')})`);
      seen.add(p);
    }
  }

  for (const c of cols) {
    for (const pick of c.data.picks ?? []) {
      if (!bySlug.has(pick.id)) throw new Error(`Collection "${c.id}": picks "${pick.id}", which doesn't exist`);
    }
  }

  const home = homes.find((h) => h.id === 'home');
  if (!home) throw new Error('Home: src/content/home.yml is missing or has no "home:" block');
  const colSlugs = new Set(cols.map((c) => c.id));
  for (const f of home.data.favorites) {
    if (!bySlug.has(f.id)) throw new Error(`Home: favorite "${f.id}" doesn't exist`);
  }
  for (const r of home.data.rooms) {
    if (!colSlugs.has(r.id)) throw new Error(`Home: room "${r.id}" isn't a collection`);
  }
  for (const s of home.data.spots) {
    const to = spotTarget(s.link, bySlug, cols);
    if (!to) throw new Error(`Home: spot "${s.link}" doesn't match an entry, a collection (c/<slug>), "everything" or "collections"`);
    if (s.picture && !mediaImage(s.picture)) throw new Error(`Home: spot "${s.link}": picture "${s.picture}" isn't in src/assets/media`);
  }
}

// Where a Home spot goes: its address and the title to show when the spot has no name.
function spotTarget(link: string, bySlug: Map<string, Entry>, cols: Collection[]) {
  const l = link.trim().replace(/^\/+|\/+$/g, '');
  if (l === 'everything') return { href: '/everything', title: 'everything' };
  if (l === 'collections') return { href: '/collections', title: 'collections' };
  if (l.startsWith('c/')) {
    const c = cols.find((c) => c.id === l.slice(2));
    return c && { href: `/c/${c.id}`, title: c.data.title };
  }
  const e = bySlug.get(l);
  return e && { href: `/${e.id}`, title: e.data.title, draft: e.data.visibility !== 'published' };
}

// Home's spots, ready to draw: address, name and position. A spot that points to a draft is left off.
export async function homeSpots() {
  const { entries, cols, home } = await load();
  const bySlug = new Map(entries.map((e) => [e.id, e]));
  return home.data.spots.flatMap((s) => {
    const to = spotTarget(s.link, bySlug, cols)!;
    return 'draft' in to && to.draft ? [] : [{ href: to.href, name: s.name || to.title, x: s.x, y: s.y, picture: s.picture }];
  });
}

let cache: { entries: Entry[]; cols: Collection[]; home: Home } | undefined;

async function load() {
  if (!cache) {
    const entries = await getCollection('entries');
    const cols = await getCollection('collectionsCol');
    const homes = await getCollection('home');
    validateAll(entries, cols, homes);
    cache = { entries, cols, home: homes.find((h) => h.id === 'home')! };
  }
  return cache;
}

// The only ways pages get entries and collections, so validation always runs.
export const getAllEntries = async () => (await load()).entries;
export const getAllCollections = async () =>
  [...(await load()).cols].sort((a, b) => a.data.title.localeCompare(b.data.title));

export const getHome = async () => (await load()).home;

export const published = (all: Entry[]) => all.filter((e) => e.data.visibility === 'published');

// "Lately" on Home: the most recently added published entries, newest first; ties by slug.
export const lately = (all: Entry[], n = 4) =>
  published(all)
    .sort((a, b) => b.data.added.getTime() - a.data.added.getTime() || a.id.localeCompare(b.id))
    .slice(0, n);

// Published entries whose part_of is this slug, newest first.
export const piecesOf = (all: Entry[], slug: string) =>
  published(all).filter((e) => e.data.part_of?.id === slug).sort(byWhen);

export const isThread = (all: Entry[], e: Entry) => piecesOf(all, e.id).length > 0;

// Plan §6: an explicit layout wins; otherwise thread → kind/relation → wall label.
export function resolveLayout(all: Entry[], e: Entry) {
  const { layout, kind, relation } = e.data;
  if (layout !== 'auto') return layout;
  if (isThread(all, e)) return 'thread';
  if (kind === 'video' || kind === 'web-art') return 'thing-itself';
  if ((kind === 'writing' || kind === 'photo') && relation === 'made') return 'thing-itself';
  return 'wall-label';
}

// The media rule (plan §3): YouTube URL → video, anything else that passed the schema → image.
export const mediaType = (item: string) =>
  /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(item) ? 'video' : 'image';

// A zine with 2+ images in Media gets the page-flipping viewer (design experiment).
// Its scans are the pages, so its picture isn't shown on top of them.
export const isFlipbook = (e: Entry) =>
  e.data.kind === 'zine' && e.data.media.filter((m) => mediaType(m) === 'image').length >= 2;

export type RiverRow = { entry: Entry; thread?: Entry; depth: number };

// Plan §6 / spec §11: published entries newest first, grouped by year. A piece goes
// directly beneath its thread when both are in the same year group; otherwise it keeps
// its own position (and the row shows "part of"). `thread` is the published parent, if any.
export function river(all: Entry[]) {
  const pub = published(all);
  const bySlug = new Map(pub.map((e) => [e.id, e]));
  const threadOf = (e: Entry) => bySlug.get(e.data.part_of?.id ?? '');
  const tucked = (e: Entry) => threadOf(e)?.data.year === e.data.year;

  const years: { year: number; rows: RiverRow[] }[] = [];
  const place = (rows: RiverRow[], e: Entry, depth: number) => {
    rows.push({ entry: e, thread: threadOf(e), depth });
    for (const p of piecesOf(all, e.id)) if (tucked(p)) place(rows, p, depth + 1);
  };
  for (const e of [...pub].sort(byWhen)) {
    if (tucked(e)) continue;
    let group = years.at(-1);
    if (group?.year !== e.data.year) years.push((group = { year: e.data.year, rows: [] }));
    place(group.rows, e, 0);
  }
  return years;
}
