/* Lager i hukommelsen. Erstatter databasen, så demoen kører som en almindelig hjemmeside. Intet gemmes eller sendes. */
{
const S={},L=[];
const iso=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
for(const f of DEMO.fund)S['fund/'+f.id]={...f,frist:f.dage?iso(f.dage):'',dato:iso(-2)};
S['profil/mig']=DEMO.profil;
S['koersel/1']={dato:iso(0),laest:120,nye:3,kilder:['Opdigtede jobopslag','Opdigtede brokeropslag']};
const snap=p=>({id:p.split('/')[1],exists:!!S[p],data:()=>S[p],metadata:{}});
const kald=([p,f])=>f(p.includes('/')?snap(p):{docs:Object.keys(S).filter(k=>k.startsWith(p+'/')).map(snap),metadata:{}});
const lyt=p=>f=>{const l=[p,f];L.push(l);kald(l)};
const ny=()=>L.forEach(kald);
const doc=p=>({onSnapshot:lyt(p),update:async d=>{S[p]={...S[p],...d};ny()},set:async d=>{S[p]=d;ny()},delete:async()=>{delete S[p];ny()}});
const db={doc,collection:c=>({onSnapshot:lyt(c),doc:i=>doc(c+'/'+i)})};
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}};
/* Sprogmodellen er et udskifteligt lag: returnér en funktion for "sample" for at slå skrivning til. */
window.claude={use:async n=>({db,downloads})[n]??null};
}
