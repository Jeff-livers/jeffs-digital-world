// Collections resolve to entries at build time (plan §6, spec §9).
import { published, isThread, type Entry, type Collection } from './entries';
import { byWhen } from './when';

type Rule = NonNullable<Collection['data']['rule']>;

// Every condition that is set must match. An empty list (Pages CMS saves `where: []`) counts as not set.
function matches(all: Entry[], e: Entry, r: Rule) {
  const d = e.data;
  if (r.kind?.length && !r.kind.includes(d.kind)) return false;
  if (r.relation && d.relation !== r.relation) return false;
  if (r.status && d.status !== r.status) return false;
  if (r.where?.length && !(d.where && r.where.includes(d.where))) return false;
  if (r.topic && !d.topics.includes(r.topic)) return false;
  if (r.has_pieces !== undefined && isThread(all, e) !== r.has_pieces) return false;
  if (r.has_people !== undefined && d.people.length > 0 !== r.has_people) return false;
  return true;
}

// Picks → those published entries, in the order picked. Rule → every published entry
// matching all conditions, newest first.
export function resolveCollection(all: Entry[], c: Collection): Entry[] {
  const pub = published(all);
  if (c.data.mode === 'picks') {
    const bySlug = new Map(pub.map((e) => [e.id, e]));
    return (c.data.picks ?? []).map((p) => bySlug.get(p.id)).filter((e): e is Entry => !!e);
  }
  return pub.filter((e) => matches(all, e, c.data.rule!)).sort(byWhen);
}

// For "appears in" on entry pages.
export const collectionsContaining = (all: Entry[], cols: Collection[], e: Entry) =>
  cols.filter((c) => resolveCollection(all, c).some((x) => x.id === e.id));
