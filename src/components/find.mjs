const featured = {
  'salle de bains': 'blog/rgie-salle-de-bains-cables-prises',
  badkamer: 'blog/rgie-salle-de-bains-cables-prises',
  bathroom: 'blog/rgie-salle-de-bains-cables-prises',
  'panneaux solaires': 'formation-photovoltaique',
  pv: 'formation-photovoltaique',
  rgie: 'docs/guide-rgie/introduction',
  arei: 'docs/guide-rgie/introduction',
  terre: 'docs/infractions/resistance-terre-non-conforme',
  aarding: 'docs/infractions/resistance-terre-non-conforme',
  earthing: 'docs/infractions/resistance-terre-non-conforme',
  borne: 'bornes-recharge-belgique',
  laadpaal: 'bornes-recharge-belgique',
  charging: 'bornes-recharge-belgique',
};
const aliases = [
  ['rgie', 'arei'],
  [
    'pv',
    'solaire',
    'solaires',
    'panneaux',
    'photovoltaïque',
    'zonnepanelen',
    'solar',
    'fotovoltaïsch',
  ],
  ['différentiel', 'rcd', 'differentieel', 'aardlekschakelaar'],
  ['terre', 'aarding', 'earthing', 'grounding'],
  ['ev', 've', 'borne', 'wallbox', 'laadpaal', 'charging'],
  ['schéma', 'plan', 'schema', 'diagram'],
  ['contrôle', 'keuring', 'inspection'],
  ['prise', 'stopcontact', 'socket'],
  ['sdb', 'bains', 'badkamer', 'bathroom'],
];
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const groups = aliases.map((group) => group.map(normalize));
const stop = new Set(
  'le la les un une de des du en pour avec sur het een van voor op the of for and in to'.split(
    ' ',
  ),
);
export function prepare(pages) {
  return pages.map(({ title, url, sections }) => ({
    title,
    url,
    name: normalize(title),
    parts: sections.map(([id, h, p]) => ({
      id,
      h,
      heading: normalize(h),
      body: normalize(p),
    })),
  }));
}
function near(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return (
    a.slice(i + Number(a.length >= b.length)) ===
    b.slice(i + Number(b.length >= a.length))
  );
}
export function find(pages, query) {
  const q = normalize(query);
  const terms = [
    ...new Set(q.split(' ').filter((x) => x && !stop.has(x))),
  ].slice(0, 8);
  if (!terms.length) return [];
  const keys = terms.map((t) => groups.find((g) => g.includes(t)) || [t]);
  return pages
    .flatMap(({ title, name, url, parts }) => {
      let best = 0,
        hit;
      for (const { id, h, heading, body } of parts) {
        let score = 0;
        for (let i = 0; i < terms.length; i++) {
          const t = terms[i],
            alts = keys[i];
          const value = name.includes(t)
            ? 15
            : heading.includes(t)
              ? 12
              : alts.some((a) => name.includes(a) || heading.includes(a))
                ? 9
                : body.includes(t)
                  ? 4
                  : alts.some((a) => body.includes(a))
                    ? 2
                    : t.length >= 5 &&
                        (name + ' ' + heading)
                          .split(' ')
                          .some((w) => near(t, w))
                      ? 1
                      : 0;
          if (!value) {
            score = 0;
            break;
          }
          score += value;
        }
        if (!score) continue;
        if (name.includes(q)) score += 18;
        if (heading.includes(q)) score += 15;
        if (!id && name.includes(q)) score += 5;
        if (body.includes(q)) score += 3;

        if (
          !id &&
          Object.hasOwn(featured, q) &&
          url.endsWith('/' + featured[q])
        )
          score += 60;
        if (score > best) {
          best = score;
          hit = {
            title,
            h,
            url: url + (id ? '#' + encodeURIComponent(id) : ''),
            score,
          };
        }
      }
      return hit ? [hit] : [];
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
}
