# Deutsch für die belgische Ausgabe

This branch adds German as a reading language for the Belgium edition only.
It does not create a Germany edition or claim that German VDE rules apply.
The canonical regulatory sources are the Belgian FÖD Wirtschaft:
[German books](https://economie.fgov.be/de/publication/allgemeine-vorschriften-fuer)
and the [current French texts and amendments](https://economie.fgov.be/fr/publications/reglement-general-sur-les).
Confirm the applicable revision; the government translations may differ in date.

The Belgian site includes de-BE at /de/. German articles may be shorter
than the French originals. Keep the link to the full article and the
source dates when expanding them. German search reads the local index.
No German question is sent to the AI endpoint. The German forum currently
provides editorial answers. Community accounts are available in FR/NL/EN.
Run npm run build, node scripts/test-german-preview.mjs,
node scripts/test-german-report.mjs and node scripts/audit-guides.mjs.
