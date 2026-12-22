import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { useText } from '../components/atlas';
import questions from '../data/questions.json';
import examples from '../data/examples.json';
import review from '../data/forum.json';
import styles from './forum.module.css';

export default function Forum() {
  const { lang } = useText();
  return lang === 'de' ? <GermanQuestions /> : <Community />;
}

function GermanQuestions() {
  const topics = [
    ['Welche Höhe ist für Lichtschalter sinnvoll?', 'Planen Sie Bedienhöhe, Türanschlag und Erreichbarkeit gemeinsam. Kennzeichnen Sie, ob das Maß ab dem fertigen Boden bis zur Mitte des Schalters gilt.', 'hauteur-prises-interrupteurs-appliques-cuisine-salle-de-bain','q-interrupteur'],
    ['Was ist ein gemischter Stromkreis?', 'Ein solcher Stromkreis versorgt sowohl Steckdosen als auch Beleuchtung. Für die Beurteilung werden die Anschlusspunkte und deren Zuordnung im Plan benötigt.', 'docs/infractions/circuits-mixtes-non-conformes','q-mixte'],
    ['Warum flackert meine Lampe?', 'Achten Sie darauf, ob nur ein Leuchtmittel oder mehrere Räume betroffen sind. Bei Knistern, Brandgeruch oder Überhitzung nicht weiter benutzen und umgehend eine Fachkraft hinzuziehen.', 'lampe-qui-clignote'],
    ['Was bedeutet „Schaltpläne nicht in Ordnung“?', 'Ein Plan kann fehlen oder vom tatsächlichen Zustand abweichen. Vergleichen Sie zum Beispiel die Bezeichnung C3 im Einlinienschema und im Lageplan.', 'docs/infractions/schema-electriques-absents'],
    ['Wann muss meine Anlage wieder geprüft werden?', 'Sehen Sie im letzten Bericht nach dem nächsten Prüftermin. Änderungen oder ein Verkauf können einen eigenen Prüfanlass begründen.', 'questions-controle-electrique','q-validite'],
    ['Wie hoch muss eine Steckdose sitzen?', 'Entscheidend sind unter anderem Raum, Montageart und die Bezugshöhe über dem fertigen Boden. Die Abbildung im Leitfaden zeigt den Messpunkt.', 'hauteur-prise-sol-belgique'],
    ['Was kostet eine Stunde Heizen?', 'Bei durchgehend 2 kW Leistung und einem Beispielpreis von 0,30 € je kWh sind es 0,60 €. Ein Thermostat kann die tatsächliche Laufzeit verkürzen.', 'formules-electriques'],
    ['Wie beginne ich mit der Sanierung meiner Wohnung in Brüssel?', 'Trennen Sie die Befunde zur Wohnung von den Gemeinschaftsanlagen. Fordern Sie fehlende Unterlagen bei der Verwaltung an und holen Sie vergleichbare Angebote ein.', 'mise-en-conformite-appartement-bruxelles'],
  ];
  return <Layout title="Fragen zur Elektrizität in Belgien" description="Antworten zu flackernden Lampen, Steckdosen, Prüfungen, Schaltplänen und Heizkosten in Belgien.">
    <main className={styles.wrap}><article>
      <h1>Häufige Fragen zur Elektrizität in Belgien</h1>
      <p>Antworten der Redaktion. Zum Schreiben wechseln Sie ins <a href="/forum">französische</a>, <a href="/nl/forum">niederländische</a> oder <a href="/en/forum">englische Forum</a>.</p>
      {topics.map(([q,a,url,id])=><section key={url} id={id || url.split('/').pop()}><h2>{q}</h2><p>{a}</p><Link to={'/de/'+url}>Zum Leitfaden →</Link></section>)}
      <p><Link to="/de/regles-forum">Forenregeln</Link></p>
    </article></main>
  </Layout>;
}

