const germanMessages = require('../src/data/ui-de.json');
// Insert lessons before the heading / TOC plugins run. Keep anchors stable across locales.
module.exports = function rgieLessons({ lessons }) {
  return (root, file) => {
    const path = file.path.replaceAll('\\', '/').replace(/\.mdx?$/, '');
    const lang = path.match(/\/i18n\/(nl|en|de)\//)?.[1] || 'fr';
    const list = lessons.filter((l) => path.endsWith(l.url.slice(5)));
    if (!list.length) return;
    const { children } = root;
    const h1 = children.findIndex((n) => n.type === 'heading' && n.depth === 1);
    const titleOf = (lesson) => lang === "de"
      ? germanMessages[lesson.en[0]] || lesson.en[0]
      : lesson[lang][0];
    const nav = list.map((x) => ({
      type: 'link',
      url: '#fiche-' + x.key,
      children: [{ type: 'text', value: titleOf(x) }],
    }));
    const label = {
      fr: 'Fiches interactives',
      nl: 'Interactieve fiches',
      en: 'Interactive cards',
      de: 'Interaktive Lernkarten',
    }[lang];
    children.splice(h1 + 1, 0, {
      type: 'paragraph',
      children: [
        { type: 'strong', children: [{ type: 'text', value: label + ' · ' }] },
        ...nav.flatMap((n, i) =>
          i ? [{ type: 'text', value: ' · ' }, n] : [n],
        ),
      ],
    });
    for (const x of [...list].reverse()) {
      const section = x.ref.split('.').slice(0, 2).join('.');
      const sectionText = new RegExp('(?:^|\\s)' + section.replace('.', '\\.') + '(?=\\.|\\s|$)');
      const start = children.findIndex(
        (n) =>
          n.type === 'heading' &&
          n.depth === 2 &&
          n.children.some((y) => y.value && (lang === 'de'
            ? sectionText.test(y.value)
            : y.value.includes(' ' + section + '.'))),
      );
      const at =
        x.book > 1
          ? children.findIndex((n) => n.type === 'heading' && n.depth === 2)
          : start + 1;
      if (at <= 0) throw Error('Missing chapter ' + section + ' in ' + path);
      children.splice(
        at,
        0,
        {
          type: 'heading',
          depth: x.book > 1 ? 2 : 3,
          data: { hProperties: { id: 'fiche-' + x.key } },
          children: [{ type: 'text', value: titleOf(x) }],
        },
        {
          type: 'mdxJsxFlowElement',
          name: 'Lab',
          attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: x.key }],
          children: [],
        },
      );
    }
  };
};
