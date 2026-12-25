import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {prepare,find} from '../src/components/find.mjs';
import {extractAnswers} from '../src/components/answers.mjs';
import {primarySourcesFor} from '../src/components/primarySources.mjs';
const cases=[
 ['nl','hoe bereken ik hoeveel lux ik nodig heb in een magazijn of werkplaats?'],
 ['fr','Combien de lux faut-il dans un entrepôt ou un atelier en Belgique ?'],
 ['en','How many lux does a warehouse or workshop need in Belgium?'],
 ['de','Wie viel Lux braucht ein Lager oder eine Werkstatt in Belgien?'],
];
for(const [lang,query] of cases){
 const p=lang==='fr'?'':'/'+lang;
 const target=p+'/lumens-lux-watts#eclairage-lieux-travail';
 const [answer]=extractAnswers(find(prepare(JSON.parse(readFileSync('build'+p+'/guides.json','utf8'))),query),query);
 assert.ok(answer,lang+' answer');
 assert.equal(answer.url,target,lang+' exact section');
 assert.match(answer.answer,/50 lx/);
 assert.match(answer.answer,/100 lx/);
 assert.match(answer.answer,/300 lx/);
 assert.match(answer.answer,/500 lx/);
 assert.match(answer.answer,/III\.1-2/);
 assert.ok(primarySourcesFor(lang,target).length,lang+' official sources');
 console.log(lang,'workplace lux exact section, contextual amounts and official sources');
}
