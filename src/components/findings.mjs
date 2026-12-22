import { specific } from './remedies.mjs';
import { decode } from './decode.mjs';
const plain = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/[’']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const lead = /^(?:(?:[a-z][.)]|\d{1,5}(?:\.\d+)*[.)°:\-]?)\s+|[•▪●*–—-]\s*)/i;
const heading =
  /^(?:(?:liste|releve|description|detail) des |list of |overzicht (?:van )?(?:de )?)?(?:infractions?(?: (?:constatees?|relevees?|observees?|au rgie|a corriger))?|non[ -]?conformites?(?: constatees?)?|inbreuk(?:en)?|(?:vastgestelde )?(?:inbreuken|overtredingen|tekortkomingen)|violations?|deficiencies|non[ -]?compliances?|non[ -]?conformit(?:y|ies)|defects?|(?:festgestellte )?(?:mangel|beanstandungen|verstosse|nichtkonformitaten))(?:\s*\(\d+\)|\s*\(suite\)|\s*\(vervolg\))?\s*(?:$|[:–—-]\s*(.*)$)/i;
const stop =
  /^(?:remarques?|observations?|derogations?|conclusions?|conseils?|recommandations?|commentaires?|signatures?|annexes?|mesures?|essais?|resultats? (?:des|du)|informations? (?:generales|complementaires)|donnees|identification|description de|renseignements|opmerkingen|afwijkingen|besluit|handtekening|bijlagen|metingen|aanbevelingen|remarks?|comments?|notes?|exemptions?|recommendations?|test results?|measurements?|appendix|general information|inspector|signature|bemerkungen|schlussfolgerungen|empfehlungen|anlage[n]?|unterschrift)\b/;
const none =
  /^(?:aucune?(?: infraction| non[ -]?conformite|$|[.!])|neant|sans objet|nihil|geen(?: inbreuk(?:en)?| overtredingen|$|[.!])|nvt|n a|none|no (?:violations?|defects?|non[ -]?compliances?)|nothing to report|keine (?:mangel|beanstandungen|verstosse)|0$)(?:\b|$)/;
const positive =
  /\b(?:en ordre|satisfaisant|in orde|conforme|conform|ok|passed|compliant|good|satisfactory|non applicable|not applicable|in ordnung|vorschriftsmassig|bestanden)\s*[.!]*$/;
const problem =
  /\b(?:aucun(?:e)?|geen|absence|absent\w*|manquant\w*|insuffisant\w*|non (?:conformites?|conformes?|assure\w*|raccorde\w*|protege\w*|repere\w*|realise\w*)|sans terre|pas en ordre|a (?:prevoir|completer|corriger|revoir|remplacer)|defectueux|inadequat|trop elevee?|ontbre\w*|niet (?:in orde|conform|aanwezig|aangesloten)|onvoldoende|missing|failed|faulty|not (?:present|connected|compliant)|insufficient|non[ -]?compliant|fehlt|fehlen|fehlend\w*|nicht (?:nachgewiesen|vorhanden|angeschlossen|in ordnung|konform|bestanden|ausreichend)|zu (?:niedrig|hoch)|unzureichend|beschadigt|defekt)\b/;
const meta =
  /^(?:(?:page|pagina|bladzijde|p\.)\s*\d|\d+\s*\/\s*\d+|rapport (?:de|n)|kenmerk|keuringsverslag|inspection report|date|datum|nom|naam|name|adresse?|adres|address|ean|tel|e[ -]?mail|client|proprietaire|eigenaar|owner|inspecteur|agent visiteur|organisme|numero|code (?:rgie|description)|article description|www\.)\b/;
const extra =
  /\b(?:incomplet\w*|inadapt\w*|incompatible\w*|incorrect\w*|deteriore\w*|desserr\w*|resserr\w*|inexistant\w*|defectueu\w*|defaut|a (?:installer|etablir|raccorder|proteger|fixer|remettre|adapter|realiser|identifier|mettre|isoler|obturer|retablir)|il y a lieu de|n (?:est|ont|a) pas|ne (?:sont|correspond\w*) pas|niet (?:verzekerd|aangeduid|afgestemd)|te hoog|te laag|geen aarding|zonder aarding|not (?:verified|established)|too (?:low|high)|low insulation|damaged|inadequate|loose|must be (?:replaced|corrected|installed))\b/;
const defect = (q) => problem.test(q) || extra.test(q);
const code = /^(?:[A-Z]{0,4}[-.]?\d+(?:[.\/-]\d+)*[.):]?|[A-Z]{1,3}\d+)$/i;
const footer =
  /^(?:n[°ºo]\s*\d|siege social|maatschappelijke zetel|registered office|belac|tva\b|bce\b|iban\b|https?:|(?:page|pagina|p\.)\s*\d+|\d+\s*\/\s*\d+)|\b(?:a\.?s\.?b\.?l|v\.?z\.?w)\b|@/;
