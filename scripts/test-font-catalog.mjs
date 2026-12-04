import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const fromRepo = file => readFile(new URL('../' + file, import.meta.url));
const sha = data => createHash('sha256').update(data).digest('hex');
const entries = JSON.parse(await fromRepo('fonts/v1/sources.json'));
const html = (await fromRepo('index.html')).toString();
const inline = JSON.parse(html.match(/  const files = (\[.*\]);/)[1]);

assert.equal(entries.length, 12);
assert.equal(new Set(entries.map(x => x.id)).size, entries.length);
assert.equal(new Set(entries.map(x => x.group)).size, 3);
assert.deepEqual(inline, entries.map(x => ({
  id: 'noonnu-' + x.id, slug: x.id, label: x.label, group: x.group,
  serif: x.group === '차분한 명조·바탕', coverage: x.hangulCoverage,
  assets: x.files.map(({file, format, weights, bytes}) => ({file, format, weights, bytes}))
})));
assert.match(html, /<style id="noonnuFontFaces"><\/style>/);
for (const entry of entries) {
  const license = await fromRepo(entry.licensePath);
  assert.match(license.toString(), /SIL OPEN FONT LICENSE/i);
  assert.equal(sha(license), entry.licenseSha256);
  assert.ok(entry.hangulCoverage > 2000);
  for (const asset of entry.files) {
    const font = await fromRepo(`fonts/v1/${entry.id}/${asset.file}`);
    assert.equal(font.length, asset.bytes);
    assert.equal(sha(font), asset.sha256);
    assert.equal(font.subarray(0,4).toString(), asset.format === 'woff2' ? 'wOF2' : 'wOFF');
  }
}
console.log(`Font selection, binary integrity and OFL notices: ${entries.length} families`);
