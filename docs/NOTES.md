# Build notes

Running decisions and reminders from build sessions. Not a spec; `SPEC.md` and `PLAN.md` still rule.

- **Node:** the project uses Node 22 (`.nvmrc`). Run `nvm use` in the repo first; the system default stays Node 18.
- **Milestone 7, Cloudflare Node version:** confirm Cloudflare Pages uses Node 22 from `.nvmrc`. If it doesn't, set `NODE_VERSION=22` in the Pages settings.
- **Milestone 2, replacing the hand-written entries:** the import must replace the three hand-written Milestone 1 entries (`zine-queen`, `salida-slackline-club`, `salida-slackline-club-august-6th-2026-video`) so there are no duplicates. Match by slug and the draft's `id`. The video's draft ID is now `august-6th-session` (so its slug changes); the import must still delete the old hand-written `salida-slackline-club-august-6th-2026-video.md`. The export is at `scripts/drafts.json`. Don't edit the hand-written files before then.
- **Milestone 11, old site files:** before merging to `main`, remove the old site files at the repo root (`index.html`, `art/`, `videos/`, `friends/`, `projects.json`, `favicon.png`, `jeffs-digital-world-title.png`, `README.md`, `_site/`, `_broken-syncthing-copy/`). **Only with Jeff's OK.** Until then, leave them alone.
- **Milestone 11, People:** Ask Meg and Patrick before launch (Milestone 11).
- **Old Eleventy redesign:** saved on GitHub as the `redesign-old` branch.
- **Milestone 3, needs Jeff:** `salida-slackline-club-website` has no `action` link, so its block on the thread page has no "Visit the site" button (spec §12.5 click path). Add the URL (probably salidaslacklineclub.com).
- **Milestone 3, nav:** the nav is exactly `everything · collections` (spec §13.1, "tiny"). There's no site-name link to Home; the back link on entry pages covers it. Decide during the design pass whether the site name should link Home.
- **Milestone 3, builder choices to confirm:** pieces with no status show their thread's status (spec §19 default); on "thing itself" pages, if `media` is set the `picture` isn't shown separately; thread pages also show the thread's own people and action if set.
