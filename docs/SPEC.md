# Jeff's Digital World — Information Architecture Spec

**Version:** 1.0 · December 6, 2026
**Owner:** Jeff Livers
**Status:** Structure decided. Visual design intentionally left open.

This document defines how Jeff's Digital World (JDW) is organized: what the content is, how every item is described, how items are grouped, what pages exist, and how a visitor moves through them. It is written so that a person or an agent can build the site's structure from this document alone, without having been part of the conversation that produced it.

It does **not** define the visual design (colors, type, layout styling, illustration). It does **not** prescribe tools, frameworks, a CMS or hosting. Any stack that can store records with the fields below and render the page types below will work.

---

## Contents

1. Background: the problem this solves
2. The core idea in one paragraph
3. Principles
4. Vocabulary (the ontology)
5. The entry: content model
6. Controlled vocabularies (strict lists)
7. Threads and pieces
8. People and friends
9. Collections
10. Home
11. The river ("Everything")
12. Page types and what each one shows
13. Navigation and URLs
14. Time, ordering and status
15. Workflows: adding and maintaining content
16. Rules and decision tests (quick reference)
17. Edge cases, resolved
18. Decision log (what was decided and why)
19. Open questions
20. Build checklist and acceptance criteria
21. Sources and influences
- Appendix A: Field reference card
- Appendix B: Seed data (15 draft entries)

---

## 1. Background: the problem this solves

JDW is Jeff's fun, personal, experimental corner of the internet. It is **not** a portfolio and does not need to sell him; his professional site (jefflivers.com) does that. JDW should feel handmade and personal, not like a template.

The problems with the site before this redesign:

- **It was one long list of projects.** Fine at first, but not a long-term solution. Jeff felt he couldn't build anything new because there was no "box" to put it in.
- **Pre-sorting into categories failed.** Attempts to sort into sections like *projects, gallery, videos, writing* always ended up either too rigid or looking like a generic template grid.
- **Everything linked out.** Most projects are standalone sites, so visitors clicked once and left. It was hard to actually stay on JDW.
- **The content is wildly varied.** A slackline club website, a music-listening page, a plant giveaway, browser art pieces pairing an artwork with a song, short personal videos, blog posts, poems and paintings he loves, friends' websites, zines, hand-cut paper art, linocuts, posters, flyers, a card-game explainer, a community song board, and whatever comes next.

**The goal:** Jeff can make *anything* and it immediately has a natural place on the site, without reorganizing anything, while the site still feels organized to a visitor. All-encompassing, not a junk drawer.

**The key insight:** the boxes were never the real problem. Sorting by *format* (video, writing, gallery) was the problem, because format is the least interesting thing about this work. The slackline club website and the slackline video belong together far more than two random videos do.

---

## 2. The core idea in one paragraph

Every single thing goes into **the river**: one complete list of everything, newest first, which never loses anything. Each thing in the river is an **entry**: one page per thing, with a small set of required fields and many optional ones. Any entry can have **pieces**: other entries that point to it with `Part of`. An entry with pieces is called a **thread**, and it gathers them under one story. **Collections** are curated views that *point at* entries (by a rule or by hand-picking) without owning or moving them; one entry can appear in many collections. **Home** is a special hand-picked collection that acts as the front door. Adding a new thing only ever means writing one entry; everything else updates itself or is changed deliberately later.

---

## 3. Principles

These are the ideas everything else follows from. When a new situation comes up that this spec doesn't cover, decide it with these.

### 3.1 Describe things by properties, not boxes (facets)
A thing doesn't live *in* one category. It *has* properties (what it is, when, where, made or loved, who was involved). Views are built by combining properties. This is faceted classification (S. R. Ranganathan). It is why a new kind of thing never requires a new section.

