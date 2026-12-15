# Acceptance tests (spec §20)

Run on 2026-12-14 (Milestone 10) against the real build (`npm run build`, then reading the HTML in `dist/`). Each test used temporary entries or collections (named `zz-acc-…`). They were all removed afterwards, and `git status` was clean after each test. No real entry files were edited.

| # | Test | Result |
|---|---|---|
| 1 | Add-anything | PASS |
| 2 | Many homes | PASS |
| 3 | No dead end | PASS |
| 4 | Honest river | PASS |
| 5 | Blank fields | PASS |
| 6 | Rename safety | PASS |
| 7 | Becomes a thread | PASS |
| 8 | Draft | PASS (after Jeff's decision) |
| 9 | Delete thread | PASS (after Jeff's decision) |

1. **Add-anything: PASS.** Added `glass` to `KINDS` in `vocab.ts` (one line, nothing else), then added a glass entry and a rule collection `kind: [glass]`. The entry showed up in Everything, with a `glass` option in the kind filter, and in the collection. Its page used the wall label layout. No page or template changes were needed. (Pages CMS will also need the option once Milestone 7 is done.)
2. **Many homes: PASS.** Added a temporary Videos collection (rule `kind: [video]`) and a Salida Year collection (picks). `august-6th-session` showed up in both, inline on the Salida Slackline Club thread page, and in "appears in" on its own page. It's still one file with one page.
3. **No dead end: PASS.** Videos collection → the August 6th session card links to `/august-6th-session`. That page has the YouTube embed (`youtube-nocookie.com`), so it plays there, and a "part of Salida Slackline Club →" link, one more click.
4. **Honest river: PASS.** Added two non-favorites (`professional-website`, `free-plants-marketplace`) to the top of Home's favorites. Home changed, and `/everything` was byte-for-byte the same as before.
5. **Blank fields: PASS.** Added entries with only the required fields: a zine (layout A), a video and a writing (layout B), and a trip with one minimal piece (layout C). Every page type rendered cleanly: entry pages, river rows (the piece indented), a collection page, the collections index and Lately on Home. There were no empty blocks, no "Materials:" or "with" lines, and no "undefined", "null" or "NaN" anywhere in `dist/`.
6. **Rename safety: PASS.** Built with a temporary collection, then renamed it (title and file), then deleted it. All 15 entry files and entry addresses stayed the same. Entry pages were identical except for the "appears in" line. Note: deleting or renaming the file of a collection that's a Home room (e.g. `paper`) fails the build until `home.yml` is updated (plan §5 rule). Entries aren't affected either way.
7. **Becomes a thread: PASS.** Added a temporary piece with `part_of: zine-queen`; `zine-queen.md` itself wasn't touched. Zine Queen stayed in Everything at the same spot, with the piece indented beneath it. Its page switched to the thread layout with the piece inline, and it joined the Threads collection. The piece links "part of Zine Queen →".
8. **Draft: PARTIAL.** A draft with no one line, status `ongoing` and kind `zine`, picked in a collection, made a Home favorite, and newest by `added`, built fine and appeared nowhere: no page, not in Everything, Paper, What I'm up to, the picks collection, Favorites or Lately. **But** a draft missing `year`, `kind`, `relation` or `added` fails the build. The schema (plan §4) requires them even for drafts, while spec §5 says a draft can be saved with any field missing. Tested at the file level; the dashboard waits for Milestone 7.
9. **Delete thread: FAIL as worded.** Deleting a thread whose pieces still point to it fails the build. It fails twice: Astro's own `reference()` check ("Invalid content reference…") and `validateAll()` ("part_of points to … which doesn't exist", plan §5). Nothing broken gets deployed, but the pieces' `part_of` is not cleared automatically as the spec §20 safeguard says. These two work today: (a) delete the thread and clear `part_of` on each piece by hand: the build passes, the pieces stay published, and there are no links to the thread; (b) set the thread to `draft` instead: the pieces stay published, show no "part of", and nothing links to it.

**Update 2026-12-14, Jeff's decisions:** (8) drafts must still have title, year, kind and relation (`added` is filled in on creation); everything else may be missing. The plan §4 schema already does this, so test 8 passes as tested above. (9) Keep the hard error: the build refuses to delete a thread while pieces point to it and names a piece to fix; clearing `part_of` on the pieces (or setting the thread to draft) works, as tested above. Spec §5, §15.1, §20 and Appendix A were reworded to match. Re-run tests 1 and 8 through the dashboard after Milestone 7.
