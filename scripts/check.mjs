// Data hygiene report (plan §5). Run with: npm run check
// Warnings only: prints entry, field and problem. Never fails, never edits.
// Uses the `yaml` package (listed in package.json; Astro also uses it).

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { parse } from 'yaml';

const DIR = 'src/content/entries';
const DICT = '/usr/share/dict/words';
// Words the dictionary doesn't know but are fine here. Lowercase.
const ALLOW = ['website', 'websites', 'zine', 'zines', 'slackline', 'slacklining', 'bikepacking',
  'cutout', 'cutouts', 'app', 'apps', 'online', 'email', 'blog', 'web', 'im', 'ive', 'dont'];

const warnings = [];
const warn = (entry, field, problem) => warnings.push({ entry, field, problem });

// Read every entry's frontmatter.
const entries = readdirSync(DIR).filter((f) => f.endsWith('.md')).sort().map((f) => {
  const slug = f.replace(/\.md$/, '');
  const fm = readFileSync(`${DIR}/${f}`, 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) { warn(slug, 'file', 'no frontmatter found'); return { slug, data: {} }; }
  try { return { slug, data: parse(fm[1]) || {} }; }
  catch { warn(slug, 'file', 'frontmatter is not valid YAML'); return { slug, data: {} }; }
});

// Edit distance between two strings.
function distance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

// Two different values that look like the same thing.
const stem = (w) => w.replace(/(ing|ed|es|s|e)$/, '');
function nearMatch(a, b, minPrefix) {
  const x = a.toLowerCase(), y = b.toLowerCase();
  if (x === y || stem(x) === stem(y)) return true;
  const [short, long] = x.length <= y.length ? [x, y] : [y, x];
  if (short.length >= minPrefix && long.startsWith(short)) return true;
  return short.length >= 5 && distance(x, y) <= 2;
}

// Near-duplicate values in a list field (topics, people).
function checkVariants(field, minPrefix) {
  const users = new Map(); // value -> entries using it
  for (const e of entries) {
    for (const v of e.data[field] ?? []) users.set(v, [...(users.get(v) ?? []), e.slug]);
  }
  const values = [...users.keys()].sort();
  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      const [a, b] = [values[i], values[j]];
      if (!nearMatch(a, b, minPrefix)) continue;
      warn(users.get(a).join(', '), field, `"${a}" looks like "${b}" (used in ${users.get(b).join(', ')})`);
    }
  }
}

checkVariants('topics', 4);
checkVariants('people', 3);

const isYouTube = (v) => /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(v);
for (const { slug, data } of entries) {
  if (data.visibility !== 'published') continue;
  if (!data.picture) warn(slug, 'picture', 'published with no picture');
  if (data.kind === 'website' && !data.action?.link) warn(slug, 'action', 'website with no action link');
  if (data.kind === 'video' && !(data.media ?? []).some(isYouTube)) warn(slug, 'media', 'video with no YouTube link');
}

// Big uploads: the site shrinks images for visitors, but the originals stay in GitHub
// forever (even after deleting), so keep each one under about 5 MB (~3000px long side).
const MEDIA = 'src/assets/media';
const MAX_MB = 5;
for (const f of readdirSync(MEDIA).filter((f) => !f.startsWith('.')).sort()) {
  const mb = statSync(`${MEDIA}/${f}`).size / 1024 / 1024;
  if (mb > MAX_MB) warn(f, 'upload', `${mb.toFixed(1)} MB; over ${MAX_MB} MB, try exporting it at about 3000px on the long side`);
}
const totalMb = readdirSync(MEDIA).reduce((sum, f) => sum + statSync(`${MEDIA}/${f}`).size, 0) / 1024 / 1024;

// A Home favorite that is a draft is silently left off Home.
const home = parse(readFileSync('src/content/home.yml', 'utf8'))?.home ?? {};
for (const fav of home.favorites ?? []) {
  const e = entries.find((x) => x.slug === fav);
  if (e && e.data.visibility !== 'published') warn(fav, 'home favorites', 'favorite is a draft, so it is left off Home');
}

// Possible typos: lowercase words not in the system word list.
let typoNote = '';
if (existsSync(DICT)) {
  const dict = new Set(readFileSync(DICT, 'utf8').split('\n').map((w) => w.toLowerCase()));
  ALLOW.forEach((w) => dict.add(w));
  // The word list has few inflections, so also try common endings removed.
  const known = (w) => dict.has(w) || ['s', 'es', 'ed', 'd', 'ing', 'ly', 'er', 'est']
    .some((end) => w.endsWith(end) && (dict.has(w.slice(0, -end.length)) || dict.has(w.slice(0, -end.length) + 'e')));
  for (const { slug, data } of entries) {
    for (const field of ['title', 'one_line']) {
      const words = String(data[field] ?? '').match(/[A-Za-z][A-Za-z']*/g) ?? [];
      for (const raw of words) {
        if (/^[A-Z]/.test(raw)) continue; // capitalized: likely a name
        const w = raw.toLowerCase().replace(/'s$/, '').replace(/'/g, '');
        if (!known(w)) warn(slug, field, `possible typo: "${raw}"`);
      }
    }
  }
} else {
  typoNote = `Spell-check skipped: ${DICT} not found.`;
}

for (const { entry, field, problem } of warnings) console.log(`${entry} · ${field} · ${problem}`);
if (typoNote) console.log(typoNote);
console.log(`\nUploads in ${MEDIA}: ${totalMb.toFixed(1)} MB in all (revisit storage around 500 MB).`);
console.log(`\n${warnings.length} warning${warnings.length === 1 ? '' : 's'}.`);
