// Controlled editorial categories only; no query or URL is sent by the client.
const topics = Object.freeze({
  '/questions-controle-electrique#quand-controle-electrique': 'inspection-timing',
  '/hauteur-prise-sol-belgique': 'socket-height',
  '/lampe-qui-clignote': 'flickering-light',
  '/mise-en-conformite-appartement-bruxelles': 'brussels-apartment',
  '/docs/infractions/schema-electriques-absents': 'inspection-diagrams',
});
export const topicIds = [...Object.values(topics), 'other-guide', 'no-result'];
export const feedbackLocales = ['fr', 'nl', 'en'];
export function feedbackTopic(url) {
  if (!url) return 'no-result';
  const route = url.replace(/^\/(nl|en)(?=\/)/, '').replace(/\/$/, '');
  return Object.hasOwn(topics, route) ? topics[route] : 'other-guide';
}
