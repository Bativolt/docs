import React, {useState} from 'react';
import {feedbackTopic} from './feedbackTopics.mjs';
const copy={
 fr:{question:'Cette réponse vous aide ?', up:'Utile', down:'Pas utile', voted:'Merci. Ce vote aide à choisir les guides à améliorer.', share:'Partager un exemple corrigé', notice:'Facultatif : vérifiez le texte et retirez noms, adresses, coordonnées et numéros de rapport. Il reste privé pour la revue éditoriale et est conservé au maximum 30 jours. Rien n’est publié automatiquement.', allow:'Je souhaite transmettre ce texte modifié pour cette revue.', submit:'Envoyer l’exemple', done:'Exemple transmis à l’équipe éditoriale.', err:'Envoi impossible. Réessayez plus tard.', close:'Annuler'},
 nl:{question:'Helpt dit antwoord?',up:'Nuttig',down:'Niet nuttig',voted:'Bedankt. Met je stem kunnen we kiezen welke gidsen we verbeteren.',share:'Een aangepast voorbeeld delen',notice:'Optioneel: lees de tekst na en verwijder namen, adressen, contact- en rapportgegevens. Alleen de redactie kan dit lezen, uiterlijk 30 dagen. Niets wordt automatisch gepubliceerd.',allow:'Ik wil deze aangepaste tekst aan de redactie bezorgen.',submit:'Voorbeeld sturen',done:'Voorbeeld aan de redactie bezorgd.',err:'Verzenden mislukt. Probeer het later opnieuw.',close:'Annuleren'},
 en:{question:'Was this answer helpful?',up:'Helpful',down:'Not helpful',voted:'Thank you. Your vote helps decide what to improve.',share:'Share an edited example',notice:'Optional: review the text and remove names, addresses, contact details and report numbers. It remains private for editorial review for up to 30 days. Nothing is published automatically.',allow:'I want to share this edited text for editorial review.',submit:'Send example',done:'Example sent for editorial review.',err:'Could not send. Please try again later.',close:'Cancel'},
};
export default function SearchFeedback({locale,url,question,examples=false}) {
 const t=copy[locale],topic=feedbackTopic(url);
 const [vote,setVote]=useState(null),[busy,setBusy]=useState(false),[error,setError]=useState(false);
 const [edit,setEdit]=useState(null),[accept,setAccept]=useState(false),[sent,setSent]=useState(false);
 async function submit(body,done) {
  if(busy)return;
  setBusy(true);setError(false);
  try {
   const r=await fetch('/api/search-feedback',{method:'POST',credentials:'omit',cache:'no-store',
      headers:{'Content-Type':'application/json'},body:JSON.stringify({topic,locale,...body})});
   if(!r.ok)throw new Error('feedback');
   done();
  }catch{setError(true)}finally{setBusy(false)}
 }
 const unknown=topic==='no-result'||topic==='other-guide';
 return <aside className="bv-search-feedback" aria-label={t.question}>
  {!vote?<><p>{t.question}</p>
    {[['up','👍'],['down','👎']].map(([v,icon])=><button key={v} type="button" disabled={busy}
      onClick={()=>submit({action:'vote',vote:v},()=>setVote(v))}>{icon} {t[v]}</button>)}</>:<p role="status">{t.voted}</p>}
  {vote==='down'&&examples&&unknown&&edit===null&&!sent&&<button type="button"
    onClick={()=>{setAccept(false);setEdit(question.slice(0,240))}}>{t.share}</button>}
  {edit!==null&&!sent&&<form onSubmit={e=>{e.preventDefault();if(accept)submit({action:'example',example:edit.trim(),consent:true},()=>{setEdit(null);setAccept(false);setSent(true)})}}>
   <label>{t.notice}<textarea value={edit} onChange={e=>setEdit(e.target.value)} maxLength={240} minLength={8} required /></label>
   <label><input type="checkbox" checked={accept} onChange={e=>setAccept(e.target.checked)} required /> {t.allow}</label>
   <button type="submit" disabled={busy||!accept||edit.trim().length<8}>{t.submit}</button>
   <button type="button" disabled={busy} onClick={()=>{setEdit(null);setAccept(false)}}>{t.close}</button>
  </form>}
  {sent&&<p role="status">{t.done}</p>}
  {error&&<p role="alert">{t.err}</p>}
 </aside>
}
