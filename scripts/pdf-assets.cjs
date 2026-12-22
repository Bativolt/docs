const fs = require('node:fs');
const from = 'node_modules/pdfjs-dist';
const version = require('pdfjs-dist/package.json').version;
const dir = 'static/pdf-reader/' + version;
fs.mkdirSync(dir, { recursive: true });
for (const f of ['pdf.min.mjs', 'pdf.worker.min.mjs'])
  fs.copyFileSync(from + '/legacy/build/' + f, dir + '/' + f);
fs.copyFileSync(from + '/LICENSE', dir + '/LICENSE.txt');
const ocr = dir + '/ocr';
fs.mkdirSync(ocr, { recursive: true });
for (const f of [
  'worker.min.js',
  'worker.min.js.LICENSE.txt',
  'tesseract.esm.min.js',
  'tesseract.min.js.LICENSE.txt',
])
  fs.copyFileSync('node_modules/tesseract.js/dist/' + f, ocr + '/' + f);
for (const f of [
  'LICENSE',
  'tesseract-core-lstm.wasm.js',
  'tesseract-core-simd-lstm.wasm.js',
])
  fs.copyFileSync('node_modules/tesseract.js-core/' + f, ocr + '/' + f);
for (const lang of ['fra', 'nld', 'eng', 'deu'])
  fs.writeFileSync(
    ocr + '/' + lang + '.traineddata',
    require('node:zlib').gunzipSync(
      fs.readFileSync(
        'node_modules/@tesseract.js-data/' +
          lang +
          '/4.0.0_best_int/' +
          lang +
          '.traineddata.gz',
      ),
    ),
  );
