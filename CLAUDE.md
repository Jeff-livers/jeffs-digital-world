# Jeff's Digital World

Jeff's personal, experimental website: a river of everything he makes and loves, gathered into collections. Not a portfolio. This repo is the rebuild described in two documents. Read both before doing anything:

- `docs/SPEC.md`: **what** the site is (structure, fields, page behavior). Source of truth for structure.
- `docs/PLAN.md`: **how** to build it (stack, schema, milestones, rules). Source of truth for tooling.

If they disagree, the spec wins on structure and the plan wins on tooling. If something isn't covered by either, stop and ask Jeff. Don't invent.

## How to work

- **One milestone per session** (plan §10). At the start, say which milestone you're on and restate its "Done when" line. Don't start the next milestone in the same session.
- **"Jeff does first" steps** (exports, sign-ins, old URL lists, choosing favorites) need Jeff. If one isn't done, **stop and ask**. Never skip it, fake it, or make up data.
- **`main` is the live site.** **Never push without Jeff's clear OK for that push**, even for a new entry or a small fix: make the change locally, show him, ask, and wait for a yes. Being asked to add or change something is not an OK to push. Entries, content and small fixes don't need their own branch; Pages CMS saves to `main` too, so pull before you start. Design changes and bigger ideas get their own **temporary branch** made from `main` and named after the idea; merge it into `main` only on Jeff's OK, then delete it. Commit in small, clearly described steps, and run `npm run build` before asking to push to `main`. (The old `redesign` and `design` branches were retired on 2026-12-23; where `docs/PLAN.md` says to work on `redesign`, follow this instead.)
- When a milestone looks done, run the reviewer subagent (`.claude/agents/reviewer.md`) and fix what it reports before telling Jeff it's done.

## Commands

- `npm run dev`: local site
- `npm run build`: build, with **validation that fails on bad data** (plan §5)
- `npm run check`: warnings-only data hygiene report (plan §5)

A milestone isn't done unless `npm run build` passes.

## Rules (plan §11)

**Do**
- Follow the spec's vocabulary exactly: entry, river, thread, piece, collection, Home, kind, relation, status, When.
- Keep code small, plain and readable. Fewer files, fewer dependencies.
- Keep every strict list (kinds, places, statuses, layouts, reserved slugs) in `src/lib/vocab.ts` and nowhere else. Stored values are slugs (`web-art`); display names come from `label()`.
- Read entries only through `getAllEntries()` in `src/lib/entries.ts`, so validation always runs.
- Verify Astro and Pages CMS details against their current docs when unsure (plan §12 lists what to check).

**Don't**
- Change the site's look on `main` without Jeff's OK. On 2026-12-15 Jeff approved the first design pass: the old site's look (hand-cut title scan, Roboto Mono, warm off-white, rounded grey cards, navy hover), grey pills for meta, aligned river rows. Its shared styles live in `src/layouts/Base.astro`. **Try new design ideas on a temporary branch** first; Jeff decides what comes over. Jeff tried tilted, hand-placed cards and rejected them: keep things straight and tidy, and let the handmade feel come from his scans, photos and words. Design must never require changing content files, field names, vocab or URLs (spec §3.3), and navigation stays the same on every page (spec §9.5).
- Add features not in the spec: no search, comments, accounts, analytics, person pages, About page (post-MVP) or database.
- Rename or restructure content files, or change field names, vocab values or URL patterns, without Jeff's OK.
- Edit `docs/SPEC.md` or `docs/PLAN.md` unless Jeff asks.
- "Improve" Jeff's writing in entries. Content is his; flag issues, don't fix them.

## When you finish a session

Tell Jeff in a few lines: what the milestone produced, what the reviewer found and what you fixed, anything you need from him, and what the next milestone is.
