import { findings } from './findings.mjs';
import React, { useState, useRef, useEffect } from 'react';
import { useText } from './atlas';
import pdfPackage from 'pdfjs-dist/package.json';
import s from '../pages/decodeur.module.css';
export default function ReportPdf({ update, analyze }) {
  const { t, lang } = useText();
  const [loaded, setLoaded] = useState(false),
    [message, status] = useState(''),
    [busy, wait] = useState(false);
  const reader = useRef(null);
  const task = useRef(null),
    token = useRef(0);
  function clear() {
    token.current++;
    task.current?.destroy().catch(() => {});
    task.current = null;
    reader.current?.terminate();
    reader.current = null;
    setLoaded(false);
    status('');
    wait(false);
    update('');
  }
  useEffect(() => {
    window.addEventListener('pagehide', clear);
    return () => {
      window.removeEventListener('pagehide', clear);
      token.current++;
      reader.current?.terminate();
      task.current?.destroy().catch(() => {});
    };
  }, []);
  async function read(file) {
    if (!file) return;
    clear();
    const id = token.current;
    if (file.size > 15 * 1024 * 1024)
      return status(
        t(
          'PDF trop lourd. Maximum 15 Mo.',
          'Maximaal 15 MB.',
          'Maximum 15 MB.',
        ),
      );
    wait(true);
    let loading, ocr;
    try {
      const base = '/pdf-reader/' + pdfPackage.version + '/';
      const lib = await import(/* webpackIgnore: true */ base + 'pdf.min.mjs');
      lib.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.mjs';
      const data = await file.arrayBuffer();
      if (id !== token.current) return;
      loading = lib.getDocument({
        data,
        isEvalSupported: false,
        enableXfa: false,
        useSystemFonts: false,
        disableFontFace: true,
        verbosity: 0,
      });
      task.current = loading;
      const doc = await loading.promise;
      if (doc.numPages > 40) {
        status(
          t(
            'Limite de 40 pages. Sélectionnez un extrait.',
            'Maximaal 40 pagina’s. Kies een fragment.',
            'Maximum 40 pages. Select an extract.',
          ),
        );
        return;
      }
      const list = [],
        scans = [];
      async function scan(page) {
        const path = new URL(base + 'ocr/', location.origin).href;
        if (!ocr) {
          const { default: engine } = await import(
            /* webpackIgnore: true */ path + 'tesseract.esm.min.js'
          );
          ocr = await engine.createWorker(lang === 'de' ? ['deu', 'fra', 'nld'] : ['fra', 'nld', 'eng'], 1, {
            workerPath: path + 'worker.min.js',
            corePath: path,
            langPath: path,
            workerBlobURL: false,
            cacheMethod: 'none',
            gzip: false,
          });
          if (token.current !== id) {
            ocr.terminate();
            return '';
          }
          reader.current = ocr;
        }
        const canvas = document.createElement('canvas'),
          v = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({
          scale: Math.min(3, 2000 / Math.max(v.width, v.height)),
        });
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        try {
          await page.render({
            canvasContext: canvas.getContext('2d'),
            viewport,
          }).promise;
          if (token.current !== id) return '';
          return (await ocr.recognize(canvas)).data.text;
        } finally {
          canvas.width = canvas.height = 0;
        }
      }
      let length = 0;
      for (let i = 1; i <= doc.numPages; i++) {
        if (id !== token.current) return;
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        let last = null,
          rows = [];
        for (const item of content.items) {
          if (!item.str?.trim()) continue;
          const y = item.transform[5];
          if (last === null || Math.abs(y - last) > 3)
            rows.push(item.str.trim());
          else rows[rows.length - 1] += ' ' + item.str.trim();
          last = item.hasEOL ? null : y;
        }
        let text = rows.join('\n');
        if (
          text.replace(/\s/g, '').length < 55 &&
          (await page.getOperatorList()).fnArray.some(
            (op) =>
              op === lib.OPS.paintImageXObject ||
              op === lib.OPS.paintInlineImageXObject,
          )
        ) {
          scans.push(i);
          status(
            t('Lecture du scan', 'Scan lezen', 'Reading scan') +
              ' · ' +
              i +
              ' / ' +
              doc.numPages,
          );
          try {
            text = (await scan(page)) || text;
          } catch {
            text = '';
          }
          if (id !== token.current) return;
        }
        length += text.length;
        if (length > 500000) throw Error();
        list.push(text);
        page.cleanup();
      }
      if (id !== token.current) return;
      const found = findings(list,{strict:true});
      setLoaded(true);
      status('');
      analyze({ ...found, scans, total: list.length });
    } catch (e) {
      if (token.current === id)
        status(
          t(
            'Lecture impossible. Vérifiez le PDF ou copiez les constats sans données personnelles.',
            'Lezen lukt niet. Controleer de pdf of plak de vaststellingen zonder persoonsgegevens.',
            'Cannot read this PDF. Check the file or paste the findings without personal information.',
          ),
        );
    } finally {
      if (token.current === id) {
        wait(false);
        task.current = null;
      }
      if (ocr && reader.current === ocr) {
        reader.current = null;
        ocr.terminate();
      }
      if (loading) await loading.destroy().catch(() => {});
    }
  }
  return (
    <section className={s.upload}>
      <strong>
        {t(
          'Lecture locale par défaut.',
          'Standaard lokaal.',
          'Local by default.',
          'Lokale Verarbeitung auf Ihrem Gerät.',
        )}
      </strong>
      <p>
        {t(
          'Ce lecteur ne transmet pas votre fichier. Le partage volontaire d’une copie séparée se trouve plus bas. La lecture se fait dans votre navigateur. Effacez les données après utilisation, surtout sur un appareil partagé.',
          'Deze lezer verstuurt geen pdf. U kunt onderaan apart een kopie delen. Uw browser leest het bestand. Wis de gegevens na gebruik, zeker op een gedeeld toestel.',
          'This reader does not send the PDF. You can separately share a copy below. Your browser reads it locally. Clear the data after use, especially on shared devices.',
          'Ihr Browser liest die PDF-Datei lokal. Sie wird nicht an Bativolt gesendet. Löschen Sie nach dem Lesen die Ergebnisse, besonders auf gemeinsam genutzten Geräten.',
        )}
      </p>
      <label className={s.file}>
        {t(
          'Choisir mon rapport PDF',
          'Mijn pdf kiezen',
          'Choose my PDF report',
        )}
        <input
          type="file"
          accept="application/pdf,.pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            read(file);
          }}
        />
      </label>
      <small>
        {t(
          'PDF et scans · 15 Mo · 40 pages maximum',
          'Pdf en scans · 15 MB · maximaal 40 pagina’s',
          'PDF and scans · 15 MB · up to 40 pages',
        )}
      </small>
      {(loaded || busy || message) && (
        <button onClick={clear}>
          {t('Effacer le rapport', 'Verslag wissen', 'Clear report')}
        </button>
      )}
      <div role="status">
        {busy
          ? message || t('Lecture locale…', 'Lokaal lezen…', 'Reading locally…')
          : message}
      </div>
    </section>
  );
}
