'use strict';

const fs = require('node:fs/promises');
const { randomUUID } = require('node:crypto');

// Docusaurus can run postBuild hooks concurrently. A sitemap/index reader
// must see the existing complete HTML or the new complete HTML, never the
// truncated file that fs.writeFile would otherwise expose during replacement.
async function writeAtomic(file, data) {
  const temp = file + '.' + randomUUID() + '.tmp';
  try {
    await fs.writeFile(temp, data);
    // Same directory: atomically replace the destination on one filesystem.
    await fs.rename(temp, file);
  } catch (error) {
    await fs.rm(temp, { force: true }).catch(() => {});
    throw error;
  }
}

module.exports = writeAtomic;
