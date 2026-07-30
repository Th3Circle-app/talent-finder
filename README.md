# Talent Finder

A fast, self-contained tool for building and working a music-talent shortlist. Import a CSV of artists and instantly get a searchable, filterable, **press-to-play** roster — Spotify, YouTube, Apple Music and SoundCloud all play inline, right in the card.

Built as a single HTML file. No build step, no server, no dependencies. Double-click to run, works fully offline, and nothing ever leaves your browser.

![Talent Finder dashboard](design/dashboard.png)

## What it does

- **Import any CSV** of artists — it maps the columns automatically.
- **Search** across name, role, label, genre, and notes.
- **Filter** by library/label, role, tier, "has playable music," and "confirmed only."
- **Inline players** — click a highlight and the real Spotify / YouTube / Apple Music / SoundCloud player opens inside the card. No tab-hopping.
- **Shortlist** — mark artists confirmed; your choices persist in the browser.
- **Export CSV** of the current view to hand off or re-import later.

## Columns it reads

`Nickname · First / Last Name · Email · Phone · Location · Website · Spotify · Instagram · TikTok · LinkedIn · Highlight 1–3 · Primary Role · Genres · Label · Tier · Notes`

Missing columns are simply skipped — only `Nickname` (or a name) is required.

## Run it

Open `index.html` in any modern browser. That's it. Then click **Import CSV** or drag a `.csv` file anywhere onto the page.

## Privacy

The tool runs entirely client-side. No analytics, no network calls except loading the music players you choose to open. Your list stays on your machine.

## Design

The interface was designed in Figma (dark, editorial, gold-accented) and implemented as hand-written HTML/CSS/JS. See `design/dashboard.png`.

---

Built by [Xkaii Studio](https://xkaii.studio).
