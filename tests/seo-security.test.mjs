import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);

test('homepage declares the production canonical URL', async () => {
  const html = await readFile(new URL('index.html', root), 'utf8');
  assert.match(html, /<link rel="canonical" href="https:\/\/gaeddirang\.com\/">/);
});

test('dynamic product schema points to the canonical book page', async () => {
  const html = await readFile(new URL('store.html', root), 'utf8');
  assert.match(html, /"url": bookShareUrl\(b\)/);
  assert.doesNotMatch(html, /"url": `https:\/\/gaeddirang\.com\/\?book=/);
});

test('sitemap contains only canonical pages and no query variants', async () => {
  const sitemap = await readFile(new URL('sitemap.xml', root), 'utf8');
  assert.ok(!sitemap.includes('?program='));
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(locations.length, 21);
  for (const path of ['fair/', 'calendar/', 'ja/', 'en/']) assert.ok(locations.includes('https://gaeddirang.com/' + path));
  assert.equal(new Set(locations).size, locations.length);
  assert.ok(locations.every((url) => url.startsWith('https://gaeddirang.com/')));
});

test('public CDN dependency is version-pinned and blank-target links are isolated', async () => {
  for (const file of ['index.html', 'store.html', 'admin/index.html', 'admin/docs.html', 'preview/index.html']) {
    const html = await readFile(new URL(file, root), 'utf8');
    assert.ok(!html.includes('@supabase/supabase-js@2/'));
    assert.match(html, /<meta name="referrer" content="strict-origin-when-cross-origin"\s*\/?>/);
  }
  const html = await readFile(new URL('store.html', root), 'utf8');
  const blankLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((match) => match[0]);
  assert.ok(blankLinks.length > 0);
  assert.ok(blankLinks.every((tag) => /rel="[^"]*noopener[^"]*"/.test(tag)));
});

test('admin surfaces clear or lock private UI when the session expires', async () => {
  const [admin, docs] = await Promise.all([
    readFile(new URL('admin/index.html', root), 'utf8'),
    readFile(new URL('admin/docs.html', root), 'utf8'),
  ]);
  assert.match(admin, /onAuthStateChange/);
  assert.match(admin, /APPS=\[\];COHORTS=\[\];ORDERS=\[\]/);
  assert.match(docs, /onAuthStateChange/);
  assert.match(docs, /lockExpiredEditor/);
  assert.match(docs, /\[data-private-value\]/);
});
