import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCSV, detectEmbed, platformLabel, normalizeHighlights, hasMusic } from '../lib/finder.js';

test('parseCSV: basic rows and header', () => {
  const rows = parseCSV('Nickname,Role\nVera,Producer\nDex,Writer');
  assert.equal(rows.length, 3);
  assert.deepEqual(rows[0], ['Nickname', 'Role']);
  assert.deepEqual(rows[2], ['Dex', 'Writer']);
});

test('parseCSV: quoted commas, escaped quotes, newlines inside quotes', () => {
  const rows = parseCSV('Name,Notes\n"Anand, P","Says ""hi"" now"\n"Multi","line\nvalue"');
  assert.deepEqual(rows[1], ['Anand, P', 'Says "hi" now']);
  assert.deepEqual(rows[2], ['Multi', 'line\nvalue']);
});

test('parseCSV: tolerates CRLF line endings', () => {
  const rows = parseCSV('a,b\r\n1,2\r\n');
  assert.deepEqual(rows[1], ['1', '2']);
});

test('detectEmbed: Spotify track vs artist height differ', () => {
  const track = detectEmbed('https://open.spotify.com/track/7fleGeLH738qCEBfRZYNjW');
  assert.equal(track.src, 'https://open.spotify.com/embed/track/7fleGeLH738qCEBfRZYNjW');
  assert.equal(track.h, 152);
  const artist = detectEmbed('https://open.spotify.com/artist/5bXNqFsdM1y5qNi32Tvzqs');
  assert.equal(artist.h, 352);
  assert.equal(artist.kind, 'artist');
});

test('detectEmbed: Spotify /user/../playlist/ URL (real edge case from research)', () => {
  const e = detectEmbed('https://open.spotify.com/user/thechrisjones1/playlist/2cZdzjR0yewbCXQstBL4ie');
  assert.equal(e.plat, 'Spotify');
  assert.equal(e.kind, 'playlist');
  assert.equal(e.src, 'https://open.spotify.com/embed/playlist/2cZdzjR0yewbCXQstBL4ie');
});

test('detectEmbed: YouTube watch and youtu.be both resolve to embed', () => {
  assert.equal(detectEmbed('https://www.youtube.com/watch?v=wtRCzK-Fza4').src, 'https://www.youtube.com/embed/wtRCzK-Fza4');
  assert.equal(detectEmbed('https://youtu.be/wtRCzK-Fza4').src, 'https://www.youtube.com/embed/wtRCzK-Fza4');
});

test('detectEmbed: Apple Music maps to embed host', () => {
  const e = detectEmbed('https://music.apple.com/us/album/end-game-single/1768966544');
  assert.equal(e.plat, 'Apple Music');
  assert.ok(e.src.startsWith('https://embed.music.apple.com/us/album/'));
});

test('detectEmbed: SoundCloud URL is encoded into the widget', () => {
  const e = detectEmbed('https://soundcloud.com/toninospeciale');
  assert.equal(e.plat, 'SoundCloud');
  assert.ok(e.src.includes(encodeURIComponent('https://soundcloud.com/toninospeciale')));
});

test('detectEmbed: non-embeddable links return null', () => {
  assert.equal(detectEmbed('https://www.linkedin.com/in/someone/'), null);
  assert.equal(detectEmbed(''), null);
});

test('detectEmbed: bare domain gets https prefixed', () => {
  assert.ok(detectEmbed('open.spotify.com/track/abc123'));
});

test('platformLabel: YouTube channel is labelled without embedding', () => {
  assert.deepEqual(platformLabel('https://www.youtube.com/@SeanGould'), { plat: 'YouTube', kind: 'channel' });
});

test('platformLabel: library/reel pages get named labels', () => {
  assert.equal(platformLabel('https://www.warnerchappellpm.com/track/x/y').plat, 'Warner Chappell');
  assert.equal(platformLabel('https://soundbetter.com/profiles/1-x').plat, 'SoundBetter');
  assert.equal(platformLabel('https://example.com/thing').plat, 'Listen');
});

test('normalizeHighlights: splits a single space-joined cell', () => {
  const out = normalizeHighlights(['https://a.com/1 https://b.com/2 https://c.com/3']);
  assert.deepEqual(out, ['https://a.com/1', 'https://b.com/2', 'https://c.com/3']);
});

test('normalizeHighlights: leaves already-separated cells alone, drops blanks', () => {
  assert.deepEqual(normalizeHighlights(['https://a.com/1', '', 'https://c.com/3']), ['https://a.com/1', 'https://c.com/3']);
});

test('hasMusic: true for streaming links, false for profile/website only', () => {
  assert.equal(hasMusic(['https://open.spotify.com/track/abc']), true);
  assert.equal(hasMusic(['https://www.linkedin.com/in/x', 'https://example.com']), false);
});
