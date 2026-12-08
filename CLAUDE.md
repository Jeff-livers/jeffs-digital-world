# Jeff's Digital World

Jeff's personal, experimental website: a river of everything he makes and loves, gathered into collections. Not a portfolio. This repo is the rebuild described in two documents. Read both before doing anything:

- `docs/SPEC.md`: **what** the site is (structure, fields, page behavior). Source of truth for structure.
- `docs/PLAN.md`: **how** to build it (stack, schema, milestones, rules). Source of truth for tooling.

If they disagree, the spec wins on structure and the plan wins on tooling. If something isn't covered by either, stop and ask Jeff. Don't invent.

## How to work

- **One milestone per session** (plan §10). At the start, say which milestone you're on and restate its "Done when" line. Don't start the next milestone in the same session.
- **"Jeff does first" steps** (exports, sign-ins, old URL lists, choosing favorites) need Jeff. If one isn't done, **stop and ask**. Never skip it, fake it, or make up data.
- Work only on the **`redesign` branch**. Commit in small, clearly described steps. **Never merge to `main`**; Jeff does that.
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
- Add visual design. Plain only: system font, black, white and grey. No animations, hover effects, gradients, eyebrows or decorative styling. Design is a separate, later pass.
- Add features not in the spec: no search, comments, accounts, analytics, person pages, About page (post-MVP) or database.
- Rename or restructure content files, or change field names, vocab values or URL patterns, without Jeff's OK.
- Edit `docs/SPEC.md` or `docs/PLAN.md` unless Jeff asks.
- "Improve" Jeff's writing in entries. Content is his; flag issues, don't fix them.

## When you finish a session

Tell Jeff in a few lines: what the milestone produced, what the reviewer found and what you fixed, anything you need from him, and what the next milestone is.
