# [jeffsdigitalworld.com](https://jeffsdigitalworld.com/)

## Strict lists (kinds, places, ...)

The strict lists live in two places, which must match:

- `src/lib/vocab.ts`: what the build accepts (`KINDS`, `PLACES`, `STATUSES`, ...) and display labels (`LABELS`).
- `.pages.yml`: the dropdowns in the Pages CMS form (`kind` and `where` on entries, and again under `rule` on collections).

Adding a kind or place means editing both: add the slug to the list in `vocab.ts` (plus a label in `LABELS` if it has a space or capital), then add the same slug to the matching dropdowns in `.pages.yml` (as `{ value: slug, label: ... }` if it has a label).
