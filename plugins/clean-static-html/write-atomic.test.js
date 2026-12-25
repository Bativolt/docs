'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const writeAtomic = require('./write-atomic');

test('concurrent HTML readers see only complete old or complete new content', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'bativolt-atomic-test-'));
  try {
    const file = path.join(dir, 'guide.html');
    const oldHtml = Buffer.from('<html><head><title>original</title></head>'+ 'x'.repeat(1024*1024) + '</html>');
    const newHtml = Buffer.from('<html><head><title>replacement</title></head>'+ 'y'.repeat(1024*1024) + '</html>');
    await fs.writeFile(file, oldHtml);
    // Repeated replacement and concurrent reads, with no partial versions or temp files.
    await Promise.all([
      (async () => { for (let i=0;i<12;i++) await writeAtomic(file,i%2===0?newHtml:oldHtml); })(),
      (async () => { for (let i=0;i<50;i++) {
        const observed=await fs.readFile(file);
        assert.ok(observed.equals(oldHtml)||observed.equals(newHtml), 'partial HTML read');
      } })(),
    ]);
    assert.deepEqual(await fs.readdir(dir), ['guide.html']);
    assert.ok((await fs.readFile(file)).equals(oldHtml));
  } finally { await fs.rm(dir, { recursive: true, force: true }); }
});
