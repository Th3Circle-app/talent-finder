// Talent Finder — core logic.
// Pure, dependency-free functions shared by the app and the test suite.
// The browser build (index.html) inlines equivalents so the tool stays a
// single, offline, double-click-to-run file; these are the tested source of truth.

/**
 * Parse CSV text into an array of rows (each row an array of cell strings).
 * Handles quoted fields, escaped quotes (""), commas and newlines inside quotes,
 * and CRLF line endings.
 */
export function parseCSV(text) {
  const rows = [];
  let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; }
        else q = false;
      } else cur += c;
    } else {
      if (c === '"') q = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (c !== '\r') cur += c;
    }
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

/**
 * Given a media URL, return the inline-player embed descriptor, or null when
 * the link type can't be embedded (open it in a new tab instead).
 * Supports Spotify (track/artist/album/playlist, incl. /user/../playlist/..),
 * YouTube watch + youtu.be, Apple Music, and SoundCloud.
 */
export function detectEmbed(url) {
  let u = (url || '').trim();
  if (!u) return null;
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  let m;
  if (m = u.match(/open\.spotify\.com\/(track|artist|album|playlist)\/([A-Za-z0-9]+)/))
    return { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, h: m[1] === 'track' ? 152 : 352, plat: 'Spotify', kind: m[1] };
  if (m = u.match(/open\.spotify\.com\/user\/[^/]+\/playlist\/([A-Za-z0-9]+)/))
    return { src: `https://open.spotify.com/embed/playlist/${m[1]}`, h: 352, plat: 'Spotify', kind: 'playlist' };
  if (m = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/))
    return { src: `https://www.youtube.com/embed/${m[1]}`, h: 200, plat: 'YouTube', kind: 'video' };
  if (m = u.match(/music\.apple\.com\/(.+)/))
    return { src: `https://embed.music.apple.com/${m[1]}`, h: 175, plat: 'Apple Music', kind: 'song' };
  if (/soundcloud\.com\//i.test(u))
    return { src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(u)}&color=%23d3a34a&visual=false`, h: 140, plat: 'SoundCloud', kind: 'track' };
  return null;
}

/**
 * Human label for any highlight link, including ones that don't embed
 * (YouTube channels, Warner Chappell / SoundBetter / Pink Shark pages).
 */
export function platformLabel(url) {
  const e = detectEmbed(url);
  if (e) return { plat: e.plat, kind: e.kind };
  const u = (url || '').toLowerCase();
  if (u.includes('youtube.com/@') || u.includes('youtube.com/channel')) return { plat: 'YouTube', kind: 'channel' };
  if (u.includes('warnerchappellpm')) return { plat: 'Warner Chappell', kind: 'track' };
  if (u.includes('soundbetter')) return { plat: 'SoundBetter', kind: 'reel' };
  if (u.includes('pinkshark')) return { plat: 'Pink Shark', kind: 'work' };
  return { plat: 'Listen', kind: 'link' };
}

/**
 * Normalize the highlight cells for one artist. Some exports put all three
 * links space-separated in a single "Highlights" cell; this splits those back
 * out while leaving already-separated Highlight 1/2/3 values untouched.
 */
export function normalizeHighlights(cells) {
  const hs = (cells || []).map(s => (s || '').trim()).filter(Boolean);
  if (hs.length === 1 && /\s+https?:/.test(hs[0])) return hs[0].split(/\s+/).filter(Boolean);
  return hs;
}

/** True when an artist has at least one link that leads to their music. */
export function hasMusic(highlights) {
  return (highlights || []).some(u =>
    /open\.spotify\.com\/(track|artist|album|playlist)|youtube\.com\/(watch|@|channel)|youtu\.be\/|music\.apple\.com|soundcloud\.com\/[\w-]/i.test(u || ''));
}
