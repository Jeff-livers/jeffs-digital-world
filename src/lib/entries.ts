import { getCollection, type CollectionEntry } from 'astro:content';
import { RESERVED_SLUGS } from './vocab';

export type Entry = CollectionEntry<'entries'>;

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Hard build errors (plan §5). Throws on the first problem.
function validateAll(all: Entry[]) {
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
}

let cache: Entry[] | undefined;

// The only way pages get entries, so validation always runs.
export async function getAllEntries(): Promise<Entry[]> {
  if (!cache) {
    const all = await getCollection('entries');
    validateAll(all);
    cache = all;
  }
  return cache;
}

export const published = (all: Entry[]) => all.filter((e) => e.data.visibility === 'published');
