/* Lager i hukommelsen. Erstatter databasen, så demoen kører som en almindelig hjemmeside. Kun dine valg af region, sprog og områder huskes, i din egen browser. Intet sendes. */
{
const S={},L=[];
const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const laeg=a=>{for(const f of a)S['fund/'+f.id]={...f,frist:f.dage?iso(f.dage):'',dato:iso(-2)}};
laeg(DEMO.fund.filter(f=>f.start));
/* Når CV'erne er lagt ind, finder radaren resten af signalerne. */
DEMO.find=()=>{const a=DEMO.fund.filter(f=>!S['fund/'+f.id]);laeg(a);ny()};
S['profil/mig']=DEMO.profil;
S['koersel/1']={dato:iso(0),laest:480,nye:DEMO.fund.length,kilder:['Årsrapporter og børsmeddelelser','Pressemeddelelser og fagblade','Udbud','Jobopslag og brokeropslag','Driftsmeddelelser']};
const snap=p=>({id:p.split('/')[1],exists:!!S[p],data:()=>S[p],metadata:{}});
const kald=([p,f])=>f(p.includes('/')?snap(p):{docs:Object.keys(S).filter(k=>k.startsWith(p+'/')).map(snap),metadata:{}});
const lyt=p=>f=>{const l=[p,f];L.push(l);kald(l)};
const ny=()=>L.forEach(kald);
/* Skifter profil: alt andet end valgene begynder forfra. */
DEMO.skift=p=>{const q=DEMO.profiler[p];Object.assign(DEMO,q);NIVEAU.spor=q.spor;for(const k in S)delete S[k];S['profil/mig']=structuredClone(q.profil);laeg(q.fund.filter(f=>f.start));ny()};
/* Det, firmaer selv lægger ind, bliver et signal som alle andre */
DEMO.bidrag=(p,f)=>{const q=DEMO.profiler[p];q.fund.unshift(f);if(DEMO.fund==q.fund)laeg([f]);ny()};
DEMO.tagned=id=>{for(const q of Object.values(DEMO.profiler)){const i=q.fund.findIndex(f=>f.id==id);if(i>=0)q.fund.splice(i,1)}delete S['fund/'+id];ny()};
const doc=p=>({onSnapshot:lyt(p),update:async d=>{S[p]={...S[p],...d};ny()},set:async d=>{S[p]=d;ny()},delete:async()=>{delete S[p];ny()}});
const db={doc,collection:c=>({onSnapshot:lyt(c),doc:i=>doc(c+'/'+i)})};
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}};
/* Sprogmodellen er et udskifteligt lag: returnér en funktion for "sample" for at slå skrivning til. */
window.radarlag={use:async n=>({db,downloads})[n]??null};
}
