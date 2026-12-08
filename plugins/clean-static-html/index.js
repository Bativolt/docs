const fs = require('node:fs/promises');
const path = require('node:path');

// Docusaurus 3.6 runs React 18 streaming SSR, which can add raw NUL characters
// at UTF-8 boundaries. Strip only those forbidden HTML bytes in generated output.
// Upstream: https://github.com/meta/docusaurus/pull/10562
module.exports = function cleanStaticHtml() {
  async function cleanDirectory(directory) {
    let count = 0;
    for (const entry of await fs.readdir(directory, {withFileTypes: true})) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        count += await cleanDirectory(file);
      } else if (entry.isFile() && file.endsWith('.html')) {
        const rendered = await fs.readFile(file);
        if (!rendered.includes(0)) continue;
        await fs.writeFile(file, rendered.filter(byte => byte !== 0));
        count++;
      }
    }
    return count;
  }

  return {
    name: 'bativolt-clean-static-html',
    async postBuild({outDir}) {
      const count = await cleanDirectory(outDir);
      console.log(`[static-html] Cleaned invalid NUL bytes in ${count} generated HTML files.`);
    },
  };
};
