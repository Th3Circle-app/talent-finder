# Changelog

All notable changes to Talent Finder. This project follows a simple, honest log
of what was built and what was fixed along the way.

## [1.0.0]

### Added
- Single-file, offline talent-shortlist tool (`index.html`) — no build, no server, no dependencies.
- CSV import with automatic column mapping; drag-and-drop anywhere on the page.
- Search across name, role, label, genre, and notes.
- Filters: library/label, role, tier, "has playable music," and "confirmed only."
- Inline players: Spotify, YouTube, Apple Music, and SoundCloud play inside the card.
- Confirm/shortlist per artist, persisted in the browser via `localStorage`.
- CSV export of the current filtered view.
- Empty-state onboarding so the tool is self-explanatory with no data loaded.
- Extracted core logic into `lib/finder.js` with a `node:test` suite and CI.

### Fixed
These were real bugs found and fixed while building the tool and its Figma design:

- **Embed detection missed Spotify `/user/../playlist/` URLs.** Some artists only
  had a personal playlist of their own work (not a standard artist page). Added a
  dedicated pattern and a regression test so those play inline instead of failing
  to open. See `test/finder.test.mjs`.
- **Space-joined highlight cells weren't split.** Some CSV exports pack all three
  links into one `Highlights` cell separated by spaces. `normalizeHighlights()`
  now splits those back out; already-separated `Highlight 1/2/3` cells are left
  untouched. Covered by tests.
- **CSV parser mishandled quoted fields.** Commas, escaped `""` quotes, and
  newlines inside quoted values now parse correctly (test-covered), so notes and
  "Last, First" names no longer shift columns.
- **Apple Music links opened a full web page instead of a player.** Now rewritten
  to the `embed.music.apple.com` host so they play inline.
- **(Figma design) Cards collapsed to 1px tall.** Auto-layout frames were left at
  a fixed height after `resize()`; switched them to hug their content.
- **(Figma design) Container frames defaulted to white fills**, washing out text.
  Cleared every unintended default-white fill.

### Privacy
- The tool ships with **no bundled data**. It runs entirely client-side; nothing
  is uploaded. Users import their own list.
