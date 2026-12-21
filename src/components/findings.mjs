import { decode } from './decode.mjs';
const plain = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[’']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const lead = /^(?:(?:[a-z]|\d{1,3})(?:\.\d+)*[.)°:\-]?\s+|[•▪●*–—-]\s*)/i;
const heading =
  /^(?:(?:liste|releve|description|detail) des |list of |overzicht (?:van )?(?:de )?)?(?:infractions?(?: (?:constatees?|relevees?|observees?|au rgie|a corriger))?|non[ -]?conformites?(?: constatees?)?|inbreuk(?:en)?|(?:vastgestelde )?(?:inbreuken|overtredingen|tekortkomingen)|violations?|deficiencies|non[ -]?compliances?|non[ -]?conformit(?:y|ies)|defects?)(?:\s*\(\d+\)|\s*\(suite\)|\s*\(vervolg\))?\s*(?:$|[:–—-]\s*(.*)$)/i;
const stop =
  /^(?:remarques?|observations?|derogations?|conclusions?|conseils?|recommandations?|commentaires?|signatures?|annexes?|mesures?|essais?|resultats? (?:des|du)|informations? (?:generales|complementaires)|donnees|identification|description de|renseignements|opmerkingen|afwijkingen|besluit|handtekening|bijlagen|metingen|aanbevelingen|remarks?|comments?|notes?|exemptions?|recommendations?|test results?|measurements?|appendix|general information|inspector|signature)\b/;
const none =
  /^(?:aucune?(?: infraction| non[ -]?conformite|$|[.!])|neant|sans objet|nihil|geen(?: inbreuk(?:en)?| overtredingen|$|[.!])|nvt|n a|none|no (?:violations?|defects?|non[ -]?compliances?)|nothing to report|0$)(?:\b|$)/;
const positive =
  /\b(?:en ordre|satisfaisant|in orde|conforme|conform|ok|passed|compliant|good|satisfactory|non applicable|not applicable)\s*[.!]*$/;
const problem =
  /\b(?:aucune? |geen |absence|absent\w*|manquant\w*|insuffisant\w*|non (?:conforme|assure\w*|raccorde\w*|protege\w*|repere\w*|realise\w*)|sans terre|pas en ordre|a (?:prevoir|completer|corriger|revoir|remplacer)|defectueux|inadequat|trop elevee?|ontbre\w*|niet (?:in orde|conform|aanwezig|aangesloten)|onvoldoende|missing|failed|faulty|not (?:present|connected|compliant)|insufficient|non[ -]?compliant)\b/;
const meta =
  /^(?:(?:page|pagina|bladzijde|p\.)\s*\d|\d+\s*\/\s*\d+|rapport (?:de|n)|kenmerk|keuringsverslag|inspection report|date|datum|nom|naam|name|adresse?|adres|address|ean|tel|e[ -]?mail|client|proprietaire|eigenaar|owner|inspecteur|agent visiteur|organisme|numero|code (?:rgie|description)|article description|www\.)\b/;
export function findings(pages) {
  const items = [],
    missing = [],
    fallback = [];
  let active = false,
    seen = false,
    explicitNone = false,
    uncertain = false,
    clipped = false;
  const pageHeaders = new Set();
  for (const [n, page] of pages.entries()) {
    const lines = page
      .split(/[\n•▪●]+/)
      .map((v) => v.trim())
      .filter(Boolean);
    if (!lines.length) missing.push(n + 1);
    let prev = null;
    for (let i = 0; i < lines.length; i++) {
      let raw = lines[i];
      const numbered = lead.test(raw);
      let q = plain(raw.replace(lead, ''));
      if (!q || meta.test(q) || /@/.test(q) || /^\d{18}$/.test(q)) continue;
      if (
        /^(infractions?|inbreuken|violations?)\s*(?:et|en|and|[/–-])\s*(?:remarques?|opmerkingen|remarks?)/.test(
          q,
        )
      ) {
        uncertain = seen = active = true;
        prev = null;
        continue;
      }
      const head = q.match(heading);
      if (head) {
        seen = true;
        active = true;
        prev = null;
        if (!head[1]) continue;
        if (stop.test(head[1])) {
          uncertain = true;
          continue;
        }
        raw = raw.slice(raw.search(/[:–—-]/) + 1).trim();
        q = head[1];
      }
      if (
        /^(?:remarques?|observations?|opmerkingen|remarks?|comments?|notes?|conclusions?)\s*:/.test(
          q,
        ) ||
        (stop.test(q) && !problem.test(q))
      ) {
        active = false;
        prev = null;
        continue;
      }
      if (none.test(q)) {
        if (active) {
          explicitNone = true;
          active = false;
        }
        prev = null;
        continue;
      }
      if (positive.test(q) && !problem.test(q)) {
        prev = null;
        continue;
      }
      if (
        /^(?:code|article|ref|reference|libelle|description|omschrijving|rgie|arei|suite|vervolg|continued|n°|[-–—.]+)$/i.test(
          q,
        )
      )
        continue;
      if (i < 2 && !numbered && !problem.test(q)) {
        if (pageHeaders.has(q) && !decode(q).result.size) continue;
        pageHeaders.add(q);
      }
      const candidate = { text: raw, page: n + 1 };
      if (!active) {
        if (!seen && problem.test(q) && decode(q).result.size)
          fallback.push(candidate);
        continue;
      }
      const code = /^(?:[A-Z]{0,4}[-.]?\d+(?:[.\/-]\d+)*[.)]?|[A-Z]{1,3}\d+)$/i;
      if (
        prev &&
        !numbered &&
        !code.test(raw) &&
        (code.test(prev.text) ||
          /[,:-]$/.test(prev.text) ||
          (/^[a-zà-ÿ]/.test(raw) &&
            !decode(raw).result.size &&
            !problem.test(plain(prev.text))))
      ) {
        prev.text += ' ' + raw;
        continue;
      }
      if (items.length >= 100) {
        clipped = true;
        break;
      }
      items.push(candidate);
      prev = candidate;
    }
  }
  const rows = seen ? items : fallback;
  return {
    rows: rows.slice(0, 100),
    missing,
    uncertain: uncertain || !seen || (explicitNone && items.length > 0),
    clipped: clipped || rows.length > 100,
  };
}
