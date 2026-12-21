const fs = require('node:fs')
const from='node_modules/pdfjs-dist'
const version=require('pdfjs-dist/package.json').version
const dir='static/pdf-reader/'+version
fs.mkdirSync(dir,{recursive:true})
for(const f of ['pdf.min.mjs','pdf.worker.min.mjs'])fs.copyFileSync(from+'/legacy/build/'+f,dir+'/'+f)
fs.copyFileSync(from+'/LICENSE',dir+'/LICENSE.txt')