function Community() {
  const { lang, t, prefix } = useText();
  const [data, set] = useState({ posts: [] }),
    [mode, show] = useState('login'),
    [busy, wait] = useState(false),
    [error, warn] = useState(''),
    [filter, search] = useState(''),
    [reply, respond] = useState(null);
  const [category, select] = useState('');
  const [participate, toggle] = useState(false);
  const [pending, remember] = useState(null);
  const labels = {
    controle: t('Contrôle', 'Keuring', 'Inspections'),
    travaux: t('Travaux', 'Werken', 'Changes'),
    plans: t('Schémas', 'Schema’s', 'Drawings'),
    prises: t('Prises et commandes', 'Stopcontacten', 'Sockets'),
    bains: t('Salle de bains', 'Badkamer', 'Bathroom'),
    securite: t('Sécurité', 'Veiligheid', 'Safety'),
    lumiere: t('Éclairage', 'Verlichting', 'Lighting'),
    energie: t('Énergie', 'Energie', 'Energy'),
  };
  const me = data.viewer,
    signup = mode === 'signup';
  const title = t(
    'Forum électricité',
    'Elektriciteitsforum',
    'Electrical forum',
  );
  const desc = t(
    'Posez votre question sur l’électricité en Belgique. Comparez les réponses des membres avec les guides Bativolt.',
    'Stel uw vraag over elektriciteit in België. Vergelijk reacties van leden met de gidsen van Bativolt.',
    'Ask about electricity in Belgium. Compare member replies with Bativolt guides.',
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
        'J’accepte les règles et la reformulation, la fusion ou le retrait de mes contributions.',
        'Ik aanvaard de regels en het herformuleren, samenvoegen of verwijderen van mijn berichten.',
        'I accept the rules and allow edits, merging or removal of my posts.',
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
    if (location.hash === '#account') toggle(true);
  }, []);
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
      select('');

      if ((action === 'login' || action === 'signup') && pending) {
        respond(pending);
        requestAnimationFrame(() =>
          document.getElementById('q-' + pending)?.scrollIntoView(),
        );
        remember(null);
      } else respond(null);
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
      <button disabled={busy}>{t('Publier', 'Publiceren', 'Publish')}</button>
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
  const rows = data.posts.filter((r) => r.lang === lang);
  const editorial = [...review.answers, ...examples, ...questions].filter(
    (x) => x.lang === lang && !review.hidden.includes(x.id),
  );
  const free = rows.filter(
    (r) => !r.parent && !editorial.some((x) => x.id === r.id),
  );
  const normal = (s) =>
    s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const terms = normal(filter)
    .split(' ')
    .filter(
      (x) =>
        x.length > 1 &&
        ![
          'les',
          'des',
          'la',
          'le',
          'une',
          'un',
          'du',
          'de',
          'en',
          'je',
          'que',
          'mon',
          'ma',
          'pour',
        ].includes(x),
    );
  const matches = (r) =>
    (!category || r.category === category) &&
    terms.every((term) =>
      normal((r.question || r.text) + ' ' + (r.answer || '')).includes(
        term.replace(/s$/, ''),
      ),
    );
  const shown = [...free, ...editorial].filter(matches);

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
            <div className={styles.metrics}>
              {editorial.length}{' '}
              {t(
                'questions et réponses',
                'vragen en antwoorden',
                'questions and answers',
              )}{' '}
              ·{' '}
              <a href="#account" onClick={() => toggle(true)}>
                {t('Participer', 'Meedoen', 'Join in')} ↗
              </a>
            </div>
            {rules} ·{' '}
            {t(
              'Danger immédiat ? Mettez-vous à l’abri et appelez le 112.',
              'Direct gevaar? Ga in veiligheid en bel 112.',
              'Immediate danger? Get to safety and call 112.',
            )}
          </header>
          <div className={styles.grid}>
            <aside
              className={
                'community ' + (!me && !participate ? styles.compact : '')
              }
              id="account"
            >
              {!me && !participate && (
                <button className={styles.join} onClick={() => toggle(true)}>
                  {t(
                    'Poser une question ou répondre',
                    'Een vraag stellen of reageren',
                    'Ask or reply',
                  )}{' '}
                  →
                </button>
              )}
              {me ? (
                <>
                  <strong>{me.name}</strong>
                  {questionForm(null)}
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
                  <h2>
                    {t(
                      'Poser une question',
                      'Een vraag stellen',
                      'Ask a question',
                    )}
                  </h2>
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
              <nav className={styles.chips}>
                {[
                  '',
                  ...Object.keys(labels).filter((k) =>
                    editorial.some((r) => r.category === k),
                  ),
                ].map((k) => (
                  <button
                    key={k}
                    aria-pressed={category === k}
                    onClick={() => select(k)}
                  >
                    {labels[k] || t('Tout', 'Alles', 'All')}
                  </button>
                ))}
              </nav>
              <small aria-live="polite">
                {shown.length} / {free.length + editorial.length}
              </small>
              {!shown.length && (
                <p>
                  {t(
                    'Aucune question trouvée.',
                    'Geen vraag gevonden.',
                    'No matching questions.',
                  )}
                </p>
              )}
              {shown.map((r) => (
                <section key={r.id} className={r.author ? 'community' : ''}>
                  <div className={styles.q}>
                    {r.author && member(r)}
                    <a
                      className={styles.permalink}
                      href={'#q-' + r.id}
                      aria-label={t(
                        'Lien permanent',
                        'Permanente link',
                        'Permalink',
                      )}
                    >
                      #
                    </a>
                    <h2
                      data-guide={r.guide ? prefix + r.guide : undefined}
                      id={'q-' + r.id}
                    >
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
                  <div className={'community ' + styles.community}>
                    {rows
                      .filter((x) => x.parent === r.id)
                      .reverse()
                      .map((x) => (
                        <div key={x.id} className={styles.a}>
                          {member(x)}
                          <p>{x.text}</p>
                        </div>
                      ))}
                    {!r.duplicate &&
                      (me ? (
                        reply === r.id ? (
                          questionForm(r.id)
                        ) : (
                          <button onClick={() => respond(r.id)}>
                            {answer}
                          </button>
                        )
                      ) : (
                        <a
                          href="#account"
                          onClick={() => {
                            toggle(true);
                            remember(r.id);
                          }}
                        >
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
