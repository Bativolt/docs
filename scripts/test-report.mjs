import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { load } from 'cheerio';
import { topics } from '../src/components/decode.mjs';
const version = JSON.parse(
  readFileSync('node_modules/pdfjs-dist/package.json'),
).version;
for (const name of ['pdf.min.mjs', 'pdf.worker.min.mjs', 'LICENSE.txt'])
  assert(existsSync('build/pdf-reader/' + version + '/' + name));
for (const prefix of ['', '/nl', '/en']) {
  const path = prefix + '/decodeur-rapport';
  const $ = load(readFileSync('build' + path + '.html'));
  assert.equal($('input[type=file]').length, 2);
  assert.equal($('input[type=checkbox]:checked').length,0);
  const indexed = JSON.parse(
    readFileSync('build' + prefix + '/guides.json'),
  ).find((p) => p.url === path);
  for (const [key] of topics) {
    const id = 'cas-' + key;
    assert.equal($('#' + id).length, 1);
    assert.equal($('#' + id + ' a[href*="economie.fgov.be"]').length, key === 'plans' ? 2 : 1);
    assert(
      indexed.sections.some(([anchor]) => anchor === id),
      id,
    );
  }
  console.log(path, 'OK');
}
