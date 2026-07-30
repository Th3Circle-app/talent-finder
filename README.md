# Talent Finder

[![CI](https://github.com/Th3Circle-app/talent-finder/actions/workflows/ci.yml/badge.svg)](https://github.com/Th3Circle-app/talent-finder/actions/workflows/ci.yml)
![No dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![Single file](https://img.shields.io/badge/build-none-blue)
![License](https://img.shields.io/badge/license-MIT-black)

A fast, self-contained tool for building and working a music-talent shortlist. Import a CSV of artists and instantly get a searchable, filterable, **press-to-play** roster — Spotify, YouTube, Apple Music and SoundCloud all play inline, right in the card.

It's a single HTML file. No build step, no server, no dependencies. Double-click to run, works fully offline, and nothing ever leaves your browser.

![Talent Finder dashboard](design/dashboard.png)

## Why it exists

If you scout or license music, your leads pile up in spreadsheets. A spreadsheet can't play a track, can't tell you who you've already vetted, and can't be handed to someone else without a walkthrough. So you end up with 40 browser tabs open, copy-pasting Spotify links one at a time.

Talent Finder turns that spreadsheet into a working surface: search it, filter it, **hear** it, and shortlist it — in one screen, with zero setup. Point it at any CSV and it just works.

## How it's built

- **One file, zero dependencies.** The whole app is plain HTML/CSS/JS in `index.html`. That's a deliberate constraint: it means anyone can download it and run it by double-clicking, offline, forever, with nothing to install and nothing that can rot.
- **A tested core.** The logic that actually matters — CSV parsing, media-link detection, highlight normalization — lives in [`lib/finder.js`](lib/finder.js) and is covered by a [`node:test`](test/finder.test.mjs) suite that runs in CI on every push. The browser build inlines equivalents so the single-file promise holds.
- **Designed first.** The interface was designed in Figma (dark, editorial, gold-accented) and then hand-built in code. See [`design/dashboard.png`](design/dashboard.png).

## Features

- **Import any CSV** — columns are mapped automatically; drag a `.csv` anywhere onto the page.
- **Search** across name, role, label, genre, and notes.
- **Filter** by library/label, role, tier, "has playable music," and "confirmed only."
- **Inline players** — click a highlight and the real Spotify / YouTube / Apple Music / SoundCloud player opens inside the card. No tab-hopping.
- **Shortlist** — mark artists confirmed; your choices persist in the browser.
- **Export CSV** of the current view to hand off or re-import later.
- **Bring your own API key** — a settings panel where you can store a key locally for the upcoming AI-powered auto-find (see Roadmap). Your key stays in your browser.

## Columns it reads

`Nickname · First / Last Name · Email · Phone · Location · Website · Spotify · Instagram · TikTok · LinkedIn · Highlight 1–3 · Primary Role · Genres · Label · Tier · Notes`

Missing columns are skipped — only a name is required.

## Run it

Open `index.html` in any modern browser. Click **Import CSV** or drop a `.csv` onto the page.

## Develop

```bash
npm test    # runs the node:test suite (no install needed — uses Node's built-in runner)
```

## Roadmap

- [ ] **AI auto-find** — describe the kind of artist you want and let the tool discover new candidates. Users bring their own API key (stored locally); the tool never ships a paid key.
- [ ] **Hosted version** at a custom domain, so it's usable without downloading.
- [ ] **Optional accounts + billing** on the hosted version, so the platform sustains itself while the downloadable single-file version stays free.

## Privacy

Runs entirely client-side. No analytics, no bundled data, no network calls except loading the music players you choose to open. Your list — and any API key you add — stays on your machine.

## License

MIT © [Xkaii Studio](https://xkaii.studio)
