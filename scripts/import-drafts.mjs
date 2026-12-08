// One-time import: scripts/drafts.json (drafts tool "Copy all as JSON") → src/content/entries/*.md
// Plan §9. Run with: node scripts/import-drafts.mjs
// Writes one file per draft (overwriting same-slug files), deletes the replaced
// hand-written files listed in REPLACED, and prints anything Jeff needs to fix.
// Already run (Milestone 2). Running it again overwrites later edits to entries,
// including Jeff's typo fixes in commit 47253eb.

import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { KINDS, PLACES, RELATIONS, STATUSES, SEASONS } from '../src/lib/vocab.ts';

const DIR = 'src/content/entries';

// Hand-written Milestone 1 files whose draft now has a different id.
const REPLACED = { 'salida-slackline-club-august-6th-2026-video': 'august-6th-session' };

const slug = (v) => String(v ?? '').trim().toLowerCase().replace(/\s+/g, '-');
const text = (v) => String(v ?? '').trim();
const list = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[\n,]/)).map(text).filter(Boolean);
const isMedia = (v) =>
  /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(v) || /^\/media\/.+\.(jpe?g|png|gif|webp)$/i.test(v);
const localDate = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

// YAML scalar: plain when safe, otherwise double-quoted (JSON strings are valid YAML).
const y = (v) => {
  if (typeof v === 'number') return String(v);
  const s = String(v);
  const plainOk = s !== '' && !/^[-?:,\[\]{}#&*!|>'"%@`\s]/.test(s) && !/(: | #|\s$)/.test(s)
    && !/^(true|false|yes|no|on|off|null|~|[\d.+-]+)$/i.test(s);
  return plainOk ? s : JSON.stringify(s);
};

const drafts = JSON.parse(readFileSync('scripts/drafts.json', 'utf8'));
const flags = [];
const flag = (id, msg) => flags.push(`${id}: ${msg}`);

for (const d of drafts) {
  const id = text(d.id);
  const e = {
    title: text(d.title),
    year: d.year,
    season: slug(d.season) || undefined,
    month: d.month ?? undefined,
    day: d.day ?? undefined,
    kind: slug(d.kind),
    relation: slug(d.relation),
    one_line: text(d.line),
    status: slug(d.status) || undefined,
    part_of: text(d.partOf) || undefined,
    where: slug(d.where) || undefined,
    materials: text(d.materials) || undefined,
    people: list(d.people),
    topics: list(d.topics).map((t) => t.toLowerCase()),
    picture: text(d.picture) || undefined,
    media: list(d.media),
    action: d.action && text(d.action.link) ? { text: text(d.action.text), link: text(d.action.link) } : undefined,
  };

  // Flags for Jeff (the build catches the hard ones too; this lists them all at once).
  if (e.kind === 'project') flag(id, 'kind "project" no longer exists; pick a kind (e.g. campaign or club)');
  else if (!KINDS.includes(e.kind)) flag(id, `unknown kind "${e.kind}"`);
  if (!RELATIONS.includes(e.relation)) flag(id, `unknown relation "${e.relation}"`);
  if (e.status && !STATUSES.includes(e.status)) flag(id, `unknown status "${e.status}"`);
  if (e.where && !PLACES.includes(e.where)) flag(id, `unknown place "${e.where}"`);
  if (e.season && !SEASONS.includes(e.season)) flag(id, `unknown season "${e.season}"`);
  for (const m of e.media) if (!isMedia(m)) flag(id, `media "${m}" is not a YouTube URL or a /media/ image`);
  if (e.part_of && !drafts.some((x) => x.id === e.part_of)) flag(id, `part_of "${e.part_of}" is not a draft id`);

  const complete = e.title && Number.isInteger(e.year) && e.kind && e.relation && e.one_line;
  if (!complete) flag(id, 'missing a required field; imported as draft');

  const lines = ['---'];
  for (const [k, v] of Object.entries(e)) {
    if (v === undefined || v === '') continue;
    if (Array.isArray(v)) lines.push(v.length ? `${k}:\n${v.map((x) => `  - ${y(x)}`).join('\n')}` : `${k}: []`);
    else if (k === 'action') lines.push(`action:\n  text: ${y(v.text)}\n  link: ${y(v.link)}`);
    else lines.push(`${k}: ${y(v)}`);
  }
  lines.push('layout: auto', `visibility: ${complete ? 'published' : 'draft'}`, `added: ${localDate(d.updated)}`, '---', '');
  const story = text(d.story);
  writeFileSync(`${DIR}/${id}.md`, lines.join('\n') + (story ? `\n${story}\n` : ''));
}

for (const [oldSlug, newId] of Object.entries(REPLACED)) {
  if (existsSync(`${DIR}/${oldSlug}.md`) && drafts.some((x) => x.id === newId)) {
    unlinkSync(`${DIR}/${oldSlug}.md`);
    console.log(`Deleted ${oldSlug}.md (replaced by ${newId}.md)`);
  }
}

console.log(`Imported ${drafts.length} entries into ${DIR}/`);
console.log(flags.length ? `\nTo fix (${flags.length}):\n- ${flags.join('\n- ')}` : 'No flags.');
