/* Sprog, regioner og steder. Hver sprogfil i sprog/ har de samme linjer i samme rækkefølge som NOEGLER. */
window.SPROG={
NOEGLER:`demo h1 ind indt faerdig status region sprog stedet hybrid remote europa amerika asien nye funnel nej kontaktet samtale aftale ring mail brev cv frist ingenfrist kilde vejind trin aabn fortryd direkte gennem intro svar ingenvej ingennet lukket proev tilbage pakkesprog ditsprog sig spoerg hvisjob maal udfordring usp forbered m1 m2 m3 f1 emne kopier kopieret medcv udencv husk word nytcv ret slut note profil vis skjul omraader til fra netvaerk nettekst kilder regler jurist tom flere slet sletigen k_rapport k_presse k_udbud k_nyhed k_drift k_job k_broker k_strategi k_stoette p_kbh p_nord p_vest r_DK r_GB r_DE r_US r_SG r_JP`.split(' '),
OMR:['Ledelse','Arkitektur','Cloud og drift','Data og AI','Sikkerhed'],
/* De fem største sprog i hver region, talt som modersmål og andetsprog. Dansk og engelsk er lagt til som ekstra valg i Europa og Asien. */
REGION:{
europa:{sprog:['en','de','fr','es','it','da'],std:'da',steder:{s:['kbh','aar','lon','ber','mun'],h:['DK','GB','DE'],r:['nord','vest','US','SG','JP']},valg:{s:['kbh'],h:['DK'],r:['nord','US']}},
amerika:{sprog:['es','en','pt','fr','ht'],std:'en',steder:{s:['nyc','sfo','chi'],h:['US'],r:['US','nord','vest','SG','JP']},valg:{s:['nyc'],h:['US'],r:['US']}},
asien:{sprog:['zh','hi','bn','id','ur','en'],std:'en',steder:{s:['sin','tyo','osa'],h:['SG','JP'],r:['SG','JP','US','nord','vest']},valg:{s:['sin'],h:['SG'],r:['SG','JP']}}},
NAVN:{en:'English',de:'Deutsch',fr:'Français',es:'Español',it:'Italiano',da:'Dansk',pt:'Português',ht:'Kreyòl ayisyen',zh:'中文',hi:'हिन्दी',bn:'বাংলা',id:'Bahasa Indonesia',ur:'اردو',ja:'日本語'},
BY:{aar:'Aarhus',lon:'London',ber:'Berlin',mun:'München',nyc:'New York',sfo:'San Francisco',chi:'Chicago',sin:'Singapore',tyo:'Tokyo',osa:'Osaka'},
OMRAADE:{nord:['DK','GB'],vest:['DE']},
HT:{DK:'Danmak',GB:'Wayòm Ini',DE:'Almay',US:'Etazini',SG:'Sengapou',JP:'Japon',da:'danwa',en:'angle',de:'alman',ja:'japonè'},
/* Regelsæt: første er regionens standard. Det gælder brugerens egen side. Mail, SMS og opkald følger altid modtagerens land. */
SAET:{europa:['eu','DK'],amerika:['us','ca'],asien:['as','SG']},
REGLER:Object.fromEntries(`da|Regler|Dit regelsæt: {r}.|Reglerne for mail, SMS og opkald følger altid modtagerens land.|EU|USA, føderalt|Californien|Asien, forsigtig
en|Rules|Your rule set: {r}.|Rules for email, SMS and calls always follow the recipient's country.|EU|USA, federal|California|Asia, cautious
de|Regeln|Dein Regelwerk: {r}.|Für E-Mail, SMS und Anrufe gelten immer die Regeln im Land des Empfängers.|EU|USA, Bundesrecht|Kalifornien|Asien, vorsichtig
fr|Règles|Vos règles : {r}.|Pour les e-mails, SMS et appels, les règles du pays du destinataire s'appliquent toujours.|UE|États-Unis, fédéral|Californie|Asie, prudent
es|Reglas|Tus reglas: {r}.|Para correos, SMS y llamadas siempre rigen las reglas del país del destinatario.|UE|EE. UU., federal|California|Asia, prudente
it|Regole|Le tue regole: {r}.|Per e-mail, SMS e chiamate valgono sempre le regole del paese del destinatario.|UE|USA, federale|California|Asia, prudente
pt|Regras|Suas regras: {r}.|Para e-mail, SMS e ligações valem sempre as regras do país do destinatário.|UE|EUA, federal|Califórnia|Ásia, cauteloso
ht|Règ|Règ ou yo: {r}.|Pou imèl, SMS ak apèl, se toujou règ peyi moun k ap resevwa a ki konte.|UE|Etazini, federal|Kalifòni|Azi, pridan
zh|规则|你的规则：{r}。|邮件、短信和电话始终遵守收件人所在国家的规则。|欧盟|美国联邦|加利福尼亚州|亚洲（谨慎）
hi|नियम|आपके नियम: {r}।|ईमेल, SMS और कॉल पर हमेशा पाने वाले के देश के नियम लागू होते हैं।|ईयू|अमेरिका, संघीय|कैलिफ़ोर्निया|एशिया, सतर्क
bn|নিয়ম|আপনার নিয়ম: {r}।|ইমেইল, SMS ও কলে সব সময় প্রাপকের দেশের নিয়ম চলে।|ইইউ|যুক্তরাষ্ট্র, ফেডারেল|ক্যালিফোর্নিয়া|এশিয়া, সতর্ক
id|Aturan|Aturan Anda: {r}.|Untuk email, SMS, dan telepon selalu berlaku aturan negara penerima.|UE|AS, federal|California|Asia, hati-hati
ur|قواعد|آپ کے قواعد: {r}۔|ای میل، SMS اور کال پر ہمیشہ وصول کنندہ کے ملک کے قواعد لاگو ہوتے ہیں۔|یورپی یونین|امریکہ، وفاقی|کیلیفورنیا|ایشیا، محتاط`.split('\n').map(r=>{const[l,...t]=r.split('|');return[l,Object.fromEntries(['navn','mit','altid','eu','us','ca','as'].map((k,i)=>[k,t[i]]))]})),
ind:{},
laes(l,ui,om,s){const u=ui.trim().split('\n'),o={};this.NOEGLER.forEach((k,i)=>o[k]=u[i]);const d=(t,n)=>t.trim().split('\n').map(r=>r.split('|')).slice(0,n);this.ind[l]={ui:o,om:Object.fromEntries(d(om).map((r,i)=>[this.OMR[i],r])),s:s?d(s):null}},
hent(l){return this.ind[l]?Promise.resolve():new Promise((g,b)=>{const t=document.createElement('script');t.src='sprog/'+l+'.js?v=5';t.onload=g;t.onerror=b;document.head.append(t)})}
};
