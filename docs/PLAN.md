# Jeff's Digital World — Build Plan

**Companion to:** *JDW Information Architecture Spec* (the spec). The spec says **what** the site is; this plan says **how** to build it. If they ever disagree, the spec wins on structure and this plan wins on tooling.

**Goal of v1 (MVP):** every entry Jeff has can be added through a dashboard, and the site renders Home, Everything, Collections and entry pages correctly, with a plain, minimal look. Visual design comes later and must not require touching content.

---

## 1. Stack and why

| Piece | Choice | Why |
|---|---|---|
| Content storage | **One Markdown file per entry** in the git repo (fields at the top, story as the body) | One writer, a few hundred entries, changes a few times a week. Files are free, versioned, portable and can't be lost behind a service. No database. |
| Collections | **One small YAML file per collection** | Same reasons. |
| Site generator | **Astro** (static output) | Content collections with a typed schema: the build **fails** if an entry breaks the rules. That gives the data-hygiene check for free. Rules, sorting and threads become plain build-time code. |
| Editing dashboard | **Pages CMS** | Form-based editing that commits to GitHub for Jeff: no manual commits, no agent needed per update. |
| Hosting | **Cloudflare Pages** (already in use) | Rebuilds automatically on every commit. |
| Videos | YouTube, embedded | Already where they live. |
| Images | `src/assets/media/` in the repo, served at `/media/…` | Astro makes small WebP copies at build time (`Img.astro`); originals stay in the repo. `npm run check` warns about uploads over 5 MB. Revisit (e.g. Cloudflare R2) if uploads near ~500 MB. |

**Not in v1:** a database, user accounts, comments, search, the community song board (it will be its own separate small app with its own storage, linked as an entry), the About page, person pages.

---

## 2. Repo layout

```
/
├─ .pages.yml                     ← Pages CMS config (the editing form)
├─ astro.config.mjs
├─ package.json
├─ public/                        ← favicon, _redirects
├─ scripts/
│  ├─ import-drafts.mjs           ← one-time: drafts-tool JSON → .md files
│  └─ check.mjs                   ← warnings-only hygiene report (fuzzy checks)
└─ src/
   ├─ assets/
   │  └─ media/                   ← uploaded images, scans, screenshots, PDFs (Pages CMS Media)
   ├─ content.config.ts           ← the schema (source of truth for fields)
   ├─ content/
   │  ├─ entries/                 ← one .md per entry; filename = slug
   │  │  ├─ zine-queen.md
   │  │  └─ salida-slackline-club.md
   │  ├─ collections/             ← one .yml per collection
   │  │  ├─ paper.yml
   │  │  └─ up-to.yml
   │  └─ home.yml                 ← Home: favorites + which collections show
   ├─ lib/
   │  ├─ vocab.ts                 ← kinds, places, statuses, layouts (the strict lists)
   │  ├─ when.ts                  ← display text + sort key (spec §14.1)
   │  ├─ entries.ts               ← load, filter published, threads, validation
   │  └─ collections.ts           ← resolve rule/picks to entries
   ├─ components/
   │  ├─ RiverRow.astro
   │  ├─ EntryCard.astro
   │  ├─ YouTube.astro
   │  ├─ ActionButton.astro
   │  ├─ PieceBlock.astro         ← compact piece shown on a thread page
   │  └─ layouts/
   │     ├─ WallLabel.astro       ← Layout A
   │     ├─ ThingItself.astro     ← Layout B
   │     └─ Thread.astro          ← Layout C
   ├─ custom/                     ← Layout "custom": one component per entry slug
   ├─ layouts/
   │  └─ Base.astro               ← nav + page shell (same on every page)
   └─ pages/
      ├─ index.astro              ← Home
      ├─ everything.astro         ← the river
      ├─ collections.astro        ← collections index
      ├─ c/[slug].astro           ← one collection
      ├─ [slug].astro             ← one entry
      └─ 404.astro
```

URLs follow the spec: entries at `/<slug>`, collections at `/c/<slug>`.

