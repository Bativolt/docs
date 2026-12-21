import React, { useState } from 'react';
import { subject } from '../components/searchTopics.mjs';
import { useText } from '../components/atlas';
export default function SearchFeedback({ query, found }) {
  const { t, prefix, lang } = useText();
  const [topic, , path, label] = subject(query);
  const [status, set] = useState('');
  async function vote(value) {
    if (status === 'sent' || status === 'pending') return;
    set('pending');
    try {
      const response = await fetch('/api/search-feedback', {
        method: 'POST',
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, topic, value }),
      });
      set(response.ok && (await response.json()).ok ? 'sent' : 'failed');
    } catch {
      set('failed');
    }
  }
  return (
    <div className="bv-feedback">
      <a href={prefix + '/' + path}>{t(...label.split('|'))} →</a>
      <a href={prefix + '/forum'}>
        {t('Consulter le forum', 'Bekijk het forum', 'Visit forum')} →
      </a>
      <div role="status">
        {status === 'sent' ? (
          t(
            'Merci pour votre avis.',
            'Bedankt voor je feedback.',
            'Thanks for your feedback.',
          )
        ) : (
          <>
            <small>
              {t(
                'Avis facultatif. Seuls le thème, la langue et le vote sont comptés.',
                'Vrijwillig. Alleen het thema, de taal en je stem tellen mee.',
                'Optional. Only the topic, language and vote are counted.',
              )}
            </small>
            {found && (
              <button
                type="button"
                disabled={status === 'pending'}
                onClick={() => vote('helpful')}
              >
                👍 {t('Utile', 'Nuttig', 'Helpful')}
              </button>
            )}
            <button
              type="button"
              disabled={status === 'pending'}
              onClick={() => vote(found ? 'improve' : 'missing')}
            >
              {found
                ? '👎 ' + t('À améliorer', 'Kan beter', 'Needs work')
                : t(
                    'Signaler un sujet manquant',
                    'Ontbrekend onderwerp melden',
                    'Report a missing topic',
                  )}
            </button>
            {status === 'failed' && (
              <small>
                {t(
                  'Avis non enregistré. Réessayez.',
                  'Niet opgeslagen. Probeer opnieuw.',
                  'Not saved. Try again.',
                )}
              </small>
            )}
          </>
        )}
      </div>
    </div>
  );
}
