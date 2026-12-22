import React, { useState, useRef } from 'react';
import { useText } from './atlas';
import s from '../pages/decodeur.module.css';
export default function ReportShare() {
  const { t, prefix } = useText(),
    [file, set] = useState(null),
    [agree, accept] = useState(false),
    [code, receipt] = useState(''),
    [input, edit] = useState(''),
    [status, msg] = useState(''),
    [busy, wait] = useState(false);
  const field = useRef();
  const valid = /^[a-f0-9]{64}$/.test(input);
  async function send(remove) {
    if (
      busy ||
      (!remove && (!agree || !file || file.size > 4500000)) ||
      (remove && !valid)
    )
      return;
    wait(true);
    msg('');
    try {
      const token = remove
        ? input
        : Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) =>
            b.toString(16).padStart(2, '0'),
          ).join('');
      if (!remove) {
        receipt(token);
        edit(token);
      }
      const res = await fetch('/api/report-review', {
        method: 'POST',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        headers: {
          'X-Removal-Token': token,
          'X-Action': remove ? 'withdraw' : 'submit',
          ...(!remove
            ? {
                'Content-Type': 'application/pdf',
                'X-Consent': 'redacted-review-v1',
              }
            : {}),
        },
        body: remove ? undefined : file,
      });
      const data = await res.json();
      if (!res.ok || !(remove ? data.removed : data.received)) throw Error();
      if (remove) {
        receipt('');
        edit('');
        msg(
          t(
            'Retrait traité. Si le code correspondait à un dépôt, le fichier a été supprimé.',
            'Intrekking verwerkt. Bij een juiste code is het bestand verwijderd.',
            'Withdrawal processed. A matching file, if present, was deleted.',
          ),
        );
      } else {
        msg(
          t('Copie reçue', 'Kopie ontvangen', 'Copy received') +
            ' · ' +
            data.id,
        );
        field.current.value = '';
        set(null);
      }
    } catch {
      msg(
        t(
          'Opération non confirmée. Conservez le code et contactez docs@bativolt.com si nécessaire.',
          'Niet bevestigd. Bewaar de code en contacteer zo nodig docs@bativolt.com.',
          'Unconfirmed. Keep the code and contact docs@bativolt.com if needed.',
        ),
      );
    } finally {
      accept(false);
      wait(false);
    }
  }
  return (
    <details className={s.share}>
      <summary>
        {t(
          'Facultatif · partager un PDF anonymisé ou retirer mon accord',
          'Optioneel · anonieme pdf delen of toestemming intrekken',
          'Optional · share a redacted PDF or withdraw consent',
        )}
      </summary>
      <p>
        {t(
          'Le décodage fonctionne sans partage. Pour améliorer les prochaines lectures et les guides, l’équipe documentaire Bativolt peut examiner une copie séparée pendant 7 jours maximum. Aucune réponse individuelle garantie.',
          'Delen is niet nodig. Het documentatieteam van Bativolt kan een aparte kopie maximaal 7 dagen bekijken om de lezer en gidsen te verbeteren. Geen persoonlijk antwoord gegarandeerd.',
          'Sharing is optional. Bativolt’s documentation team may review a separate copy for up to 7 days to improve parsing and guides. No individual reply is guaranteed.',
        )}
      </p>
      <p>
        {t(
          'Préparez uniquement les pages utiles. Supprimez définitivement noms, adresses, EAN, signatures, photos, QR codes et métadonnées. Un rectangle noir peut laisser le texte lisible. En cas de doute, ne partagez rien.',
          'Gebruik enkel relevante pagina’s. Verwijder namen, adressen, EAN, handtekeningen, foto’s, QR-codes en metadata definitief. Een zwart vlak kan tekst leesbaar laten. Deel niets bij twijfel.',
          'Keep only relevant pages. Permanently remove names, addresses, EAN, signatures, photos, QR codes and metadata. Black boxes may leave underlying text readable. If unsure, do not share.',
        )}
      </p>
      <a href={prefix + '/policy#pdf'} target="_blank" rel="noreferrer">
        {t(
          'Accès, conservation et droits',
          'Toegang, bewaring en rechten',
          'Access, retention and rights',
        )}{' '}
        ↗
      </a>
      <label>
        {t('Copie anonymisée', 'Geanonimiseerde kopie', 'Redacted copy')} · PDF
        ≤ 4.5 MB
        <input
          type="file"
          ref={field}
          accept="application/pdf"
          disabled={busy || !!code}
          onChange={(e) => {
            set(e.target.files[0]);
            accept(false);
            msg('');
          }}
        />
      </label>
      {file?.size > 4500000 && (
        <p role="alert">
          {t('Copie trop lourde', 'Bestand te groot', 'File too large')}
        </p>
      )}
      <label>
        <input
          type="checkbox"
          checked={agree}
          disabled={!file || busy || !!code}
          onChange={(e) => accept(e.target.checked)}
        />
        {t(
          'Je suis autorisé à transmettre cette copie anonymisée et je consens à son envoi et à son analyse par Bativolt dans ce seul but.',
          'Ik mag deze anonieme kopie delen en stem in met de verzending en analyse door Bativolt voor dit doel alleen.',
          'I am authorised to share this redacted copy and consent to Bativolt receiving and analysing it for this purpose only.',
        )}
      </label>
      <button
        disabled={!file || !agree || busy || !!code || file?.size > 4500000}
        onClick={() => send(false)}
      >
        {t('Envoyer cette copie', 'Kopie verzenden', 'Send this copy')}
      </button>
      <p role="status">{busy ? '…' : status}</p>
      {code && (
        <p>
          {t(
            'Conservez ce code privé avant de quitter la page.',
            'Bewaar deze privécode voor u weggaat.',
            'Save this private code before leaving.',
          )}{' '}
          <code>{code}</code>
        </p>
      )}
      <label>
        {t('Code de retrait', 'Intrekkingscode', 'Withdrawal code')}
        <input
          autoComplete="off"
          spellCheck={false}
          value={input}
          onChange={(e) => edit(e.target.value.trim())}
          disabled={busy || !!code}
        />
      </label>
      <button disabled={!valid || busy} onClick={() => send(true)}>
        {t(
          'Retirer mon accord et supprimer',
          'Intrekken en verwijderen',
          'Withdraw and delete',
        )}
      </button>
    </details>
  );
}
