# Build notes

Running decisions and reminders from build sessions. Not a spec; `SPEC.md` and `PLAN.md` still rule.

- **Node:** the project uses Node 22 (`.nvmrc`). Run `nvm use` in the repo first; the system default stays Node 18.
- **Milestone 7, Cloudflare Node version:** confirm Cloudflare Pages uses Node 22 from `.nvmrc`. If it doesn't, set `NODE_VERSION=22` in the Pages settings.
- **Milestone 11, old site files:** before merging to `main`, remove the old site files at the repo root (`index.html`, `art/`, `videos/`, `friends/`, `projects.json`, `favicon.png`, `jeffs-digital-world-title.png`, `README.md`, `_site/`, `_broken-syncthing-copy/`). **Only with Jeff's OK.** Until then, leave them alone.
- **Old Eleventy redesign:** saved on GitHub as the `redesign-old` branch.
