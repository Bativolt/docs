"""Render three static copies of the approved directory from the same reviewed data."""
import json,re
from pathlib import Path
from urllib.parse import urlparse
root=Path(__file__).resolve().parents[1]
obj=json.loads((root/'data/organismes-controle-rgie.json').read_text())
rows=obj['rows']
source=obj['source']
assert source.startswith('https://economie.fgov.be/') and source.endswith('.pdf')
orgs=len(set(r['id'] for r in rows))
assert 20<=orgs<=80 and all(re.fullmatch(r'\d{4}\.\d{3}\.\d{3}',r['id']) for r in rows)
assert len({r['name'] for r in rows})==len(rows) and all(r['domain'] and set(r['domain'])<=set('ABCDEF') for r in rows)
assert all(re.fullmatch(r'[^\s<>|]+@[^\s<>|]+\.[a-zA-Z]{2,}', m) for r in rows for m in r['mail'])
assert all(urlparse(s).scheme in ('https','http') and urlparse(s).hostname for r in rows for s in r['websites']+([r['phoneSource']] if r.get('phoneSource') else []))
def d(s):
 return '/'.join(reversed(s.split('-')))
versions={
'fr':('src/pages','## Choisir un organisme pour votre installation','Annuaire : organismes, domaines et coordonnées','Organisme et localité | Domaines | Téléphone | E-mail | Site',
 'Édition du PDF : **{edition}** · Source vérifiée le **{verified}** · **{rows} fiches, {orgs} numéros BCE**.',
 'La liste officielle fait foi en cas de différence. Les domaines affichés sont ceux du PDF. Un tiret signifie que la coordonnée n’y figure pas.',
 'Comment lire les domaines A à F',
 ['Installations domestiques en basse et très basse tension (Livre 1).','Installations non domestiques en basse et très basse tension (Livres 1 et 3).','Installations situées en zone à risque d’explosion (Livres 1, 2 et 3).','Installations haute tension, hors lignes aériennes à haute tension (Livres 2 et 3).','Lignes aériennes à haute tension, hors thermographie (Livre 3).','Contrôle par thermographie (Livre 3).'],
 'Télécharger le PDF officiel (SPF Économie)','Pour un contrôle domestique, cherchez le domaine **A**. Pour des parties communes, un commerce ou un autre cas, précisez le périmètre à l’organisme avant de réserver.',
 'Téléphone Belgotest vérifié sur le site de l’organisme : le PDF affiche un chiffre de moins.'),
'nl':('i18n/nl/docusaurus-plugin-content-pages','## Hoe kiest u een controleorganisme?','Lijst: controleorganismen, domeinen en contactgegevens','Organisme en plaats | Domeinen | Telefoon | E-mail | Website',
 'Editie van de pdf: **{edition}** · Bron gecontroleerd op **{verified}** · **{rows} fiches, {orgs} KBO-nummers**.',
 'Bij verschillen geldt de officiële lijst. De domeinen komen uit de pdf. Een streepje betekent dat het gegeven niet in de pdf staat.',
 'Wat betekenen de domeinen A tot F?',
 ['Huishoudelijke installaties op lage en zeer lage spanning (Boek 1).','Niet-huishoudelijke installaties op lage en zeer lage spanning (Boeken 1 en 3).','Installaties in zones met ontploffingsgevaar (Boeken 1, 2 en 3).','Hoogspanningsinstallaties, met uitzondering van hoogspanningsluchtlijnen (Boeken 2 en 3).','Hoogspanningsluchtlijnen, met uitzondering van thermografie (Boek 3).','Controle met thermografie (Boek 3).'],
 'Download de officiële pdf (FOD Economie)','Zoek domein **A** voor een huishoudelijke keuring. Verduidelijk voor gemeenschappelijke delen, handelszaken of andere gevallen het toepassingsgebied vóór u boekt.',
 'Het telefoonnummer van Belgotest is gecontroleerd op de website van het organisme: in de pdf ontbreekt een cijfer.'),
'en':('i18n/en/docusaurus-plugin-content-pages','## How to choose an inspection body','Directory: inspection bodies, scopes and contact details','Body and town | Scopes | Phone | Email | Website',
 'PDF edition: **{edition}** · Source checked on **{verified}** · **{rows} entries, {orgs} enterprise numbers**.',
 'If there is a discrepancy, rely on the official list. Scopes are taken from the PDF. A dash means the PDF does not list that contact detail.',
 'What do scopes A to F mean?',
 ['Domestic low- and extra-low-voltage installations (Book 1).','Non-domestic low- and extra-low-voltage installations (Books 1 and 3).','Installations in explosive-risk areas (Books 1, 2 and 3).','High-voltage installations excluding overhead high-voltage lines (Books 2 and 3).','Overhead high-voltage lines excluding thermographic inspections (Book 3).','Thermographic inspections (Book 3).'],
 'Download the official PDF (FPS Economy)','For a domestic inspection look for scope **A**. For common areas, commercial premises or other cases, confirm the applicable scope with the inspection body before booking.',
 'Belgotest’s number was checked on the organisation’s website: one digit is missing from the PDF.')
}
def esc(value):
 return value.replace('|','\\|').replace('<','&lt;').replace('{','&#123;').replace('}','&#125;')
def phone(x):
 digits=re.sub(r'[^0-9+]','',x)
 assert digits.startswith('0') and digits[1:].isdigit() and len(digits) in (9,10),x
 # Belgian freephone numbers are kept national; other numbers are internationalised.
 return f'[{esc(x)}](tel:{digits if digits.startswith("0800") else "+32"+digits[1:]})'
def table(head):
 out=['| '+head+' |','| --- | --- | --- | --- | --- |']
 for r in rows:
  name=f"**{esc(r['name'])}** · {esc(r['place'])}"
  phones=' · '.join(phone(x) for x in r['tel']) or '—'
  mail=' · '.join(f'[{esc(m)}](mailto:{m})' for m in r['mail']) or '—'
  sites=' · '.join(f'[{urlparse(u).hostname.removeprefix("www.")}]({u})' for u in r['websites']) or '—'
  out.append('| '+' | '.join((name,', '.join(r['domain']),phones,mail,sites))+' |')
 return '\n'.join(out)
for lng,(base,where,title,head,edition,disclaimer,legend,defs,download,tip,note) in versions.items():
 vals={'edition':d(obj['edition']),'verified':d(obj['verified']),'rows':len(rows),'orgs':orgs}
 p=root/base/'agences-agreees.md'; old=p.read_text()
 assert old.count(where+'\n')==1
 begin='<!-- directory:start -->\n';end='<!-- directory:end -->\n'
 if begin in old: old=re.sub(re.escape(begin)+'.*?'+re.escape(end)+'\n?', '',old,count=1,flags=re.S)
 alt=[x.get('phoneSource') for x in rows if x.get('phoneSource')]
 foot='\n\n'+f'[{note}]({alt[0]})' if alt else ''
 block=(begin+f'## {title} {{#annuaire-organismes-rgie}}\n\n'+edition.format(**vals)+f'\n\n[{download}]({source}) · {disclaimer}\n\n'+tip+'\n\n'+table(head)+foot+
 f'\n\n### {legend}\n\n'+'\n'.join(f'- **{i}** : {v}' for i,v in zip('ABCDEF',defs))+'\n\n'+end+'\n')
 p.write_text(old.replace(where+'\n',block+where+'\n',1))
