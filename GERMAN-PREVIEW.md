# Deutsch für die belgische Ausgabe

This branch adds German as a reading language for the Belgium edition only.
It does not create a Germany edition or claim that German VDE rules apply.
The canonical regulatory sources are the Belgian FÖD Wirtschaft:
[German books](https://economie.fgov.be/de/publication/allgemeine-vorschriften-fuer)
and the [current French texts and amendments](https://economie.fgov.be/fr/publications/reglement-general-sur-les).
Confirm the applicable revision; the government translations may differ in date.

* A production build is unchanged: `fr`, `nl`, `en`.
* Only an explicitly enabled build with `BATIVOLT_DE_PREVIEW=1`,
  adds `de`. The preview visibly distinguishes reading language and country,
  blocks indexing, and is excluded from the sitemap.
* German preview uses local guide search; it does not send questions to AI,
  collect search feedback, upload a report for review, or allow forum writes.
  Local report processing is separate.
* This branch contains the reviewed starting pages only; do not add unreviewed machine text to the public repository.
* The German text is a translation draft, not an electrical-safety review.
  A release requires a source-language comparison of all regulatory exceptions,
  values, units and negations, a review of translated dynamic controls and data,
  and route/anchor checks. Do not promote this branch with those gates open.

To validate: run `BATIVOLT_DE_PREVIEW=1 npm run build`, then
`node scripts/test-german-preview.mjs`.
