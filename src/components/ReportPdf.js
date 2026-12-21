import React, { useState, useRef, useEffect } from 'react';
import { useText } from './atlas';
import pdfPackage from 'pdfjs-dist/package.json';
import s from '../pages/decodeur.module.css';
export default function ReportPdf({ update }) {
  const { t } = useText();
  const [selected, mark] = useState([]);
  const [pages, setPages] = useState([]),
    [message, status] = useState(''),
    [busy, wait] = useState(false),
    [index, pick] = useState(0);
  const task = useRef(null),
    token = useRef(0);
  function clear() {
    token.current++;
    task.current?.destroy().catch(() => {});
    task.current = null;
    mark([]);
    setPages([]);
    pick(0);
    status('');
    wait(false);
    update('');
  }
  useEffect(() => {
    window.addEventListener('pagehide', clear);
    return () => {
      window.removeEventListener('pagehide', clear);
      token.current++;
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
    let loading;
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
      const list = [];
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
        const text = rows.join('\n');
        length += text.length;
        if (length > 500000) throw Error();
        list.push(text);
        page.cleanup();
      }
      if (id !== token.current) return;
      const first = list.findIndex((v) =>
        /infraction|inbreuk|overtreding|non.conform|violation|deficienc/i.test(
          v,
        ),
      );
      setPages(list);
      pick(Math.max(0, first));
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
      if (loading) await loading.destroy().catch(() => {});
    }
  }
  return (
    <section className={s.upload}>
      <strong>
        {t(
          'Votre rapport reste sur votre appareil.',
          'Uw verslag blijft op uw toestel.',
          'Your report stays on your device.',
        )}
      </strong>
      <p>
        {t(
          'Bativolt ne reçoit ni ne conserve votre PDF ou son texte. La lecture se fait dans votre navigateur. Effacez les données après utilisation, surtout sur un appareil partagé.',
          'Bativolt ontvangt of bewaart uw pdf of tekst niet. Uw browser leest het bestand. Wis de gegevens na gebruik, zeker op een gedeeld toestel.',
          'Bativolt does not receive or store your PDF or its text. Your browser reads it locally. Clear the data after use, especially on shared devices.',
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
          'PDF texte · 15 Mo · 40 pages maximum',
          'Tekst-pdf · 15 MB · maximaal 40 pagina’s',
          'Text PDF · 15 MB · up to 40 pages',
        )}
      </small>
      {(pages.length > 0 || busy || message) && (
        <button onClick={clear}>
          {t('Effacer le rapport', 'Verslag wissen', 'Clear report')}
        </button>
      )}
      <div role="status">
        {busy
          ? t('Lecture locale…', 'Lokaal lezen…', 'Reading locally…')
          : message}
      </div>
      {pages.length > 0 && (
        <>
          <p>
            {t(
              'Choisissez la page des infractions et ajoutez uniquement les lignes concernées. Relisez le texte extrait, en particulier les valeurs et les unités.',
              'Kies de pagina met inbreuken en voeg alleen de betrokken regels toe. Controleer de tekst, waarden en eenheden.',
              'Choose the findings page and add only relevant lines. Review extracted text, especially values and units.',
            )}
          </p>
          <label>
            {t('Page', 'Pagina', 'Page')}{' '}
            <select
              value={index}
              onChange={(e) => pick(Number(e.target.value))}
            >
              {pages.map((v, i) => (
                <option key={i} value={i}>
                  {i + 1} / {pages.length}
                </option>
              ))}
            </select>
          </label>
          {pages[index] ? (
            <div className={s.lines}>
              {pages[index].split('\n').map((line, i) => (
                <button
                  key={i}
                  onClick={() => {
                    update((v) => (v ? v + '\n' + line : line));
                    mark((a) => [...a, index + '-' + i]);
                  }}
                >
                  {selected.includes(index + '-' + i) ? '✓' : '＋'} {line}
                </button>
              ))}
            </div>
          ) : (
            <p>
              {t(
                'Aucun texte lisible sur cette page. Pour un scan, recopiez les constats ou utilisez la reconnaissance de texte de votre appareil.',
                'Geen leesbare tekst. Typ de vaststellingen of gebruik de tekstherkenning van uw toestel.',
                'No readable text. For scans, type the findings or use your device’s text recognition.',
              )}
            </p>
          )}
        </>
      )}
    </section>
  );
}