const boiler =
  /\b(?:doit etre mentionnee? comme infraction|tracabilite des parties|croquis sommaire|font partie integrante du rapport|en cas d absence|applicable mais non realise|locaux encombres|ne constitue pas une infraction|pas d infraction|no defects found)\b/;
const limit =
  /^(?:prescriptions (?:legales|reglementaires)|informations? (?:legales|reglementaires)|dispositions (?:legales|reglementaires)|obligations (?:du|de)|extrait du rgie|portee du controle|avis au proprietaire|conditions generales|wettelijke bepalingen|legal notices?)\b/;
const labels =
  /^(?:code|article|ref|reference|libelle|description|omschrijving|rgie|arei|suite|vervolg|continued|n°|[-–—.]+|tableaux?(?: electriques?)?|schemas et plans|mise a la terre|protections?|canalisations?|documents?|controle visuel|generalites|distribution boards?)\s*:?$/;
const marker =
  /^(?:[•▪●*–—-]|[A-Z]{1,4}[-.]?\d+(?:\.\d+)*[:.)-]?\s|\d+(?:\.\d+)*\s*[:.)-]\s*|\d{4,5}\s+[A-Z])/;
const check = /^(?:x\s+|[☒☐✓✔☑])/i;
const linked =
  /^(?:de|des|du|et|sur|au|aux|dans|pour|par|ou|avec|un|une|les|le|la|ainsi|a savoir|voir|section|art|circuit|in|of|on|the|van|op|en)\b/;
const hanging =
  /(?:[,:–-]|\b(?:des?|du|dans|les?|la|et|sur|au|a|d|the|of|van|het|il y a lieu de))$/;
