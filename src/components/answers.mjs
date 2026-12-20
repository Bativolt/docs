// Extract complete paragraphs. Keep the order and conditions inside each paragraph.
const tokens = (s) =>
  s
    .toLowerCase().replace(/(\d)\s*[x×]\s*(?=\d)/g,'$1x')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .match(/[a-z0-9]+/g) || [];
const ignore = new Set(
  tokens(
    'est pour que une des du les avec cette vais puis comment pourquoi faire quelle quel quelles quels entre dans mettre dois besoin sur par combien placer peut peux doit installer selon mon mes faut aux belgique belge avoir sans tous pas quoi zijn van voor het een waarom moet mag hoe kan mijn wat above this does from what how that should can which for the are about belgium',
  ),
);
function words(s) {
  return [
    ...new Set(
      tokens(s)
        .filter((w) => w.length > 1 && !ignore.has(w))
        .map((w) => (w.length > 5 ? w.replace(/s$/, '') : w)),
    ),
  ];
}
export function extractAnswers(hits, question) {
  const query = words(question);
  if (!query.length) return [];
  const candidates = [];
  const scoped = hits.filter(
    (hit) =>
      !/(\/policy|\/disclaimer|\/electriciens-region|\/bibliotheque-electricite|\/parcours-electricite)$/.test(
        hit.url,
      ),
  );
  const weight = new Map(
    query.map((w) => [
      w,
      1 +
        Math.log(
          (1 + scoped.length) /
            (1 + scoped.filter((x) => words(x.text).includes(w)).length),
        ),
    ]),
  );
  for (const hit of scoped) {
    if (hit.priority && hit.excerpt) return [{ ...hit, answer: hit.excerpt }];
    const context = words(hit.title + ' ' + hit.h);
    for (const text of hit.text.split('\n')) {
      if (
        text.length < 58 ||
        text.length > 680 ||
        /https?:|www\.|^([•★]|[0-9]+[.)] |Source|Voir aussi|Lees ook|Read also|Retour |Lire aussi)|\?$/.test(
          text,
        )
      )
        continue;
      const paragraph = words(text);
      const matched = query.filter((w) => paragraph.includes(w));
      const count = query.filter(
        (w) => paragraph.includes(w) || context.includes(w),
      ).length;
      if (
        !matched.length ||
        count < Math.max(2, Math.ceil(query.length * 0.58))
      )
        continue;
      const score =
        matched.reduce((n, w) => n + weight.get(w), 0) +
        count * 0.65 +
        Math.min(2, hit.score / 45) +
        Number(hit.text.startsWith(text)) -
        0.001 * text.length;
      candidates.push({ ...hit, answer: text, score, matched });
    }
  }
  const ranked = candidates.sort((x, y) => y.score - x.score);
  const first = ranked[0];
  if (!first) return [];
  const extra = ranked.find(
    (x) =>
      x.url !== first.url &&
      x.score >= first.score * 0.78 &&
      x.matched.some((w) => !first.matched.includes(w)) &&
      x.answer !== first.answer,
  );
  return extra ? [first, extra] : [first];
}
const options = (lang) => ({
  expectedInputs: [{ type: 'text', languages: [lang] }],
  expectedOutputs: [{ type: 'text', languages: [lang] }],
});
export async function deviceAvailable(lang) {
  try {
    return (
      (await globalThis.LanguageModel?.availability(options(lang))) ===
      'available'
    );
  } catch {
    return false;
  }
}
// Use a pre-installed model only. Never start a model download.
export async function deviceAnswer(lang, question, hits, signal) {
  if (!hits.length || !(await deviceAvailable(lang))) return null;
  const session = await globalThis.LanguageModel.create({
    ...options(lang),
    signal,
  });
  try {
    const sources = hits
      .slice(0, 4)
      .map(({ title, h, text, excerpt }, i) => ({
        id: i + 1,
        title,
        h,
        excerpt,
        passage: text.slice(0, 650),
      }));
    const instruction = {
      fr: 'Réponds en français uniquement à partir des extraits belges. Préserve les exceptions et les dates. Ne donne aucune instruction de travaux dangereux. En cas de doute, laisse la réponse vide.',
      nl: 'Antwoord in het Nederlands op basis van de Belgische bronnen. Behoud uitzonderingen en datums. Geef geen gevaarlijke werkinstructies. Laat bij twijfel het antwoord leeg.',
      en: 'Answer in English only from the Belgian excerpts. Preserve exceptions and dates. Give no hazardous work instructions. Leave the answer empty if unsure.',
    }[lang];
    const raw = await session.prompt(
      instruction +
        ' JSON {"answer":"…","sources":[1]}. ' +
        JSON.stringify({ question, sources }),
      { signal },
    );
    const result = JSON.parse(raw);
    if (
      !result?.answer ||
      typeof result.answer !== 'string' ||
      result.answer.length > 800 ||
      /https?:|www\.|[<>]/.test(result.answer) ||
      !Array.isArray(result.sources) ||
      !result.sources.length ||
      result.sources.length > 3 ||
      result.sources.some((i) => !Number.isInteger(i) || !sources[i - 1])
    )
      return null;
    const cited = [...new Set(result.sources)].map((i) => hits[i - 1]);
    const nums =
      cited
        .map((x) => x.text)
        .join(' ')
        .match(/\d+/g) || [];
    if ((result.answer.match(/\d+/g) || []).some((n) => !nums.includes(n)))
      return null;
    return { mode: 'ai', answer: result.answer, sources: cited };
  } finally {
    session.destroy();
  }
}