### 3.2 There are only a few ways to organize anything
Location, Alphabet, Time, Category, Hierarchy (Richard Saul Wurman's LATCH). The old site only used Category. JDW deliberately uses Time (the river, years), Location (places) and Category (kinds) as separate, combinable properties.

### 3.3 Layers that change at different speeds must not be glued together
Stewart Brand's pace layers. JDW has three layers:

| Layer | What it is | How often it changes |
|---|---|---|
| **Intake** (fast) | Writing an entry and adding it to the river | Whenever Jeff makes or finds something |
| **Skeleton** (steady) | The fields and tags that make entries appear in the right views automatically | Rarely; the vocabulary grows on purpose |
| **Skin** (slow) | Home, collection designs, the visual look | Deliberately, on "gardening days" |

**The test:** adding a new thing must only touch the fastest layer. If a new item forces a change to navigation or structure, the layers are glued together and something is wrong.

> Note: the intake/skeleton/skin model and the "river feeds the garden" flow are a synthesis of the sources in §21, not established doctrine.

### 3.4 The stream and the garden
Mike Caulfield's "The Garden and the Stream." The **river** (stream) is chronological and complete; it requires no decisions. **Collections** (gardens) are arranged, connected and curated. JDW uses both: everything enters the river; curation happens separately and later. This removes the "where does this go?" paralysis: *first it goes in the river; plant it in a garden later if you feel like it.*

### 3.5 Decide what your words mean first
Abby Covert, *How to Make Sense of Any Mess*: information architecture is ontology (what things are), taxonomy (where they go) and choreography (how they connect). JDW fixes its vocabulary (§4) before anything else, and every term means one thing only.

### 3.6 An entry page is where the thing happens, not a gate in front of it
Videos play on their entry page. Web art, writing and images show on their entry page. The only deliberate "gate" is for things that live on another website, where the entry page acts as a museum wall label before the visitor chooses to leave.

### 3.7 The river stays honest; relevance is curation's job
The river is a factual record, sorted by fixed facts. Anything about what *matters now* (favorites, current work, featured items) is handled by Home and collections, never by bending the river.

### 3.8 Low friction at intake
Required fields are few. Optional fields may always be blank. Nothing should ever force Jeff to make a judgment call just to add something (e.g., "is this project done?"). Anything can be **saved as a private draft** with only the basics (title, year, kind, relation); the bar for publishing is still low (§5.1).

---

## 4. Vocabulary (the ontology)

Use these words exactly. They are the same words in the content form, the code and conversation.

| Term | Definition |
|---|---|
| **Entry** | One page for one thing. Every thing gets exactly one entry. The basic unit of the site. |
| **The river** | The "Everything" page. Every published entry, threads included, newest first. The complete record. Nothing ever leaves it. "Everything" means everything. |
| **Thread** | Any entry that at least one other entry points to with `Part of`. It keeps its own honest kind (`trip`, `club`, `campaign`…), tells the story and *shows* its pieces. It does not own or store them. Being a thread is a role, not a kind. |
| **Piece** | An entry whose `Part of` field points to another entry (its thread). Still a full, independent entry with its own page. |
| **Collection** | A curated view of entries, defined by a rule or hand-picked. Not an entry. Never appears in the river. Also called a *room* or *garden*. |
| **Home** | A special hand-picked collection with its own layout. The front door. |
| **Tag** | Any value in a strict field (kind, relation, status, where). |
| **Topic** | A loose, free-text tag describing what an entry is *about*. |
| **Strict field** | A field whose values come from a controlled list (§6). Drives rule-based collections, so it must stay consistent. |
| **Loose field** | A free-text field (topics, people, materials). Gives texture; never relied on for core structure. |
| **Wall label** | The informal name for an entry page's descriptive block (title, year, kind, one line), modeled on a museum label. |
| **Draft / Published** | Whether an entry is visible on the site. Drafts are private and may be incomplete. Separate from Status. |
| **Layout** | How an entry page is displayed. Automatic by default (§12.1); can be overridden per entry without changing what the thing is. |
| **Made / Loved** | The two relations. *Made*: Jeff made it, alone or with others. *Loved*: someone else made it, and Jeff keeps it close. |

Words to avoid because they caused confusion: **"label"** for the action button (use *button text*); **"folder"** for collections (collections are playlists, not folders); **"category"** (use *kind*, *topic* or *collection*, whichever is meant).

---

## 5. The entry: content model

Every entry has the same fields. Required fields come first. Optional fields may always be left blank, and a blank optional field must never break a page.

**Saving a draft needs only Title, the year, Kind and Relation.** The one line (and everything else) is required only to publish (§5.2, Visibility). *(Decided Dec 14, 2026: Jeff chose to require year, kind and relation even on drafts.)*

### 5.1 Required fields

| Field | Type | Definition and rules |
|---|---|---|
| **Title** | Text | What a visitor would call it. Short. Generates the entry's permanent address (§13). Avoid repeating information other fields already carry (e.g. prefer "August 6th session" over "Salida Slackline Club August 6th 2026 Video" when the kind is `video` and it is part of the slackline club thread). |
| **When** | Year (required) + optional season *or* month + optional day | When it **started** (or, for loved things, when Jeff found it). As precise as Jeff knows, and no more: `2026`, `Summer 2026`, `August 2026` or `August 6, 2026`. One point in time, never a range. Best guess is fine. Never changes (except to add precision later). Determines the entry's place in the river. Details in §14.1. |
| **One line** | Text, one sentence | Why it exists / why Jeff made it / why he loves it, in his own voice. **The bar is low:** "I thought this was cool" counts. It is not a museum caption or an exhibition application. Write it first; if nothing at all comes, save the entry as a draft. |
| **Kind** | Strict, exactly one | What a visitor would call it, not how it was made. From the kind list (§6.1). |
| **Relation** | Strict | `made` or `loved`. |

**Picture** (one image that stands for the entry) is strongly encouraged but **not required**. An entry without one renders as a clean text-only version (§12.1, fallback). For loved things, use only an image Jeff has rights to use, or none.

### 5.2 Optional fields

| Field | Type | Definition and rules |
|---|---|---|
| **Status** | Strict | Only for things that have a life (they start, continue, end). Values: `half-baked`, `ongoing`, `resting` (§6.3). Leave blank for things that are just things (a poem, a single video, a finished print). Jeff never *has* to end anything. |
| **Part of** | Reference to one other entry | The thread this entry belongs to (§7). At most one. Setting it is what makes the other entry a thread. |
| **Materials** | Free text | What it's physically made of, museum-label style ("hand-cut paper + digital print", "linocut on paper"). Shown to visitors. Fill only when *how it was made* is part of what makes it interesting. Usually blank for videos, writing, websites and loved things. |
| **Where** | Strict-ish list (§6.4) | Where Jeff was when it happened, or when he found it. For loved things it means "where I was" (e.g. the Mary Oliver poem → San Diego). |
| **People** | List of names | Friends involved: made *with* them or made *by* them. One field covers both; context explains which. Ask the person before naming them publicly. |
| **Topics** | List of free-text words | What it's *about* (slackline, community, political, plants, professional, poem). Loose: any words, as many as useful. Mainly for Jeff, to find things and build collections. Lowercase. Tidy up every few months (merge duplicates). |
| **The story** | Long text | Any length, or nothing. |
| **Media** | List of links/files | What is shown **on the entry page**: screenshots, photos, scans, and YouTube links (which are embedded and play on the page). |
| **Action** | Button text + link (a full URL, or a path on this site such as a hosted PDF) | Where a button **takes the visitor off the page**: "Visit the site", "Download PDF", "Buy a copy", "Watch on YouTube". |
| **Layout** | `auto` (default) · `wall label` · `thing itself` · `thread` · `custom` | How the entry page is displayed. **Leave on `auto` almost always**; the site picks from the kind (§12.1). Override only when display should differ from what the kind implies (e.g. a game that runs on JDW shown as `thing itself`). `custom` means a hand-built page for that one entry: an escape hatch, not routine. |
| **Visibility** | `draft` (default when saved) · `published` | Drafts are private, may be incomplete and never appear anywhere on the site. Publishing requires the required fields (§5.1). Independent of Status: `half-baked` is a *public* status ("an idea I'm sitting on"); `draft` means "not on the site yet." |

### 5.3 Media vs. Action (frequently confused)

- **Media** = shown on the page. **Action** = button that leaves the page.
- **Each media item is either a YouTube link (shown as an embedded video) or an image.** Downloads such as PDFs always go in Action.
- **A website:** Media = screenshots. Action = "Visit the site" → the site's URL.
- **A video:** Media = the YouTube link (embedded, plays on the page). Action = optional "Watch on YouTube".
- **A zine:** Media = scans of pages. Action = "Download PDF" or "Buy a copy".

### 5.4 System fields (not entered by hand)

| Field | Purpose |
|---|---|
| **ID** | Unique and immutable, assigned at creation. Never shown to visitors; never changes, even if the title or address changes. All references (`Part of`, collection picks) use the ID. |
| **Address (slug)** | Generated from the title once, at creation. Permanent. Collision-safe: if the slug is taken, a suffix is added (`/zine-queen-2`). |
| **Date added** | When the entry was first saved. Used for tie-breaking order and "lately". |
| **Date updated** | When the entry was last changed. |

---

## 6. Controlled vocabularies (strict lists)

Strict lists keep rule-based collections reliable. They are **not frozen**: new values are added *on purpose*, after checking that nothing on the list already fits.

### 6.1 Kind

Current list:

`website` · `web art` · `app` · `video` · `writing` · `zine` · `print` · `cutout` · `photo` · `music` · `game` · `physical build` · `trip` · `club` · `campaign`

Rules:
- **Exactly one kind per entry.** If it feels like two, choose what a visitor would recognize first; put the rest in Materials, the story or Topics.
- **Kind is what it is, not how it was made.** Holiday cards that are partly hand-cut and partly digital are kind `print`, materials "hand-cut paper + digital, holiday card".
- **`print` covers anything printed on paper**: flyers, posters, cards, linocuts and other art prints. Materials says which ("linocut on paper", "digital print, flyer", "holiday card"). This follows the museum/archive convention of a broad object type plus a materials/format note (archives file flyers, cards and posters together as printed matter, or ephemera). `card`, `flyer` and `poster` were merged into `print` for this reason.
- **`zine` and `cutout` stay separate from `print`**: a zine is a booklet visitors clearly call a zine, and hand-cutting is its own way of making, not printing. (A cutout may still be folded into `print` later with materials "hand-cut paper" if the distinction stops mattering.)
- A flyers-only (or posters-only) view, if ever wanted, comes from a topic, not a kind.
- **One word per idea.** Always `video`, never also `videos`, `film` or `clip`.
- **Adding a kind** (e.g. `glass` if Jeff gets into glassblowing): allowed any time, deliberately. Check the list first. Then add it everywhere the list is defined.
- **Every kind, including a brand-new one, has a default layout.** Any kind the site doesn't specifically know uses the wall label layout (§12.1). Adding a kind must never require a new template.
- **Promoting a topic to a kind:** if a topic becomes a real thread (e.g. many poems), it can become its own kind. Until then, poems are kind `writing` with topic `poem`.
- `web art` covers any one-page art piece or experiment built for and displayed in the browser, including "completely experimental interactive webpages".
- There is **no `project` kind.** Things that gather pieces get honest kinds (`trip`, `club`, `campaign`); being a thread comes from pieces pointing at them (§7). Add similar kinds on purpose as needed (e.g. `event`).

### 6.2 Relation
`made` · `loved`. No other values. (A third value, `friend`, was considered and rejected; see §8.)

### 6.3 Status
`half-baked` → `ongoing` → `resting`. Optional.
- `half-baked`: an idea, not started (or barely). Honors "My Half-Baked Ideas," the old site being merged into JDW.
- `ongoing`: still alive or growing.
- `resting`: finished, ended or paused. A thing ending does not make it stop fitting; the ending becomes part of its story.
- Blank: the thing doesn't have a lifecycle (most single objects, all loved things).

### 6.4 Where
`San Diego` · `Salida` · `Denver` · `on the road`. New places are added as life happens. Keep spelling consistent.

---

## 7. Threads and pieces

### 7.1 The problem
Some things are "the same but separate." The Salida Slackline Club has a website, a video and a flyer. Each should be able to appear on its own (the video belongs in a "Videos" collection), but they also belong together, and visitors shouldn't have to click through several pages to see them. The same is true of a trip (Mexico 2026: photos, videos, a write-up) and a campaign (Affordable A Line: a website, a flyer, a board email).

### 7.2 The solution: any entry can have pieces
- **Each piece is its own entry** with its own kind, page and permanent address.
- **The parent is also an ordinary entry** with an honest kind that says what it is: `club`, `trip`, `campaign`, etc. It has a title, year, one line, story, picture and (optionally) its own Media like any entry.
- **Each piece sets `Part of`** to the parent. This is the only link between them and the single source of truth. There is no separate "pieces" list on the parent.
- **A thread** is the name for any entry that at least one other entry points to with `Part of`. Being a thread is a *role*, not a kind: it comes from pieces pointing at it, and nothing extra is filled in.
- **The thread's page shows its own media and then its pieces inline**: videos play right there, images display right there, website pieces show their button going straight out. No intermediate pages are required.
- **Each piece's page links back**: "part of Salida Slackline Club →".

```
/salida-slackline-club            ← club entry (a thread: the story)
/slackline-video                  ← video entry,   Part of: salida-slackline-club
/slackline-flyer                  ← print entry (flyer), Part of: salida-slackline-club
/slackline-website                ← website entry, Part of: salida-slackline-club
```

The thread **shows** its pieces; it doesn't **own** them. Pieces' addresses never contain the thread's name.

### 7.3 Making a thread
- **Order doesn't matter.** Usually the parent is created first and each piece picks it in its `Part of` dropdown as the piece is added.
- **If the pieces already exist**, create the parent, then edit each piece and set `Part of`. (A rare, one-time cost. A "pieces" picker on the parent was considered and rejected to keep the model to one field.)
- `Part of` can be changed or cleared at any time.

### 7.4 What gets its own entry vs. what is media
**Test:** would you ever want to point at it by itself (put it in a collection, see it in the river, link to it on its own)? If yes, it's an entry. If it only makes sense as part of a bunch, it's media.

- **Mexico 2026 trip:** the trip is an entry (kind `trip`, Where = Mexico). Its photos go in the trip's own **Media** as a gallery, not as 80 separate entries. Each video is its own entry with `Part of: Mexico 2026` (videos stand on their own and belong in the Videos collection). A write-up is a `writing` entry, part of the trip. A single standout photo can be promoted to its own `photo` entry, part of the trip.
- **Lighter option:** a small trip with only photos can be one entry (kind `photo`, all pictures in Media). It becomes a thread once a video or write-up joins it.

### 7.5 Thread vs. collection
| | Thread | Collection |
|---|---|---|
| What it is | Something that *happened* or exists (a trip, a club, a campaign) | Jeff's *curation* |
| Is it an entry? | Yes, with its own honest kind | No |
| Has a year, story, picture, media? | Yes | Has a title and intro only |
| In the river? | Yes, with its pieces shown beneath it (§11) | Never |
| Membership | Entries whose `Part of` points to it | A rule or a hand-picked list |
| Can appear in collections? | Yes (e.g. the "Threads" collection) | No |

### 7.6 Status on threads and pieces
Status can be set on a thread and on its pieces independently. Recommended practice (see §19): set status on the thread and leave pieces blank unless a piece's life genuinely differs.

---

## 8. People and friends

- **People** is a loose field on entries (§5.2). It holds friends' names, whether Jeff made something *with* them or the thing was made *by* them.
- **Friends' websites** are ordinary entries: kind `website`, relation `loved`, People = the friend, Action = "Visit their site". They are gathered in a collection called **Friends' websites**.
- **No person pages.** Names in People display as plain text on entry pages; they do not link anywhere. (Person pages were considered and removed; see §18, #40.)
- **Consent:** ask friends before naming them publicly.

Why not a `friend` relation? *Made* and *loved* describe Jeff's relationship to a *thing*; *friend* describes a *person*. Mixing them breaks the field's meaning. The People field plus a collection highlights friends better than a third relation would.

---

## 9. Collections

### 9.1 What a collection is
A saved view of entries plus a short intro. A playlist, not a folder. Collections **point at** entries; they never contain, move or remove them. An entry can be in any number of collections. Deleting or changing a collection never affects entries.

### 9.2 Two kinds of collection

| | Rule-based | Hand-picked |
|---|---|---|
| Membership | Every entry matching a rule on strict fields (optionally topics) | An explicit, ordered list of entries |
| Maintenance | Fills itself as entries are added | Changed deliberately |
| Example | Paper = kind is zine, print or cutout | The Salida Year = these 4 entries, in this order |

### 9.3 Collection fields
```
COLLECTION
Title     — e.g. "Paper"
Intro     — a sentence or two in Jeff's voice
Mode      — rule | picks
Rule      — conditions on strict fields (kind, relation, status, where, year),
            optionally topics or people
Picks     — ordered list of entries (if mode = picks)
Order     — newest first (default for rule-based) | as picked
Address   — /<collection-slug>  (see §13)
```

### 9.4 Starter collections
| Collection | Mode | Rule / picks |
|---|---|---|
| What I'm up to | rule | status = ongoing |
| Threads | rule | entries that have at least one piece |
| Websites | rule | kind = website AND relation = made |
| Paper | rule | kind in (zine, print, cutout) |
| Videos | rule | kind = video |
| Writing | rule | kind = writing AND relation = made |
| Things I love | rule | relation = loved |
| Friends' websites | rule or picks | kind = website AND relation = loved AND People not empty (or hand-picked) |
| The Salida year | picks | hand-picked entries from that chapter |

Start with one or two collections at launch; add more as clusters appear. Collection names are never permanent decisions.

### 9.5 Rooms: per-collection style (structural requirement only)
The structure must allow **each collection to have its own look** (like rooms in a museum), at three possible levels: repaint (own colors/type), change the furniture (own card style), or a fully custom exhibit page that still pulls the same entries. What each room looks like is a design decision outside this spec. Two structural rules:
1. **Wayfinding stays constant across rooms**: the same navigation and "back" link everywhere, so visitors never get lost.
2. **Undecided:** whether an entry page opened from a room inherits that room's look or always uses a neutral style (§19).

---

## 10. Home

Home is a special hand-picked collection with its own layout. It is the front door; visitors should land in a curated space with the river one click away.

Home contains, in some arrangement:
- **Favorites:** a hand-picked set of entries.
- **The rooms:** links to a chosen set of collections.
- **What I'm up to:** the `status = ongoing` collection, which surfaces current work automatically.
- **Lately:** the few most recently published entries, pulled automatically from the river.
- **A clear link to Everything.**

The visual concept for Home is open. (A spatial "world" with collections placed around a globe was explored and is a candidate direction, but is not part of this spec.)

---

## 11. The river ("Everything")

- Lists **every published entry, threads included.** "Everything" means everything: an entry never leaves the river, including when it later becomes a thread. (Earlier versions hid threads; that was reversed because an entry like "Mexico 2026" would vanish the day a video from the trip was added. See §18, #31.)
- **Duplication is handled in presentation, not data.** When a thread and its pieces appear near each other in the list (e.g. the same year group), the pieces are shown **indented beneath their thread**. Pieces that appear elsewhere in the list (e.g. a different year) carry a "part of [Thread title]" label linking to the thread.
- Optional display control: a toggle to collapse threads (show the thread row only) or expand them (show pieces beneath). Default: expanded.
- **Order:** by When, newest first, using the sort rules in §14.1; ties broken by date added, newest first. A piece that sits beneath its thread follows the thread's position.
- Grouped visually by year.
- **Filters** (all built from fields, combinable): relation (made/loved), kind, where, year, people. Topics may be offered as a filter but are not required.
- **Rows are minimal.** The river is an index for scanning, not a gallery. Keeping it uncluttered is a priority: show only what helps a visitor decide whether to click. Pictures and longer text belong on Home, collections and entry pages.
- **Each row shows, in this order:**
  1. **Title**: the link, and the only clickable part.
  2. **When**: as entered, with short month names ("Aug 2026", "Summer 2026", "2026").
  3. **Kind**.
  4. **Where**, if set. Indented pieces omit it when it matches their thread's.
  5. **"loved"**, only on loved entries (made is the default and gets no label).
  6. **"ongoing"**, only if that is the status.
  7. **"part of [Thread]"**, only when the piece is not indented beneath its thread.
- **Never in rows:** the one line, topics, people, materials, thumbnails. They are one click away on the entry page.
- If rows ever feel cluttered, cut in this order: Where, then "ongoing". Title, When and Kind always stay.
- A compact/detailed toggle (detailed adds the one line as a quiet second line) is a possible later addition, not v1.
- On narrow screens, the meta line wraps beneath the title.

```
2026 ───────────────────────────────────────────────
Mexico 2026                    Aug 2026 · trip · Mexico
   Mexico travel video         Aug 2026 · video
How to Play Fishbowl           Summer 2026 · website · Denver
Salida Slackline Club          2026 · club · Salida
   August 6th session          Aug 6, 2026 · video
   Club website                2026 · website
Zine Queen                     2026 · zine · Salida
2025 ───────────────────────────────────────────────
The Journey, Mary Oliver       2025 · writing · San Diego · loved
```
- Drafts never appear.
- **Never** reordered for relevance; never edited for curation.

---

## 12. Page types and what each one shows

### 12.1 Entry page: layouts
With **Layout = `auto`** (the default), the layout is chosen from kind, relation and whether the entry has pieces, as below. The optional Layout field (§5.2) overrides this per entry. **Any kind not listed below, including new kinds, uses Layout A.**

| Layout | Used for | What it shows |
|---|---|---|
| **A. Wall label (lives elsewhere)** | Kinds that live on another site or are physical: `website`, `app`, `game` (if external), `zine`, `print`, `cutout`, `physical build`, `photo`/`music` when loved; **all loved entries** | Title → meta line (year · kind · where · status) → one line → picture/media → materials (if set) → story (if set) → people → **Action button** |
| **B. The thing itself (lives on JDW)** | `video` (embedded), `web art`, `writing` (made), `photo` (made) | Title → meta line (year · kind) → one line → the thing fills the page (embedded video, the art piece, the text, the image) → story, people, optional action ("Watch on YouTube") |
| **C. Thread** | Any entry that has pieces, whatever its kind (takes priority over A and B in `auto`) | Title → meta → one line → picture → story → the thread's own Media (e.g. a photo gallery) → **each piece inline** (videos embedded and playable, images shown, website pieces with their button), each with a link to the piece's own page |

Every entry page also shows:
- "part of [Thread] →" if `Part of` is set.
- "appears in: [collections]" (all collections that include it).
- Topics (optional to display).
- A back link that returns to wherever the visitor came from (not to a fixed parent). **If the visitor arrived directly** (e.g. from a shared link), the back link goes to **Home**, the front door that orients a newcomer. Everything is a deeper, "level 2" place for interested visitors, so it is not the default.
- A quiet "see everything →" link below "appears in", so curious visitors still have the deeper path.

**Title first, in every layout.** The title, meta line and one line always open the page; the picture, media or the thing itself comes after them. *(Decided Dec 17, 2026: Jeff wanted the title on top across the board, writing included.)*

**Wireframe: Layout A (wall label).** Every block marked "only if set" disappears when empty.

```
┌──────────────────────────────────────────────┐
│ ← home                                       │
│ Zine Queen                                   │  ← title
│ 2026 · zine · Salida                         │  ← meta line
│ My very first zine, inspired by Henri        │  ← one line
│ Matisse.                                     │
│ ┌──────────────────────────────────────────┐ │
│ │        [ picture or media ]              │ │
│ │  (screenshots, scans, photos; swipe      │ │
│ │   if there's more than one)              │ │
│ └──────────────────────────────────────────┘ │
│ Materials: risograph on paper                │  ← only if set
│ [the story, as plain paragraphs]             │  ← only if set
│ with Meg                                     │  ← only if set
│ [ Download PDF ↗ ]                           │  ← action, only if set
│ part of Salida Slackline Club →              │  ← only if set
│ appears in: Paper · The Salida year          │
│ see everything →                             │
└──────────────────────────────────────────────┘
```

**No-picture fallback:** the picture block disappears. An entry with only the required fields (title, meta line, one line, "appears in") still renders as a clean, complete page.

**Loved writing (poems, etc.)** uses Layout A, not B: Jeff's one line about why it matters, at most a short excerpt, and a link to the real work. Never host a full copyrighted work. The same applies to loved photos, paintings and albums.

### 12.2 Collection page
Title → intro → its entries (as cards or rows; design open). Back link to Home.

### 12.3 Collections index
A list of all collections with a short intro and count.

### 12.4 Everything (the river)
See §11.

### 12.5 Click paths that must work
- Home → Paper → Zine Queen → Download/Buy (or the zine's scans on the page).
- Home → Videos → a video's entry → plays on the page (one click, then play).
- Everything → a slackline piece → "part of Salida Slackline Club" → thread page with all pieces inline.
- Thread page → website piece → button straight to the external site.

---

## 13. Navigation and URLs

### 13.1 Navigation
Two acceptable patterns (choice is a design decision):
- **Tiny:** `everything · collections` (calmest; never needs changing). An `about` link is added when the About page arrives (post-MVP).
- **By relation:** `stuff I made · stuff I love · friends · everything`.

Rule: navigation must never need to change when an entry is added.

### 13.2 Addresses
- **Entries:** `/<entry-slug>`, generated from the title at creation (lowercase, hyphens, no punctuation). **Permanent.** Never includes a collection or thread name. (`/fall-zine`, not `/zines/fall-zine`.) If an entry is renamed, keep the old address or redirect it.
- **Collections:** `/c/<collection-slug>`. Cannot collide with entry slugs.
- **Reserved slugs:** entries share the top level with site pages, so these can never be entry slugs: `everything`, `collections`, `c`, `media`, `404`, `about` (reserved now for the post-MVP About page), plus anything the build tool uses internally. Using one is an error.
- **Old URLs:** every URL from the previous Jeff's Digital World and from My Half-Baked Ideas redirects (permanently) to its new page, so existing links keep working.
- **Everything:** `/everything`. **Collections index:** `/collections`. **About:** `/about` (post-MVP).
- Back links follow the visitor's actual path, since an entry can be reached from many places. With no path (a direct arrival), they go to Home.

---

## 14. Time, ordering and status

- **When = the moment it started.** One point in time, as precise as Jeff knows. This was chosen over a start/end range because ranges forced an "is this done?" decision for every ongoing thing, adding friction.
- **River position** comes from When, so the river never needs maintenance.

### 14.1 The When field: variable precision

Jeff wants to show *when in the year* something happened without having to look up the exact date of every entry. So When is exactly as precise as what's entered.

**Input (no free text, so nothing has to be guessed):**

```
When   year required, the rest only if you know it
[ 2026 ]  [ — just the year           ▾ ]  [ day ]
            Season: Spring · Summer · Fall · Winter     ← day box appears only
            Month:  January … December                     after a month is picked
```

- **Year**: a 4-digit number. Required to publish.
- **One dropdown** holding both groups: "— just the year" (default), a Season group and a Month group. Season and month are mutually exclusive by design.
- **Day**: shown only when a month is picked; 1–31.
- Because season and month are picked from a list, spelling and capitalization can never vary ("Summer 2026" vs "summer 2026" is impossible).

**Stored as** separate values (year; season *or* month; day), never as display text.

**Displayed as** text generated from the stored values:

| Entered | Displays |
|---|---|
| 2026 | 2026 |
| 2026 + Summer | Summer 2026 |
| 2026 + August | August 2026 |
| 2026 + August + 6 | August 6, 2026 |

**Sorted** by fixed rules (no machine learning or guessing):

| Precision | Sort position within its year |
|---|---|
| Full date | At that date |
| Month only | In that month, after entries of the same month that have a day |
| Season only | As the season's midpoint month: Spring = April, Summer = July, Fall = October, Winter = January |
| Year only | After everything in that year that has a month or season |

Remaining ties: date added, newest first. Newest first, a year reads: August 6 → August → Summer → … → year-only entries last. Being vague costs nothing; adding precision later just moves the entry to a more exact spot.

**Convention:** this follows the idea of the Library of Congress's Extended Date/Time Format (EDTF), used by libraries and archives for dates of varying precision (year, month, day, season). Strict EDTF conformance is not required. An "approximate" marker (displayed as "c. 2026") is a possible later addition, not part of v1.
- **Old but current work** (started in 2020, still going) sits at 2020 in the river. That is correct. It is surfaced by:
  1. Displaying it as "2020 · ongoing" wherever it appears.
  2. The rule-based "What I'm up to" collection (status = ongoing), shown on Home.
- **Old but relevant finished work** is surfaced by curation (Home favorites, collections), never by changing its year.
- **End years** may be added later as an optional field without breaking anything. Not part of v1.

---

## 15. Workflows: adding and maintaining content

### 15.1 Adding a thing (intake)
1. Write the **one line** first.
2. Fill Title, When (at least the year), Kind, Relation.
3. Optionally: Status, Part of, Where, Materials, People, Topics, Story, Media, Action.
4. Save. Entries save as **drafts** by default; a draft needs only title, year, kind and relation.
5. Publish when ready (requires the required fields). It is now in the river and in every rule-based collection it matches. Nothing else needs to change.

The intake form should: show required fields first and keep optional fields collapsed; use dropdowns for strict fields, with an explicit "+ add a new kind" option; offer existing places as suggestions; list existing entries in the "Part of" dropdown (any entry can be a parent, but never the entry itself or one of its own pieces); accept topics as comma-separated text; **suggest existing names** when entering People, so spellings stay consistent; offer a Save draft action separate from Publish.

### 15.2 Things with pieces
Create the parent entry (with its honest kind) first, then each piece with `Part of` set. If the pieces already exist, edit each one and set `Part of` (§7.3).

### 15.3 When something changes
- **Same thing evolving** (e.g. "What music I'm listening to" goes from a list to an interactive board where friends add songs): **edit the entry.** Keep its title, address and year. Update status, story, kind (only if a visitor would now call it something else, e.g. `website` → `app`) and topics.
- **Different enough that the old version deserves its own memory:** create a new entry and connect them by making one a piece of the other, or both pieces of a new thread.

### 15.4 Gardening (occasional, deliberate)
- Make, rename or retire collections.
- Change Home's favorites and rooms.
- Tidy topics (merge duplicates).
- Review half-baked and ongoing statuses (optional, never required).

### 15.5 Sorting exercise (how the structure was validated)
Jeff wrote every item on an index card, filled in tags for a sample without referring to the planned structure, then sorted the cards into piles in several ways (by place, by material, by people). The tags that emerged naturally matched the facets above, plus one new facet (purpose/theme), which became Topics. Repeat this when the vocabulary feels wrong.

---

## 16. Rules and decision tests (quick reference)

1. **One thing = one entry.** If it has pieces, the pieces are entries too, with Part of pointing to the parent, which makes the parent a thread.
2. **An entry page is where the thing happens, not a gate.** The only gate is for external things, on purpose.
3. **Kind is what a visitor would call it, not how it was made.** How it was made goes in Materials.
4. **Exactly one kind per entry.** Add new kinds on purpose; check the list first.
5. **Strict fields keep collections reliable; loose fields give texture.** A topic is never a kind.
6. **Blank optional fields are always fine.** If filling a field feels forced, leave it blank.
7. **Write the one line first, and keep the bar low.** "I thought this was cool" counts. Nothing yet? Save a draft.
8. **When = when it started, as precise as you know.** Year required; season, month and day only if known.
9. **Relevance is curation's job.** The river stays honest, and "Everything" means everything, threads included.
10. **Collections point; they never own.**
11. **Adding a thing touches only the intake layer.** If it forces a structural change, something is glued together.
12. **Loved things:** Jeff's words, a link to the real thing, at most a short excerpt.
13. **Ask before naming friends.**
14. **New word?** Ask: is it a new kind, or a story detail / topic? Usually it's a story detail.
15. **Display is not identity.** To change how something is shown, change its Layout, not its Kind.
16. **Draft is not a status.** Draft = not on the site yet. Half-baked = on the site, as an idea.

---

## 17. Edge cases, resolved

| Case | Resolution |
|---|---|
| A poem Jeff loves | Kind `writing`, relation `loved`, topic `poem`, no status, Where = where he found it. Layout A. Excerpt + link only. |
| Holiday cards (part hand-cut, part digital) | Kind `print`, relation `made`, materials "hand-cut + digital, holiday card". |
| A flyer or poster | Kind `print`; Materials names the format ("digital print, flyer"). |
| An entry becomes a thread later (Mexico 2026 gets a video piece) | It stays in the river; the video is shown indented beneath it (§11). |
| A game that runs directly on JDW | Kind `game`, Layout `thing itself` (or `custom`). |
| Writing that is also an interactive art experience | Keep Kind `writing` (or `web art`, whichever a visitor would call it) and set Layout `custom`. |
| A website later migrated into JDW itself | Keep its kind; change Layout to `thing itself` or `custom`. |
| An entry with no picture | Text-only fallback (§12.1). |
| Something worth capturing but not ready | Save as a draft. |
| A visitor arrives on an entry from a shared link | Back link goes to Home. |
| A linocut | Kind `print`, materials "linocut on paper". |
| A favorite album | Kind `music`, relation `loved`. |
| A photograph Jeff loves (not his) | Kind `photo`, relation `loved`. Link to the source; don't host it without rights. |
| A friend's website | Kind `website`, relation `loved`, People = friend, Action = their URL. In "Friends' websites". |
| A discontinued project | Its own kind (e.g. `website`), status `resting`. |
| An unfinished idea | Kind = what it will become (or best guess), relation `made`, status `half-baked`. |
| A completely experimental interactive webpage | Kind `web art`. |
| The Colorado Trail (a trip with video, photos, writing) | An entry of kind `trip` (a thread); videos and writing as pieces, photos in its Media. |
| Mexico 2026 trip with photos and videos | Kind `trip` (a thread). Photos in its own Media; each video its own piece; a standout photo may become its own `photo` piece (§7.4). |
| The Salida Slackline Club (website + video + flyer) | Kind `club` (a thread), status `resting`, with three pieces (§7). |
| Slackline club ended / plant marketplace done | Status `resting`. Still fully belongs; the ending is part of the story. |
| Jeff gets into glassblowing | Add kind `glass` deliberately. |
| Lots of poems later | Promote topic `poem` to its own kind and update the few entries. |
| A video that lives on YouTube | Media = YouTube link, embedded and played on the entry page. Optional "Watch on YouTube" action. One click from any collection, then play. |
| A website's link | Goes in Action (button text + link), not Media. Screenshots go in Media. |
| Materials for a poem or video | Leave blank. |
| A project from 2020 that's still going | Year 2020, status `ongoing`. Shown as "2020 · ongoing"; surfaced by "What I'm up to". |
| A project from 2020–2026 that's finished | Year 2020, status `resting`. Sits at 2020 in the river. Feature it via curation if wanted. |
| jefflivers.com (the professional site) | Kept as an entry: kind `website`, relation `made`, topic `professional`, Action = jefflivers.com. |
| "What music I'm listening to" becomes interactive | Edit the same entry (§15.3). |

---

## 18. Decision log (what was decided and why)

Captured from the working session, including Jeff's own comments and reversals.

1. **Don't start from categories.** Pre-sorted sections (projects/gallery/videos/writing) had failed repeatedly. Format-first sorting was identified as the root problem.
2. **Facets over boxes.** Items are described by properties; views combine properties.
3. **The river is the baseline architecture.** Jeff: "I am locked in on the stream being the baseline architecture of the site. Everything being an entry into the stream." An "Everything" page lists all of it chronologically.
4. **Every thing gets an entry page (wall label).** Jeff noticed other sites he likes do this: an intermediate page before linking out, sometimes in-depth, sometimes short. This fixes the "everything links out and nobody stays" problem.
5. **Same template, optional depth.** A minimum is required; everything else is optional.
6. **Collections are playlists, not folders,** and come in rule-based and hand-picked kinds. Curation happens later and separately from intake.
7. **Relation = made / loved.** Jeff liked the distinction.
8. **Friends: not a relation.** First proposed as a third relation, then as a separate "person" noun. Settled (Jeff's proposal) as: a People tag on entries, plus friends' websites as `loved` entries gathered in a "Friends' websites" collection.
9. **Status is optional.** Jeff: "What is the status of a poem that I found? Status should be saved for active projects." Values use Jeff's word `ongoing` (not "alive"), plus `resting`, plus `half-baked` (added as a nice-to-have, not to derail anything).
10. **Parent entries with pieces** (originally called projects; see #28). Jeff wanted pieces (like the slackline video) to show on their own in collections without forcing visitors through the whole project, but also didn't want extra clicks. Solved by pieces being independent entries and the project page showing pieces inline. URL structure confirmed: `/salida-slackline-club` for the project, pieces at their own addresses.
11. **River shows pieces, not their parents.** Jeff leaned toward showing only the pieces, each labeled "part of ___", rather than duplicating the project in the list.
12. **Videos embed on the entry page.** Jeff wanted videos to go to YouTube but didn't want videos → video page → YouTube. Embedding makes it one click then play, and Jeff preferred keeping a consistent structure over special-casing.
13. **Materials field added** (museum-label style), optional. Jeff noted it doesn't fit poems or videos; resolved by leaving it blank there.
14. **Topics added as a loose field.** Emerged from Jeff's card sort (professional, political, community, educational). Jeff: topics are mainly for building collections internally, and some mess is acceptable. Materials and topics are separate fields.
15. **Kinds are strict but extensible.** Jeff wanted flexibility (e.g. glassblowing). "Strict" means added on purpose, not frozen.
16. **Year = start year only.** A start/end range was proposed; Jeff pushed back because many projects never formally end and deciding "done or not" adds friction. Status `ongoing` signals liveness; "What I'm up to" surfaces current work.
17. **"Where" means where Jeff was.** Agreed, including for loved things.
18. **Copyright on loved things** flagged and accepted.
19. **jefflivers.com stays** as an entry.
20. **"Label" renamed to "Button text"** for the Action field, to avoid clashing with "wall label".
21. **Media vs. Action clarified.** A website's link goes in Action; screenshots go in Media. Videos' YouTube links go in Media.
22. **Poems use kind `writing`** with topic `poem`; promote later if needed.
23. **Evolving things are edited, not duplicated** (the music page example).
24. **Collections can each have their own look** (rooms), with constant wayfinding. Visual design deferred.
25. **Intake first, design later.** Jeff: "I can just add everything and it's ready, and then I can style it later." Content is entered now through a simple form; the visual layer comes afterward.
26. **This spec is tool-agnostic and structure-only** at Jeff's request.
27. **`card`, `flyer` (and `poster`) merged into `print`.** Jeff noticed they felt very similar. Following the museum/archive convention (broad object type + materials), anything printed on paper is `print`, with Materials naming the format. `zine` and `cutout` stay separate.
28. **"Project" replaced by threads.** Jeff felt Affordable A Line and a Mexico trip didn't belong in the same category. "Project" was doing two jobs: naming what a thing is and saying it has pieces. Resolution: no `project` kind; any entry can have pieces; parents get honest kinds (`trip`, `club`, `campaign`); an entry with pieces is called a **thread** (Jeff's pick of name).
29. **Only `Part of`, no pieces picker.** A "Pieces" picker on the parent was proposed; Jeff chose to keep the single `Part of` field on each piece.
30. **Photos vs. entries.** Not every photo is an entry. Something earns its own entry only if you'd point at it by itself; otherwise it's media on its thread (e.g. a trip's photo gallery).
31. **Threads stay in the river (reversal of #11).** Outside feedback pointed out that hiding threads broke "nothing ever leaves the river": an entry would vanish the moment it gained a piece. Duplication is now solved in presentation: pieces indent beneath their thread. Jeff agreed.
32. **Layout override added.** Layout defaults to `auto` (from kind); an optional per-entry override (`wall label`, `thing itself`, `thread`, `custom`) separates "what it is" from "how it's shown." Jeff confirmed he does not have to pick a layout for every entry.
33. **Default layout for any new kind = wall label,** so adding a kind never needs a template change.
34. **Back link for direct arrivals = Home.** Jeff's UX reasoning: someone landing on an entry from a shared link is new and needs the front door; Everything is a "level 2" place. A quiet "see everything →" link is also on every entry.
35. **Draft / Published added, separate from Status.** Required fields are required to publish, not to save. The one line keeps a low bar ("I thought this was cool" counts).
36. **Picture is no longer required;** entries without one use a clean text-only fallback.
37. **Technical safeguards adopted** (§20): immutable IDs, collision-safe slugs, no circular `Part of`, pieces survive a deleted thread, name suggestions for People, Home as the default back link, no-picture fallback.
38. **Year became When, with variable precision.** Jeff wanted to show when in the year things happened without having to find exact dates. Year stays required; a single dropdown adds a season or month, and a day box appears after a month. Stored as values, displayed as generated text, sorted by fixed rules (§14.1). Jeff reviewed a low-fi mockup of the input and approved it.
39. **River rows kept minimal.** Jeff prioritized an uncluttered Everything page: rows show title, When, kind and where, plus "loved", "ongoing" and "part of" only when they apply. No one line, topics, people or thumbnails in rows.
40. **Person pages removed.** Jeff cut them. People stays as a field (plain text on entry pages, and usable in filters and collection rules), but no page is generated per person.
41. **About page deferred.** Not part of the MVP; to be added later.
42. **Build-review fixes adopted** (from an outside review of the build plan): reserved slugs, redirects from old URLs, stored vocab values as slugs with display names, Action links may be site paths, and media items are either YouTube links or images.

---

## 19. Open questions

These are deliberately undecided. Each has a recommended default so building isn't blocked.

| Question | Recommended default |
|---|---|
| Should pieces inherit their thread's status? | Yes: show the thread's status on pieces unless a piece sets its own. Set status on threads only. |
| Does an entry opened from a room inherit the room's look? | Neutral style for entry pages in v1. |
| Final kind list | Use §6.1; extend as entries are written. |
| Final place list | Use §6.4; extend as needed. |
| Starter topics | Let them emerge; tidy after ~30 entries. |
| Which collections at launch | 1–2 (e.g. Paper, What I'm up to), plus Friends' websites if those entries exist. |
| Home layout / navigation pattern | Design decision; structure in §10 and §13 applies to any choice. |
| Collapse/expand toggle for threads in the river | Ship expanded by default; add the toggle only if the list gets long. |

---

## 20. Build checklist and acceptance criteria

### Must have (v1)
- [ ] Entries can be created and edited with all fields in §5; required fields enforced; optional fields can be blank without breaking any page.
- [ ] Strict fields use controlled lists; a new kind/place can be added deliberately.
- [ ] Each entry has one permanent address derived from its title, independent of collections and threads.
- [ ] Entry pages render with layout A, B or C per §12.1 when Layout = `auto`; the per-entry Layout override works; any unknown kind falls back to Layout A.
- [ ] YouTube links in Media embed and play on the entry page.
- [ ] Action renders as a button with its button text, opening the link.
- [ ] Any entry can be a thread; thread pages show their own media, then all pieces inline (videos playable, images visible, website buttons direct) with links to each piece's page.
- [ ] Piece pages link to their thread.
- [ ] Everything page lists all published entries, threads included, grouped by year, newest first, with pieces indented beneath nearby threads, "part of" labels otherwise, and filters for relation, kind, where, year and people.
- [ ] Entries can be saved as private drafts with only title, year, kind and relation; drafts never appear on the site; publishing enforces required fields.
- [ ] Collections support rule mode and picks mode; an entry can appear in many collections; collection pages show title, intro and entries.
- [ ] Entry pages list the collections they appear in.
- [ ] Home shows favorites, chosen collections, "What I'm up to" (status = ongoing) and "Lately" (most recently added), plus a link to Everything.
- [ ] Navigation is identical on every page and never changes when content is added.
- [ ] Content can be exported in a plain, portable format (e.g. JSON) so it outlives any one tool.

### Later (post-MVP)
- [ ] About page (`/about`) and its nav link.

### Safeguards (must have)
| Risk | Safeguard |
|---|---|
| Two entries with identical titles | Unique, immutable IDs; collision-safe slugs (suffix added) |
| An entry becoming its own parent, or a loop (A part of B part of A) | `Part of` cannot point to the entry itself or to any of its own pieces |
| Deleting a thread | The build refuses while any piece still points to it, and names the piece to fix. Clear `Part of` on the pieces first, or set the thread to draft instead. Pieces stay intact either way. *(Decided Dec 14, 2026.)* |
| Inconsistent spelling of people's names | Suggest existing names when entering People |
| Visitor arrives directly at an entry | Back link defaults to Home |
| An entry slug collides with a site page | Reserved-slug list (§13.2); using one is an error |
| Old links break after the redesign and merge | Permanent redirects from every old URL (§13.2) |
| Entry has no picture | Clean text-only fallback |
| A new kind with no template | Falls back to Layout A |

### Acceptance tests
1. **Add-anything test:** add an entry of a brand-new kind (e.g. `glass`). It appears in Everything and any matching rule collection, and its page renders with a sensible default layout (wall label). No navigation or page template change is needed.
2. **Many-homes test:** one entry (the slackline video) appears in Videos, in The Salida Year (if picked) and on the Salida Slackline Club thread page, while existing only once.
3. **No-dead-end test:** from a video in a collection, the visitor can play it in one click and reach its thread in one more.
4. **Honest-river test:** featuring an entry on Home does not change its position in Everything.
5. **Blank-fields test:** an entry with only the required fields renders cleanly on every page type.
6. **Rename-safety test:** renaming or deleting a collection doesn't change any entry or its address.
7. **Becomes-a-thread test:** add a piece to an existing entry. The entry stays in Everything, with the piece shown beneath it.
8. **Draft test:** an incomplete entry (title, year, kind and relation only) can be saved; it appears nowhere on the site until published.
9. **Delete-thread test:** delete a thread whose pieces still point to it: the build refuses and names a piece to fix. Clear their `Part of` (or set the thread to draft instead): the pieces remain, published and intact, with no broken "part of" links.

---

## 21. Sources and influences

- **Abby Covert, *How to Make Sense of Any Mess*:** ontology, taxonomy, choreography. Decide what words mean first.
- **S. R. Ranganathan, Colon Classification:** faceted classification; things have properties that combine, rather than living in one box.
- **Richard Saul Wurman, *Information Anxiety* (LATCH):** five ways to organize: Location, Alphabet, Time, Category, Hierarchy.
- **Stewart Brand, *How Buildings Learn*:** shearing layers / pace layers; layers that change at different rates must slip past each other.
- **Mike Caulfield, "The Garden and the Stream: A Technopastoral" (2015):** the stream (chronological) vs. the garden (arranged, connected).
- **Maggie Appleton, "A Brief History & Ethos of the Digital Garden":** mixed media organized by relationships rather than dates.
- **Library of Congress, Extended Date/Time Format (EDTF):** a standard for dates of varying precision (year, month, day, season, approximate), the convention behind the When field.
- **Laurel Schwulst, "My website is a shifting house next to a river of knowledge. What could yours be?":** a website can be any kind of place; her own site surfaces work by year, medium and collaborator.
- **Sites studied:** Laurel Schwulst's site, Maggie Appleton's garden, Elliott Cost and Gossip's Web (a directory of personal sites; a model for friends' links), thesephist.com/projects (one mixed list with highlights).

---

## Appendix A: Field reference card

```
ENTRY
─────────────────────────────────────────────
REQUIRED (to publish; a draft needs only title, year, kind and relation)
Title        what a visitor would call it → permanent address
When         when it started (or found): year required;
             + season OR month (optional); + day (only with a month)
One line     why it exists / why you love it ("I thought this was cool" counts)
Kind         strict, exactly one (§6.1)
Relation     made · loved

OPTIONAL (blank is always fine)
Status       half-baked · ongoing · resting   (only if it has a life)
Part of      one other entry (makes it a thread)
Materials    how it was made, museum-label style (only if it matters)
Where        San Diego · Salida · Denver · on the road · …
People       friends involved (with or by); ask first
Topics       loose words, lowercase, mainly for you
The story    any length
Media        shown ON the page: screenshots, scans, photos, YouTube links
Action       button text + link: where the button takes people OFF the page
Picture      one image (encouraged; text-only fallback if none)
Layout       auto (default) · wall label · thing itself · thread · custom
Visibility   draft (default) · published

SYSTEM
ID (immutable) · address (collision-safe) · date added · date updated

COLLECTION
─────────────────────────────────────────────
Title · Intro · Mode (rule | picks) · Rule or Picks · Order
```

---

## Appendix B: Seed data (15 draft entries)

Entered by Jeff in the drafting tool on December 6, 2026. All are `relation: made` unless noted. Fields not listed are blank. Issues to fix before launch are flagged ⚠.

| # | Title | When | Kind | Relation | Status | Part of | Where | People | Topics | Materials | Action | One line |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Affordable A Line | 2026 | project ⚠ change to `campaign` | made | ongoing | — | Denver | — | political | — | — | An project to keep the A line in Denver affordable ⚠ typo: "An project" |
| 2 | Affordable A Line Website | 2026 | website | made | ongoing | Affordable A Line | Denver | — | — | — | affordablealine.com → https://affordablealine.com/ | Website for affordable A Line |
| 3 | Alive and Capable | 2026 | cutout | made | — | — | Salida | — | — | Hand cut paper and scanned | — | A cutout I made when I was unemplpyed ⚠ typo: "unemplpyed" |
| 4 | Free Plants Marketplace | 2026 | website | made | — | — | San Diego | — | plants | — | ⚠ missing link | A marketplace to give away my beloved plants |
| 5 | How to Play Fishbowl | 2026 | website | made | — | — | Denver | Meg | — | Hand cut paper scanned into digital, made into website | ⚠ missing link | A website to learn how to play fishbowl |
| 6 | Mt. Antero Bikepacking | 2026 | video | made | — | — | Salida | Patrick | — | — | — | Bikepacking with Patrick ⚠ missing YouTube link in Media |
| 7 | Nicholas Party | 2026 | web art | made | — | — | — | — | — | — | — | A quick little piece of web art I made |
| 8 | Professional Website | 2025 | website | made | — | — | — | — | (suggest: professional) | — | jefflivers.com → https://jefflivers.com/ | My personal professional website |
| 9 | Salida Slackline Club | 2026 | project ⚠ change to `club` | made | resting | — | Salida | — | (suggest: slackline, community) | — | — | Salida's finest slackline club |
| 10 | Salida Slackline Club August 6th 2026 Video | 2026 | video | made | — | Salida Slackline Club | Salida | — | — | — | — | Video of Slackline Club. Media: https://www.youtube.com/watch?v=YSyU68mvVVg ⚠ title could be shortened (e.g. "August 6th session") |
| 11 | Salida Slackline Club Website | 2026 | website | made | resting | Salida Slackline Club | Salida | — | slackline | — | ⚠ missing link (salidaslacklineclub.com) | Website for Salida Slackline Club. ⚠ status duplicates the project's (see §19) |
| 12 | The Journey by Mary Oliver | 2025 | writing | **loved** | — | — | San Diego | — | poem | — | ⚠ add link to the poem's source | Poem by Mary Oliver |
| 13 | Turn Off Your Phone When You Go To Bed | 2025 | writing | made | — | — | — | — | — | — | — | My thoughts on why you should turn off your phone when you go to bed |
| 14 | What Music I'm Listening To | 2026 | website | made | — | — | Salida | — | — | — | ⚠ missing link | A website to show what music i'm listening to. (Will evolve into an interactive board; edit this entry when it does; likely status: ongoing.) |
| 15 | Zine Queen | 2026 | zine | made | — | — | Salida | — | — | — | ⚠ add Download/Buy if available | My very first Zine, inspired by Henri Matisse |

**Known items not yet entered** (from the original inventory): five web art pieces pairing an artwork with a song (one entered), six personal videos (two entered), blog-style posts (one entered), the collection of things Jeff loves (songs, poems, a film, paintings; one entered), friends' websites, the scanned handwritten game-night cards (part of the Fishbowl site), the card-game explainer, the community song board, scans of physical art (zines, hand-cut pieces, linocuts, posters, flyers), the slackline club flyer, holiday cards, and the Colorado Trail.

**IDs in the drafting tool** (for matching exports): `affordable-a-line`, `affordable-a-line-website`, `alive-and-capable`, `free-plants-marketplace`, `how-to-play-fishbowl`, `mt-antero-bikepacking`, `nicholas-party`, `professional-website`, `salida-slackline-club`, `salida-slackline-club-august-6th-2026-video`, `salida-slackline-club-website`, `the-journey-by-mary-oliver`, `turn-off-your-phone-when-you-go-to-bed`, `what-music-im-listening-to`, `zine-queen`.