export function special(text) {
  const q = plain(text);
  if (
    /(?:resserr|desserr|loose (?:connections|terminals)|losse (?:aansluitingen|verbindingen))/.test(
      q,
    ) &&
    /connex|raccord|bornes?|tableau|terminal|connection|aansluiting|verbinding/.test(
      q,
    )
  )
    return 'connections';
  if (specific(q)) return specific(q);
  return null;
}
// Resolve formats with explicit row boundaries before using free-text heuristics.
// Markers apply only inside the matching report section, never across appendices.
function structured(pages) {
  const all = pages
    .flatMap((p, i) =>
      p
        .split(/\n/)
        .map((s) => ({ text: s.replace(/\s+/g, ' ').trim(), page: i + 1 })),
    )
    .filter((x) => x.text);
  const types = [
    [/^opmerkingen\s*-\s*inbreuken\s*-/, 'mix'],
    [/^vaststellingen\s*:\s*inbreuken/, 'nl'],
    [/^categorie libelle paragraphe/, 'table'],
    [/^›\s*liste des infractions/, 'list'],
    [/^inbreuken\s*\/\s*infractions/, 'double'],
  ];
  let mode, at;
  for (const [re, type] of types) {
    at = all.findIndex((x) => re.test(plain(x.text)));
    if (at >= 0) {
      mode = type;
      break;
    }
  }
  if (!mode) {
    at = all.findIndex((x) => /^(?:infractions|inbreuken)\s*:?$/i.test(x.text));
    if (at < 0) return;
    const first = all.slice(at + 1, at + 9);
    if (
      first.some((x) => /^\d{3,5}\s*:/.test(x.text)) &&
      first.some((x) =>
        /^(?:voir ci.dessous|dossier de l.installation)/i.test(x.text),
      )
    )
      mode = 'numeric';
    else if (first.some((x) => /^-\s+.*\bo?Afd\b/i.test(x.text))) mode = 'dash';
    else return;
  }
  const out = [];
  let current = null;
  for (const row of all.slice(at + 1)) {
    const q = plain(row.text).replace(/^›\s*/, '');
    if (
      /^(?:remarques(?! complementaires)|opmerkingen|vaststellingen: opmerkingen|besluit|conclusion|observations|descriptif de l installation|note d information|annexe|bijlage|nota s|signatures?)\b/.test(
        q,
      )
    )
      break;
    if (/^(?:remarques complementaires|uitleg)\s*:/.test(q)) {
      if (current) current.text += ' · ' + row.text;
      continue;
    }
    if (
      meta.test(q) ||
      footer.test(q) ||
      /^(?:mod_|fde_|date d emission|keuringsverslag|rapport |type de controle|a basse et|electrique basse|www\.|page\s*\d)/.test(
        q,
      )
    ) {
      current = null;
      continue;
    }
    if (mode === 'mix' && /^[no]\d/.test(q)) break;
    if (mode === 'nl' && /^inbreuken /.test(q)) {
      current = null;
      continue;
    }
    if (mode === 'numeric' && /^[A-ZÀ-ÖØ-Þ][^a-zà-ÿ]*$/.test(row.text)) {
      current = null;
      continue;
    }
    if (mode === 'table' && /^[A-Z]\.\s/.test(row.text)) {
      current = null;
      continue;
    }
    if (mode === 'list' && row.text === '•') {
      current = null;
      continue;
    }
    const start =
      mode === 'numeric'
        ? /^\d{3,5}\s*:/.test(q)
        : mode === 'nl'
          ? /^\d+\.\d+[a-z]?\.?\s*-/.test(q)
          : mode === 'mix'
            ? /^i\d+\.\d+/.test(q)
            : mode === 'dash'
              ? /^-\s+/.test(q)
              : mode === 'table'
                ? /^(?:adapter|renseigner|assurer|prevoir|placer|realiser|installer|remplacer|completer|la tension|les conducteurs|interrupteur|le tableau|les circuits|proteger|fixer|mettre)\b/.test(
                    q,
                  )
                : mode === 'double'
                  ? !none.test(q) && defect(q)
                  : !current ||
                    /^•|^(?:il n y a pas|le tableau|un dispositif)/.test(q);
    if (mode === 'table' && /^nous conseillons/.test(q)) {
      current = null;
      continue;
    }
    const text = row.text.replace(/^•\s*|\s*•$/g, '');
    if (start) {
      current = { text, page: row.page };
      out.push(current);
    } else if (current && current.text.length < 2200)
      current.text += (current.text.endsWith('-') ? '' : ' ') + text;
    if (mode === 'list' && row.text.endsWith('•')) current = null;
  }
  return out;
}

