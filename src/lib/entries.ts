import { getCollection, type CollectionEntry } from 'astro:content';
import { RESERVED_SLUGS } from './vocab';
import { byWhen } from './when';

export type Entry = CollectionEntry<'entries'>;
export type Collection = CollectionEntry<'collectionsCol'>;

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Hard build errors (plan §5). Throws on the first problem.
function validateAll(all: Entry[], cols: Collection[]) {
  const bySlug = new Map(all.map((e) => [e.id, e]));

  for (const e of all) {
    if (RESERVED_SLUGS.includes(e.id)) throw new Error(`Entry "${e.id}": "${e.id}" is a reserved slug`);
    if (!SLUG.test(e.id)) throw new Error(`Entry "${e.id}": filename must be lowercase letters, digits and hyphens only`);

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
}

let cache: { entries: Entry[]; cols: Collection[] } | undefined;

async function load() {
  if (!cache) {
    const entries = await getCollection('entries');
    const cols = await getCollection('collectionsCol');
    validateAll(entries, cols);
    cache = { entries, cols };
  }
  return cache;
}

// The only ways pages get entries and collections, so validation always runs.
export const getAllEntries = async () => (await load()).entries;
export const getAllCollections = async () =>
  [...(await load()).cols].sort((a, b) => a.data.title.localeCompare(b.data.title));

export const published = (all: Entry[]) => all.filter((e) => e.data.visibility === 'published');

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