**Reserved slugs.** Entry slugs share the top level with site pages, so these slugs are reserved and an entry using one is a **hard build error**: `everything`, `collections`, `c`, `media`, `404`, `about` (post-MVP, reserved now), `_astro` (Astro's build folder). Keep the list in `vocab.ts` as `RESERVED_SLUGS`.

**Repo setup:** the IA spec lives at `docs/SPEC.md` and this plan at `docs/PLAN.md`. Both are required reading for the builder. Section references like "spec §20" point into `docs/SPEC.md`.

---

## 3. The entry file

```markdown
---
title: Zine Queen
year: 2026
season: summer          # OR month: 8 (never both)
# day: 6                # only with month
kind: zine              # stored as slug values (see §4.1)
relation: made
one_line: My very first zine, inspired by Henri Matisse
status:                 # half-baked | ongoing | resting | (blank)
part_of:                # slug of the parent entry, or blank
where: salida
materials: risograph on paper
people: []
topics: []
picture: /media/zine-queen-cover.jpg
media: []               # image paths and/or YouTube URLs
action:                 # or blank
  text: Download PDF
  link: /media/zine-queen.pdf   # full https:// URL or a site path starting with /
layout: auto            # auto | wall-label | thing-itself | thread | custom
visibility: published   # draft | published
added: 2026-12-06       # set once, on creation
---

The story goes here as normal paragraphs. May be empty.
```

The **filename is the slug and the permanent address.** Renaming the title never renames the file. If a slug is taken, add `-2`. Slugs: lowercase letters, digits and hyphens only, and not in `RESERVED_SLUGS`.

**Media rule:** each `media` item is either a **YouTube video** (the value starts with `https://www.youtube.com/`, `https://youtube.com/` or `https://youtu.be/`) or an **image** (a path under `/media/` ending in `.jpg`, `.jpeg`, `.png`, `.gif` or `.webp`). Anything else is a build error. PDFs and other downloads go in `action`, never in `media`.

**Image files:** `picture` and image `media` paths are `/media/<file name>` and must match a file in `src/assets/media/` (any capitalization of the extension). For a published entry, a missing file is a build error; drafts are skipped. Every upload is also served as-is at `/media/<file name>`, so `action` links to PDFs work.

---

## 4. The schema (`src/content.config.ts`)

Sketch. Verify exact Astro APIs against the current Astro docs at build time.

```ts
import { defineCollection, z, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { KINDS, RELATIONS, STATUSES, PLACES, SEASONS, LAYOUTS } from './lib/vocab';

const daysIn = (y: number, m: number) => new Date(y, m, 0).getDate();
const isLink = (v: string) => /^https?:\/\//.test(v) || v.startsWith('/');
const isMedia = (v: string) =>
  /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(v) || /^\/media\/.+\.(jpe?g|png|gif|webp)$/i.test(v);

const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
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
    visibility: z.enum(['draft', 'published']).default('draft'),
    added: z.coerce.date(),
  }).superRefine((e, ctx) => {
    if (e.season && e.month) ctx.addIssue({ code: 'custom', message: 'Pick a season OR a month, not both' });
    if (e.day && !e.month) ctx.addIssue({ code: 'custom', message: 'A day needs a month' });
    if (e.month && e.day && e.day > daysIn(e.year, e.month)) ctx.addIssue({ code: 'custom', message: 'That day does not exist in that month' });
    if (e.visibility === 'published' && !e.one_line) ctx.addIssue({ code: 'custom', message: 'One line is required to publish' });
  }),
});

const collectionsCol = defineCollection({
  loader: glob({ pattern: '**/*.yml', base: './src/content/collections' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    mode: z.enum(['rule', 'picks']),
    rule: z.object({                      // all conditions must match
      kind: z.array(z.enum(KINDS)).optional(),
      relation: z.enum(RELATIONS).optional(),
      status: z.enum(STATUSES).optional(),
      where: z.array(z.enum(PLACES)).optional(),
      topic: z.string().optional(),
      has_pieces: z.boolean().optional(),   // for the Threads collection
      has_people: z.boolean().optional(),   // for Friends' websites
    }).optional(),
    picks: z.array(reference('entries')).optional(),
  }),
});

const home = defineCollection({
  loader: file('./src/content/home.yml'),   // single file; verify file() loader shape in current Astro docs
  schema: z.object({
    favorites: z.array(reference('entries')),
    rooms: z.array(reference('collectionsCol')),
  }),
});

// Astro looks for an export named `collections`
export const collections = { entries, collectionsCol, home };
```

### 4.1 Vocabulary values (decided)

**Stored values are slugs; display names come from one map.** Files never contain spaces or capitals in strict fields. The words in the spec are the display labels. Renaming a label later never touches content files.

`lib/vocab.ts`:

```ts
export const KINDS = ['website','web-art','app','video','writing','zine','print','cutout','photo','music','game','physical-build','trip','club','campaign'] as const;
export const PLACES = ['san-diego','salida','denver','on-the-road'] as const;
export const RELATIONS = ['made','loved'] as const;
export const STATUSES = ['half-baked','ongoing','resting'] as const;
export const SEASONS = ['spring','summer','fall','winter'] as const;
export const LAYOUTS = ['auto','wall-label','thing-itself','thread','custom'] as const;
export const RESERVED_SLUGS = ['everything','collections','c','media','404','about','_astro'];

export const LABELS: Record<string,string> = {
  'web-art':'web art', 'physical-build':'physical build',
  'san-diego':'San Diego', 'salida':'Salida', 'denver':'Denver', 'on-the-road':'on the road',
  // any value not listed displays as-is
};
export const label = (v: string) => LABELS[v] ?? v;
```

**Adding a kind or place = one line here (plus its label if it has a space or capital) and the same option in `.pages.yml`.**

---

## 5. Build-time checks

**Hard errors (the build fails, nothing deploys):**
- Any schema violation above (bad kind, bad date, season + month, missing one line on a published entry, malformed action URL).
- `part_of` points to a missing entry, to itself, or creates a loop (A → B → A).
- An entry slug is in `RESERVED_SLUGS` or isn't lowercase-hyphen format.

**How these run:** `lib/entries.ts` exports one loader, `getAllEntries()`, which every page uses to get entries. The first time it runs, it calls `validateAll()`, which checks slugs, `part_of` references and loops, and collection picks, and **throws** on the first problem. Because every page imports it, `astro build` fails before anything deploys. Pages must never read the content collection directly and skip this loader.
- A collection `picks` item, or a Home favorite or room, doesn't exist.

**Warnings only (`scripts/check.mjs`, printed as a report; never blocks and never edits):**
- Near-duplicate topics (`slackline` / `slacklining` / `Slackline`).
- People name variants (`Meg` / `meg` / `Megan`).
- Published entries with no picture (allowed, just reported).
- Website entries with no action link; video entries with no YouTube link.
- Possible typos in titles / one lines (spell-check).

Run with `npm run check`. The report lists entry, field and problem. No suggestions.

---

## 6. Derived data (`src/lib/`)

All computed at build time from the files.

- **`published()`**: all entries with `visibility: published`. Drafts never reach any page.
- **`whenText(e)`**: `2026` · `Summer 2026` · `August 2026` · `August 6, 2026`. Short month form (`Aug 2026`) for river rows.
- **`sortKey(e)`**: `year*10000 + (month ? month*100 + (day ?? 99) : season ? midMonth*100 + 98 : 0)`, where midMonth is spring 4 · summer 7 · fall 10 · winter 1. Ties: `added`, newest first. Sort descending.
- **`piecesOf(slug)`**: published entries whose `part_of` is that slug, sorted by sortKey. **`isThread(e)`** = has ≥ 1 piece.
- **`label(v)`**: display name for any vocab value (§4.1). Every page displays values through it.
- **`mediaType(item)`**: `video` if it's a YouTube URL, else `image` (the media rule in §3).
- **`resolveLayout(e)`**: if `layout` ≠ auto, use it. Else: thread → Thread; kinds `video`, `web-art`, plus `writing`/`photo` when relation is made → ThingItself; everything else, including unknown kinds and all loved entries → WallLabel.
- **`resolveCollection(c)`**: picks → those entries, in order (published only). Rule → every published entry matching all conditions, sorted by sortKey.
- **`collectionsContaining(e)`**: for "appears in".
- **`river()`**: published entries sorted by sortKey, grouped by year. Pieces are placed **indented directly beneath their thread** when the thread is in the same year group. Otherwise they stay in their own position with a "part of" label.

---

## 7. Pages and components

Plain, minimal styling only (system font, black text, white background). No animations, no decorative styling. The design pass comes later.

| Route | Shows (spec reference) |
|---|---|
| `/` Home | Favorites (from `home.yml`), chosen collections, "What I'm up to" (status ongoing), "Lately" (4 most recently added), link to Everything (§10) |
| `/everything` | River rows: title · When · kind · where; plus "loved", "ongoing", "part of" only when they apply. Grouped by year; pieces indented. Filters: made/loved, kind, where, year (§11) |
| `/collections` | All collections: title, intro, count (§12.3) |
| `/c/[slug]` | Title, intro, entries as cards (§12.2) |
| `/[slug]` | Entry page via `resolveLayout` (§12.1): plus "part of", "appears in", "see everything →", back link (to the referrer if internal, else Home) |

**Layouts:**
- **WallLabel (A):** picture/media → title → meta → one line → materials → story → people (plain text) → action button. Every block disappears when empty; no picture = text-only.
- **ThingItself (B):** the thing fills the page (YouTube embed, image, writing body, web-art piece) → slim label strip → one line → story → optional action.
- **Thread (C):** picture → title → meta → one line → story → own media → each piece as a `PieceBlock` (video embedded, images shown, action button, title links to the piece's page).
- **Custom:** `src/custom/<slug>.astro` if it exists; falls back to WallLabel if not.

**Filters on Everything** work without a server: render all rows with data attributes and filter in a small script on the page.

---

## 8. Pages CMS (`.pages.yml`)

Illustrative only. **Check every field type against the current Pages CMS docs before relying on it.**

- **Entries** content type → `src/content/entries`, format: Markdown with frontmatter, filename from title (slugified).
- Field mapping:
  - `title`, `one_line`, `materials`: string
  - body: rich text or markdown (the story)
  - `year`, `day`: number
  - `kind`, `relation`, `status`, `where`, `layout`, `visibility`: select, with options copied from `vocab.ts`. Each option's **stored value is the slug** (`web-art`) and its **label is the display name** (`web art`), if Pages CMS supports value/label pairs; if not, show the slug.
  - **When's middle dropdown:** two selects in the CMS (`season`, `month`), since a single grouped dropdown may not be supported. The schema rejects having both.
  - `people`, `topics`, `media`: lists of strings (media as image/file uploads plus URLs)
  - `picture`: image upload to `src/assets/media` (Pages CMS `media.input`; `media.output` is `/media`)
  - `action`: object (text, link)
  - `part_of`: **a reference/relation field if Pages CMS supports one, otherwise a string holding the parent's slug.** The build check catches typos either way.
  - `added`: date, defaulting to today
- `visibility` defaults to `draft`, so saving never publishes by accident.
- **Filenames:** confirm Pages CMS sets the filename from the title **only on creation** and never renames a file when the title changes. Confirm what it does when a filename already exists; if it doesn't add `-2` itself, the build's duplicate check catches it and Jeff adjusts the slug.
- **Collections** content type → `src/content/collections` (YAML).
- **Home** as a single file → `src/content/home.yml`.

**Known gap:** when Jeff adds a new kind or place, it must be added in both `vocab.ts` and `.pages.yml`. Keep the two lists next to each other in the README.

---

## 9. Migration from the drafts tool

1. **Jeff does first:** in the drafts tool, **Copy all as JSON** and save it as `scripts/drafts.json`.
2. `node scripts/import-drafts.mjs` writes one `.md` per entry:
   - `id` → filename; `partOf` → `part_of`; `line` → `one_line`; `story` → body; `action.text/link` kept.
   - `month`, `season` and `day` carried over if present.
   - Vocab values converted to slugs (`web art` → `web-art`, `Salida` → `salida`, `San Diego` → `san-diego`); topics lowercased.
   - Media items that don't pass the media rule are listed in the output for Jeff to fix.
   - `kind: project` → flag in the output for Jeff to set (`campaign` for Affordable A Line, `club` for Salida Slackline Club).
   - `visibility: published` for complete entries, `draft` otherwise; `added` = the draft's saved date.
3. Run `npm run build` and fix any hard errors, then `npm run check` and review the warnings.

---

## 10. Build order (milestones)

Each milestone is one working session and ends with something you can open and click. **"Jeff does first"** steps need a human (exports, sign-ins, knowledge only Jeff has). The builder must stop and ask for them rather than skip or fake them.

| # | Milestone | Jeff does first | Done when |
|---|---|---|---|
| 0 | Repo setup | Put `docs/SPEC.md` and `docs/PLAN.md` in the repo; create the `redesign` branch | Both docs are in the repo on `redesign` |
| 1 | Astro project + `vocab.ts` + schema + `validateAll()` + 3 hand-written entries | — | `npm run build` passes; a bad kind, a reserved slug (`everything.md`) and a `part_of` loop each make it fail |
| 2 | Import script + all draft entries | Export `scripts/drafts.json` from the drafts tool | All entries build; flagged items (old `project` kinds, bad media) listed and fixed with Jeff |
| 3 | Entry page: three layouts + custom fallback + YouTube embed + action button + no-picture fallback | — | Zine Queen, the slackline video and Salida Slackline Club pages render correctly |
| 4 | Everything page (rows, year groups, indentation, filters) | — | Matches spec §11; drafts absent |
| 5 | Collections (`/collections`, `/c/[slug]`, "appears in") | — | Paper, What I'm up to and Threads resolve correctly |
| 6 | Home | Choose favorites and rooms for `home.yml` (the builder may propose) | Favorites, rooms, What I'm up to, Lately |
| 7 | Pages CMS config | Connect Pages CMS to the GitHub repo (sign-in) | Jeff adds an entry from the dashboard → commit → Cloudflare rebuild → live; filename behavior confirmed (§8) |
| 8 | Hygiene report script | — | `npm run check` prints the warnings list |
| 9 | Redirects | List old URLs from jeffsdigitalworld.com **and** My Half-Baked Ideas | `public/_redirects` maps every old URL to its new page (301); spot-check 5 old links |
| 10 | Acceptance tests (spec §20) | — | All 9 pass |
| 11 | Merge `redesign` → `main` | Review the site | Jeff merges himself |

---

## 11. Rules for the builder (human or agent)

**Do:**
- Treat the spec as the source of truth for structure, fields and behavior.
- Keep code small, plain and readable. Prefer fewer files and fewer dependencies.
- Keep all strict lists in `vocab.ts` only.
- Work on the `redesign` branch; Jeff merges to main himself.

**Don't:**
- Add visual design: no colors beyond black/white/grey, no animations, hover effects, eyebrows, gradients or decorative styling. A plain look is intentional; the design pass is separate.
- Add features not in the spec (search, comments, accounts, analytics, person pages, About page).
- Add a database or server-side runtime.
- Rename, restructure or "clean up" content files beyond what the import script does.
- Change field names, vocab values or URL patterns without Jeff's approval.

---

## 12. Things to verify before or during the build

- [ ] Current Astro content-collection API (loader and `reference()` syntax).
- [ ] Pages CMS: reference/relation field support, select value/label pairs, list fields, image upload path, filename-from-title on creation only, behavior on duplicate filenames.
- [ ] Astro `file()` loader shape for the single `home.yml` file.
- [ ] Cloudflare Pages `_redirects` file format and limits.
- [ ] Cloudflare Pages build command (`npm run build`) and output directory (`dist`).
- [ ] YouTube embeds use the privacy-enhanced domain (`youtube-nocookie.com`) if preferred.
