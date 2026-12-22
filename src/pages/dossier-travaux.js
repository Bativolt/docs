import React, { useState, useRef } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import s from '../components/solar/solar.module.css';
import css from './dossier.module.css';
const blank = () => ({ label: '', ref: '', qty: '1', cost: '', done: false });
function valid(r) {
  return (
    r &&
    typeof r.label === 'string' &&
    r.label.length <= 100 &&
    typeof r.ref === 'string' &&
    r.ref.length <= 32 &&
    typeof r.done === 'boolean' &&
    typeof r.qty === 'string' &&
    /^\d{1,4}$/.test(r.qty) &&
    +r.qty > 0 &&
    typeof r.cost === 'string' &&
    (r.cost === '' || /^\d{1,7}([.,]\d{1,2})?$/.test(r.cost))
  );
}
export default function Project() {
  const { t, prefix, lang } = useText(),
    [rows, set] = useState([blank()]),
    [error, fail] = useState(false),
    [file, offer] = useState(null);
  const anchor = useRef();
  const title = t(
    'Dossier et budget travaux',
    'Werkdossier en budget',
    'Project file and budget',
  );
  const desc = t(
    'Reliez chaque intervention à une pièce ou un circuit. Comparez les quantités et les prix de votre devis, puis préparez la visite de contrôle.',
    'Koppel elk werk aan een ruimte of kring. Vergelijk aantallen en offerteprijzen en bereid de keuring voor.',
    'Match tasks to rooms or circuits. Compare quantities and prices from your quote and prepare for inspection.',
  );
  const priced = rows.filter(
    (r) => valid(r) && r.cost !== '' && r.label.trim(),
  );
  const sum = (r) =>
    Math.round(Number(r.cost.replace(',', '.')) * 100) * Number(r.qty);
  const money = (n) =>
    (n / 100).toLocaleString(lang + '-BE', {
      style: 'currency',
      currency: 'EUR',
    });
  const update = (i, data) =>
    set(rows.map((r, k) => (i === k ? { ...r, ...data } : r)));
  const ready = rows.length && rows.every((r) => valid(r) && r.label.trim());
  function download() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify({ version: 1, rows })], {
        type: 'application/json',
      }),
    );
    anchor.current.href = url;
    anchor.current.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  async function open(e) {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    fail(false);
    offer(null);
    try {
      if (f.size > 100000) throw Error();
      const obj = JSON.parse(await f.text());
      if (
        obj.version !== 1 ||
        !Array.isArray(obj.rows) ||
        !obj.rows.length ||
        obj.rows.length > 60 ||
        !obj.rows.every(valid)
      )
        throw Error();
      offer(
        obj.rows.map(({ ref, label, cost, qty, done }) => ({
          ref,
          label,
          cost,
          qty,
          done,
        })),
      );
    } catch {
      fail(true);
    }
  }
  const labels = [
    t('Poste', 'Werk', 'Task'),
    t('Pièce / circuit', 'Ruimte / kring', 'Room / circuit'),
    t('Quantité', 'Aantal', 'Quantity'),
    t(
      'Prix unitaire TVAC (€)',
      'Stukprijs incl. btw (€)',
      'Unit price incl. VAT (€)',
    ),
  ];
  return (
    <Layout title={title} description={desc}>
      <main className={s.page}>
        <article>
          <h1>{title}</h1>
          <p>{desc}</p>
          <div className={s.stage}>
            <small>
              BATIVOLT ·{' '}
              {t(
                'Total des postes chiffrés',
                'Totaal geprijsde posten',
                'Total priced items',
              )}
            </small>
            <output aria-live="polite">
              {money(priced.reduce((a, r) => a + sum(r), 0))}
            </output>
            <p>
              {priced.length} / {rows.length}{' '}
              {t('chiffrés', 'geprijsd', 'priced')} ·{' '}
              {rows.filter((r) => r.done).length} / {rows.length}{' '}
              {t('terminés', 'klaar', 'completed')}
            </p>
            <progress
              max={rows.length}
              value={rows.filter((r) => r.done).length}
              style={{ width: '100%', accentColor: '#ffb429' }}
            />
            <p>
              {t(
                'Seuls vos prix comptent. Une ligne sans prix reste à chiffrer. Ce calcul ne vaut ni devis ni attestation.',
                'Alleen uw prijzen tellen. Lege bedragen blijven open. Dit is geen offerte of attest.',
                'Only your prices count. Blank prices are pending. This is neither a quote nor a certificate.',
              )}
            </p>
          </div>
          {rows.map((r, i) => (
            <fieldset className={css.line} key={i}>
              <legend>
                {i + 1} · {priced.includes(r) ? money(sum(r)) : '—'}
              </legend>
              {['label', 'ref', 'qty', 'cost'].map((k, j) => (
                <label key={k} data-value={r[k]}>
                  {labels[j]}
                  <input
                    value={r[k]}
                    autoComplete="off"
                    maxLength={[100, 32, 4, 10][j]}
                    inputMode={j < 2 ? 'text' : j === 2 ? 'numeric' : 'decimal'}
                    placeholder={j === 1 ? 'C3' : ''}
                    onChange={(e) => update(i, { [k]: e.target.value })}
                  />
                </label>
              ))}
              <label>
                <input
                  type="checkbox"
                  checked={r.done}
                  onChange={(e) => update(i, { done: e.target.checked })}
                />
                {t('Terminé', 'Klaar', 'Done')}
              </label>
              <button
                type="button"
                onClick={() =>
                  set(
                    rows.length === 1
                      ? [blank()]
                      : rows.filter((_, k) => k !== i),
                  )
                }
              >
                {t('Retirer', 'Verwijderen', 'Remove')}
              </button>
              {!valid(r) && (
                <p role="alert">
                  {t(
                    'Quantité entière positive et prix positif ou nul à deux décimales maximum.',
                    'Positief geheel aantal en prijs vanaf nul met maximaal twee decimalen.',
                    'Use a positive integer quantity and a nonnegative price with at most two decimals.',
                  )}
                </p>
              )}
            </fieldset>
          ))}
          <div className={css.controls}>
            <button
              disabled={rows.length >= 60}
              onClick={() => set([...rows, blank()])}
            >
              + {t('Ajouter un poste', 'Werk toevoegen', 'Add a task')}
            </button>
            <button disabled={!ready} onClick={download}>
              {t(
                'Enregistrer sur mon appareil',
                'Bewaar op toestel',
                'Save on device',
              )}{' '}
              · JSON
            </button>
            <a hidden download="bativolt-travaux.json" ref={anchor} />
            <button disabled={!ready} onClick={() => window.print()}>
              {t('Imprimer', 'Afdrukken', 'Print')} / PDF
            </button>
            <label>
              {t('Rouvrir un dossier', 'Dossier openen', 'Reopen file')}
              <input type="file" accept=".json" onChange={open} />
            </label>
            {file && (
              <button
                onClick={() => {
                  set(file);
                  offer(null);
                }}
              >
                {t(
                  'Remplacer la liste par le fichier',
                  'Vervang lijst door bestand',
                  'Replace list with file',
                )}{' '}
                ({file.length})
              </button>
            )}
            {error && (
              <p role="alert">
                {t('Fichier incompatible', 'Ongeldig bestand', 'Invalid file')}
              </p>
            )}
            <p>
              {t(
                'Données en mémoire dans cet onglet. Enregistrez avant de quitter. Le fichier local est en clair. Évitez toute donnée personnelle.',
                'Gegevens in dit tabblad. Bewaar voor u vertrekt. Het bestand is niet versleuteld. Vermijd persoonsgegevens.',
                'Data stays in this tab. Save before leaving. The local file is unencrypted. Avoid personal details.',
              )}
            </p>
          </div>
          <h2 id="dossier">
            {t('Avant la visite', 'Vóór de keuring', 'Before inspection')}
          </h2>
          <p>
            {t(
              'Pour chaque poste terminé, notez le repère, rassemblez les justificatifs et vérifiez que les plans correspondent aux travaux. Gardez le rapport original.',
              'Noteer per afgewerkt punt de code, verzamel bewijsstukken en vergelijk plannen en werken. Bewaar het originele verslag.',
              'For each completed task, record the identifier, gather evidence and compare plans to the work. Keep the original report.',
            )}
          </p>
          <div className={s.links}>
            <Link to={prefix + '/decodeur-rapport'}>
              {t('Décoder le rapport', 'Verslag lezen', 'Read report')}
            </Link>
            <Link to={prefix + '/preparer-controle'}>
              {t(
                'Préparer le contrôle',
                'Keuring voorbereiden',
                'Prepare inspection',
              )}
            </Link>
            <Link to={prefix + '/studio'}>Studio →</Link>
          </div>
        </article>
      </main>
    </Layout>
  );
}