export function findings(pages, { strict = false, manual = false } = {}) {
  const parsed = structured(pages);
  if (parsed) {
    const rows = [],
      review = [],
      seen = new Set();
    for (const { text, page } of parsed) {
      const q = plain(text);
      if (
        seen.has(q) ||
        boiler.test(q) ||
        none.test(q) ||
        (positive.test(q) && !defect(q))
      )
        continue;
      seen.add(q);
      const known = special(text) || decode(text).result.size;
      (known ? rows : review).push({ text, page });
    }
    return {
      rows: rows.slice(0, 100),
      review: review.slice(0, 100),
      missing: pages.flatMap((s, i) => (s.trim() ? [] : [i + 1])),
      uncertain: false,
      clipped: rows.length > 100 || review.length > 100,
    };
  }

  const blocks = [],
    missing = [],
    review = [],
    rows = [],
    unique = new Set();
  let active = false,
    seen = false,
    explicitNone = false,
    uncertain = false,
    prev = null;
  for (const [n, page] of pages.entries()) {
    if (!page.trim()) missing.push(n + 1);
    for (let raw of page.replace(/([•▪●])/g, '\n$1').split(/\n/)) {
      raw = raw.trim().replace(/\s+/g, ' ');
      if (!raw) continue;
      let q = plain(raw.replace(lead, ''));
      if (!q || meta.test(q) || footer.test(plain(raw)) || /^\d{18}$/.test(q))
        continue;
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
        if (!active) prev = null;
        seen = active = true;
        if (!head[1]) continue;
        raw = raw.slice(-head[1].length).trim();
        q = head[1];
        prev = null;
      }
      if (
        limit.test(q) ||
        /^(?:remarques?|observations?|opmerkingen|remarks?|comments?|notes?|conclusions?)\s*:/.test(
          q,
        ) ||
        (stop.test(q) && !defect(q))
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
      if (seen && !active) continue;
      if (boiler.test(q)) {
        if (
          prev &&
          /doit etre mentionnee? comme infraction/.test(q) &&
          hanging.test(plain(prev.text))
        )
          prev.ignore = true;
        prev = null;
        continue;
      }
      if (labels.test(q) && !(prev && hanging.test(plain(prev.text)))) {
        prev = null;
        continue;
      }
      if (
        positive.test(q) &&
        !defect(q) &&
        !(prev && /\b(?:non|pas|niet|not)$/.test(plain(prev.text)))
      ) {
        prev = null;
        continue;
      }
      raw = raw.replace(/^applicable\s*(?:\([^)]*\))?\s*:\s*/i, '');
      const separate = marker.test(raw) || code.test(raw) || check.test(raw);
      if (
        prev &&
        !separate &&
        !check.test(prev.text) &&
        prev.text.length < 1800
      ) {
        const last = plain(prev.text);
        const continuation =
          code.test(prev.text) ||
          hanging.test(last) ||
          /^[([]/.test(raw) ||
          (!/[.!?]$/.test(last) &&
            (linked.test(q) ||
              /^[a-zà-ÿ]/.test(raw) ||
              (!defect(last) && !defect(q)) ||
              /^(?:absent|manquant|non |n |ne |est |sont |ontbre|missing|niet )/.test(
                q,
              )) &&
            !(defect(last) && defect(q) && !linked.test(q)) &&
            !(defect(last) && /^[A-ZÀ-Ü]/.test(raw) && !linked.test(q)));
        if (continuation) {
          prev.text =
            prev.text.replace(/(\p{L})-$/u, '$1') +
            (/[\p{L}]-$/u.test(prev.text) ? '' : ' ') +
            raw;
          continue;
        }
      }
      prev = { text: raw, page: n + 1, active, separate };
      blocks.push(prev);
    }
  }
  for (const { text, page, active: inside, ignore, separate } of blocks) {
    if (ignore || seen !== inside) continue;
    const q = plain(text.replace(lead, ''));
    if (
      !q ||
      boiler.test(q) ||
      none.test(q) ||
      labels.test(q) ||
      code.test(text) ||
      (positive.test(q) && !defect(q))
    )
      continue;
    const key = plain(text).replace(/[.!]+$/, '');
    if (unique.has(key)) continue;
    unique.add(key);
    const known = special(text) || decode(text).result.size;
    if (strict && !inside) {
      if (defect(q) && known && review.length < 100)
        review.push({ text, page });
      continue;
    }
    if (defect(q) && known && !check.test(text.replace(lead, '')))
      rows.push({ text, page });
    else if ((manual || (inside && (separate || defect(q)))) && review.length < 100)
      review.push({ text, page });
  }
  return {
    rows: rows.slice(0, 100),
    review,
    missing,
    uncertain: uncertain || !seen || (explicitNone && rows.length > 0),
    clipped: rows.length > 100 || review.length === 100,
  };
}
