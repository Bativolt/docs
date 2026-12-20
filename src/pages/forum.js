import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import examples from '../data/examples.json';
import review from '../data/forum.json';
import styles from './forum.module.css';

export default function Forum() {
  const { lang, t, prefix } = useText();
  const [data, set] = useState({ posts: [], mine: [], readOnly: true }),
    [mode, show] = useState('login'),
    [busy, wait] = useState(false),
    [error, warn] = useState(''),
    [filter, search] = useState(''),
    [reply, respond] = useState(null);
  const statusLabel = {
    pending: t('En attente', 'In behandeling', 'Awaiting review'),
    rejected: t('Refusé', 'Geweigerd', 'Declined'),
    duplicate: t('Doublon', 'Dubbel', 'Duplicate'),
    approved: t('Vérifié', 'Goedgekeurd', 'Approved'),
    withdrawn: t('Retiré', 'Ingetrokken', 'Withdrawn'),
  };
  const me = data.viewer,
    readOnly = data.readOnly !== false,
    signup = mode === 'signup';
  const title = t(
    'Forum électricité',
    'Elektriciteitsforum',
    'Electrical forum',
  );
  const desc = t(
    'Questions et réponses vérifiées sur l’électricité en Belgique. Les contributions inédites font l’objet d’une modération avant publication.',
    'Gecontroleerde vragen en antwoorden over elektriciteit in België. Nieuwe bijdragen worden vóór publicatie beoordeeld.',
    'Reviewed questions and answers about electricity in Belgium. New contributions are checked before publication.',
  );
  const rules = (
    <Link to={prefix + '/regles-forum'} target="_blank">
      {t('Règles du forum', 'Forumregels', 'Forum rules')}
    </Link>
  );
  const accepted = (
    <label>
      <input type="checkbox" name="accept" value="v1" required />{' '}
      {t(
        'J’accepte les règles. Ma contribution est d’abord privée ; elle peut être refusée, reformulée, fusionnée ou retirée.',
        'Ik aanvaard de regels. Mijn bijdrage blijft eerst privé en kan worden geweigerd, aangepast, samengevoegd of verwijderd.',
        'I accept the rules. My contribution is initially private and can be declined, edited, merged or removed.',
      )}{' '}
      {rules}
    </label>
  );
  const unavailable = t(
    'Service indisponible. Réessayez plus tard.',
    'Dienst niet beschikbaar. Probeer het later opnieuw.',
    'Service unavailable. Try again later.',
  );
  async function send(body) {
    wait(true);
    warn('');
    try {
      const r = await fetch(
        '/api/forum',
        body
          ? {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(body),
            }
          : {},
      );
      if (!r.ok) {
        warn(
          {
            401: t(
              'Identifiants incorrects ou session expirée.',
              'Ongeldige gegevens of sessie verlopen.',
              'Invalid credentials or expired session.',
            ),
            400: t(
              'Vérifiez vos champs. Évitez liens, coordonnées et insultes.',
              'Controleer de velden. Geen links, contactgegevens of beledigingen.',
              'Check your entries. No links, contact details or insults.',
            ),
            409: t(
              'Compte ou texte déjà présent. Consultez les questions existantes.',
              'Account of bericht bestaat al. Bekijk de bestaande vragen.',
              'Existing account or post. Check earlier questions.',
            ),
            429: t(
              'Patientez avant de réessayer.',
              'Wacht even.',
              'Please wait before retrying.',
            ),
          }[r.status] || unavailable,
        );
        return false;
      }
      const result = await r.json();
      set(result);
      return true;
    } catch {
      warn(unavailable);
      return false;
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    send().then(() =>
      document.getElementById(location.hash.slice(1))?.scrollIntoView(),
    );
  }, []);
  const login = t('Connexion', 'Aanmelden', 'Sign in'),
    create = t('Créer un compte', 'Registreren', 'Create account'),
    answer = t('Répondre', 'Antwoorden', 'Reply');
  const form = (action, parent) => async (e) => {
    e.preventDefault();
    const el = e.currentTarget;
    const b = Object.fromEntries(new FormData(el));
    if (await send({ ...b, action, parent, lang, pro: b.pro === 'yes' })) {
      el.reset();
      respond(null);
      search('');
    }
  };
  const questionForm = (parent) => (
    <form onSubmit={form('post', parent)}>
      <label>
        {parent ? answer : t('Votre question', 'Uw vraag', 'Your question')}
        <textarea
          name="text"
          minLength={12}
          maxLength={1100}
          required
          placeholder={t(
            'Décrivez la situation sans nom, adresse, lien ou numéro de téléphone.',
            'Beschrijf de situatie zonder naam, adres, link of telefoonnummer.',
            'Describe the situation without names, addresses, links or phone numbers.',
          )}
        />
      </label>
      {accepted}
      <button disabled={busy}>{t('Soumettre à la modération', 'Indienen voor moderatie', 'Submit for review')}</button>
    </form>
  );
  const remove = t('Supprimer', 'Verwijderen', 'Delete');
  function member(r) {
    return (
      <div className={styles.by}>
        <b aria-hidden="true">{r.author.name.slice(0, 2).toUpperCase()}</b>{' '}
        {r.author.name} ·{' '}
        {r.author.pro
          ? t('Pro déclaré', 'Zelfverklaarde pro', 'Self-declared pro')
          : t('Particulier', 'Particulier', 'Individual')}{' '}
        · {new Date(r.at).toLocaleDateString(lang)}
        {r.author.id === me?.id ? (
          <button
            disabled={busy}
            onClick={() =>
              confirm(remove + ' ?') && send({ action: 'remove', id: r.id })
            }
          >
            {remove}
          </button>
        ) : (
          <a href={'mailto:docs@bativolt.com?subject=Forum%20' + r.id}>
            {t('Signaler', 'Melden', 'Report')}
          </a>
        )}
      </div>
    );
  }
  const rows = []; // Community drafts never belong in a public response.
  const editorial = [...examples, ...review.answers].filter(
    (x) => x.lang === lang && !review.hidden.includes(x.id),
  );
  const free = rows.filter(
    (r) => !r.parent && !editorial.some((x) => x.id === r.id),
  );
  const matches = (r) =>
    (r.question || r.text || '')
      .toLowerCase()
      .includes(filter.trim().toLowerCase());
  return (
    <Layout title={title} description={desc}>
      <main className={styles.wrap}>
        <article>
          <header>
            <small>
              BATIVOLT / {t('Entraide', 'Samen helpen', 'Community')}
            </small>
            <h1>{title}</h1>
            <p>{desc}</p>
            {rules} ·{' '}
            {t(
              'Danger immédiat ? Mettez-vous à l’abri et appelez le 112.',
              'Direct gevaar? Ga in veiligheid en bel 112.',
              'Immediate danger? Get to safety and call 112.',
            )}
          </header>
          <div className={styles.grid}>
            <aside className="community" id="account">
              {readOnly ? (
                <>
                  <strong>{t('Lecture seule', 'Alleen lezen', 'Read only')}</strong>
                  <p>{t(
                    'Les réponses vérifiées restent consultables. Les comptes et les contributions sont temporairement en pause.',
                    'Goedgekeurde antwoorden blijven beschikbaar. Accounts en bijdragen zijn tijdelijk gesloten.',
                    'Reviewed answers remain available. Accounts and contributions are temporarily paused.',
                  )}</p>
                  <Link to={prefix + '/policy'}>{t('Confidentialité et demandes de suppression', 'Privacy en verzoeken om verwijdering', 'Privacy and deletion requests')}</Link>
                </>
              ) : me ? (
                <>
                  <strong>{me.name}</strong>
                  {questionForm(null)}
                  {data.mine?.some((item) => item.lang === lang) && (
                    <ul aria-label={t('Mes envois', 'Mijn bijdragen', 'My submissions')}>
                      {data.mine.filter((item) => item.lang === lang).map((item) => (
                        <li key={item.id}>
                          {new Date(item.at).toLocaleDateString(lang)} · {statusLabel[item.status]}
                          {item.canonicalId && <a href={'#q-' + item.canonicalId}> {t('Voir', 'Bekijk', 'Open')}</a>}
                          {item.status === 'pending' && (
                            <button disabled={busy} onClick={() => send({action: 'remove', id: item.id})}>
                              {t('Retirer', 'Intrekken', 'Withdraw')}
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  <button onClick={() => send({ action: 'logout' })}>
                    {t('Déconnexion', 'Afmelden', 'Sign out')}
                  </button>{' '}
                  <button
                    onClick={() =>
                      confirm(
                        t(
                          'Effacer le compte, ses publications et les réponses à ses questions ?',
                          'Account, berichten en bijbehorende reacties wissen?',
                          'Delete account, posts and replies to your questions?',
                        ),
                      ) && send({ action: 'erase' })
                    }
                  >
                    {remove} · {me.name}
                  </button>
                </>
              ) : (
                <>
                  <h3>
                    {t(
                      'Poser une question',
                      'Een vraag stellen',
                      'Ask a question',
                    )}
                  </h3>
                  <button aria-pressed={!signup} onClick={() => show('login')}>
                    {login}
                  </button>{' '}
                  <button aria-pressed={signup} onClick={() => show('signup')}>
                    {create}
                  </button>
                  <form key={mode} onSubmit={form(mode)}>
                    <label>
                      E-mail
                      <input
                        required
                        type="email"
                        name="email"
                        autoComplete="email"
                      />
                    </label>
                    <label>
                      {t('Mot de passe', 'Wachtwoord', 'Password')} (15–160)
                      <input
                        required
                        type="password"
                        name="password"
                        minLength={15}
                        maxLength={160}
                        autoComplete={
                          signup ? 'new-password' : 'current-password'
                        }
                      />
                    </label>
                    {signup && (
                      <>
                        <label>
                          {t('Pseudo public', 'Publieke naam', 'Public alias')}
                          <input
                            name="name"
                            minLength={2}
                            maxLength={32}
                            required
                          />
                        </label>
                        <select name="pro" aria-label="Profil">
                          <option value="no">
                            {t('Particulier', 'Particulier', 'Individual')}
                          </option>
                          <option value="yes">
                            {t(
                              'Professionnel',
                              'Professioneel',
                              'Professional',
                            )}
                          </option>
                        </select>
                        <small>
                          {t(
                            'E-mail non vérifié. Conservez votre mot de passe, la récupération par e-mail est indisponible.',
                            'E-mail niet geverifieerd. Bewaar uw wachtwoord. Herstel via e-mail is niet beschikbaar.',
                            'Email is unverified. Save your password. Email recovery is unavailable.',
                          )}
                        </small>
                        {accepted}
                      </>
                    )}
                    <button disabled={busy}>{signup ? create : login}</button>
                  </form>
                </>
              )}
            </aside>
            <div>
              {error && <div role="alert">{error}</div>}
              <input
                className="community"
                type="search"
                value={filter}
                onChange={(e) => search(e.target.value)}
                aria-label="Forum"
                placeholder={t(
                  'Chercher une question…',
                  'Zoek een vraag…',
                  'Find a question…',
                )}
              />
              {![...free, ...editorial].some(matches) && (
                <p>
                  {t(
                    'Aucune question trouvée.',
                    'Geen vraag gevonden.',
                    'No matching questions.',
                  )}
                </p>
              )}
              {[...free, ...editorial].filter(matches).map((r) => (
                <section key={r.id} className={r.author ? 'community' : ''}>
                  <div className={styles.q}>
                    {r.author && member(r)}
                    <h2 id={'q-' + r.id}>
                      {r.duplicate ? (
                        <a
                          href={'#q-' + r.duplicate}
                          onClick={() => search('')}
                        >
                          {t(
                            'Voir la question similaire',
                            'Zie dezelfde vraag',
                            'See matching question',
                          )}{' '}
                          →
                        </a>
                      ) : (
                        r.question || r.text
                      )}
                    </h2>
                  </div>
                  {r.answer && (
                    <div className={styles.a}>
                      <strong>
                        {r.source
                          ? t(
                              'Réponse IA · sources',
                              'AI-antwoord · bronnen',
                              'AI answer · sources',
                            )
                          : 'Bativolt · Docs'}
                      </strong>
                      <p>{r.answer}</p>
                      <Link to={prefix + r.guide}>
                        {t('Lire le guide', 'Lees de gids', 'Read the guide')} →
                      </Link>{' '}
                      {r.source && (
                        <a href={r.source}>
                          {' '}
                          ↗ {t('Source', 'Bron', 'Source')}
                        </a>
                      )}
                    </div>
                  )}
                  <div className="community">
                    {rows
                      .filter((x) => x.parent === r.id)
                      .reverse()
                      .map((x) => (
                        <div key={x.id} className={styles.a}>
                          {member(x)}
                          <p>{x.text}</p>
                        </div>
                      ))}
                    {!readOnly && !r.duplicate &&
                      (me ? (
                        reply === r.id ? (
                          questionForm(r.id)
                        ) : (
                          <button onClick={() => respond(r.id)}>
                            {answer}
                          </button>
                        )
                      ) : (
                        <a href="#account">
                          {login} · {answer}
                        </a>
                      ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
    </Layout>
  );
}
