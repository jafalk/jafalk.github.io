/* It-profilen: hvem der har problemet, og hvem der sidder over, følger kundens type. Teamlederen på niveau 1 følger stadig fagområdet. Hos skjulte brokerkunder kendes typen ikke, så dér følger alt fagområdet. */
{
const EN={'Økonomidirektøren':'Finance director','Den administrerende direktør':'Chief executive','Produktionschefen':'Production manager','Produktionsdirektøren':'Production director','It-chefen':'Head of IT','Driftsdirektøren':'Operations director','Logistikchefen':'Head of logistics','Driftschefen':'Operations manager','Salgsdirektøren':'Sales director','Salgschefen':'Head of sales','Chefen for netbutikken':'Head of online sales','Chefen for it-arkitektur':'Head of IT architecture','It-direktøren':'IT director','Chefen for kundeservice':'Head of customer service','Kundedirektøren':'Customer director','Sikkerhedschefen':'Head of security','Risikodirektøren':'Chief risk officer','Digitaliseringschefen':'Head of digital services','Direktøren for forvaltningen':'Director of administration','Universitetsdirektøren':'University director','Rektor':'Principal','Samlingschefen':'Head of collections','Museumsdirektøren':'Museum director','Klinikchefen':'Clinical manager','Hospitalsdirektøren':'Hospital director','Kvalitetschefen':'Head of quality','Direktøren':'Chief executive','Forskningschefen':'Head of research','Forskningsdirektøren':'Research director','Laboratoriechefen':'Laboratory manager','Udviklingschefen':'Head of development','Teknologidirektøren':'Technology director','Chefredaktøren':'Editor-in-chief'};
const L='Ledelse',A='Arkitektur',C='Cloud og drift',D='Data og AI',S='Sikkerhed',ADM='Den administrerende direktør';
/* type: signaler, og pr. fagområde den, der har problemet, og laget over */
const T=[
['lys us1 s1 s9',{[L]:['Driftsdirektøren',ADM],[C]:['Driftschefen','Driftsdirektøren'],[A]:['It-chefen','Økonomidirektøren']}],
['gb1 de1 s0 s4 s10 s14 s16 s21 s29 jp2 s32 s34',{[L]:['Økonomidirektøren',ADM],[A]:['Produktionschefen','Produktionsdirektøren'],[C]:['It-chefen','Produktionsdirektøren'],[D]:['Produktionschefen','Produktionsdirektøren']}],
['havn us5 us6 sg1 sg3 s7 s24 s33',{[L]:['Driftsdirektøren',ADM],[A]:['Logistikchefen','Driftsdirektøren'],[C]:['It-chefen','Driftsdirektøren'],[D]:['Driftschefen','Driftsdirektøren']}],
['de2 us8 s2 s8 s13 s25 s26 jp1',{[L]:['Driftsdirektøren',ADM],[A]:['Logistikchefen','Driftsdirektøren'],[C]:['Chefen for netbutikken','Salgsdirektøren'],[D]:['Salgschefen','Salgsdirektøren'],[S]:['Driftschefen','Driftsdirektøren']}],
['spar us2 sg2 jp3 s12 s28',{[A]:['Chefen for it-arkitektur','It-direktøren'],[C]:['It-chefen','Driftsdirektøren'],[D]:['Chefen for kundeservice','Kundedirektøren'],[S]:['Sikkerhedschefen','Risikodirektøren']}],
['gb2 s3 s15',{[D]:['Digitaliseringschefen','Direktøren for forvaltningen']}],
['us7',{[S]:['Sikkerhedschefen','Universitetsdirektøren']}],
['s27',{[S]:['It-chefen','Rektor']}],
['s22',{[A]:['Samlingschefen','Museumsdirektøren']}],
['us3 sg5',{[D]:['Klinikchefen','Hospitalsdirektøren']}],
['s20 s31',{[S]:['Kvalitetschefen','Direktøren']}],
['s11 s23 s35',{[A]:['Forskningschefen','Forskningsdirektøren'],[C]:['Laboratoriechefen','Forskningsdirektøren']}],
['s6',{[C]:['It-chefen','Økonomidirektøren']}],
['s17',{[C]:['Udviklingschefen','Teknologidirektøren']}],
['s18',{[D]:['Chefredaktøren',ADM]}],
/* Signaler, der selv peger på en bestemt chef */
['us2',{[A]:['Chefen for it-arkitektur','Teknologidirektøren']}],
['s29',{[A]:['Økonomidirektøren',ADM]}]];
for(const[ids,o]of T)for(const id of ids.split(' ')){const f=DEMO.fund.find(f=>f.id==id),r=o[f.omraade];f.roller=['da','en'].map(l=>[NIVEAU.ui[l].rolle[f.omraade][0],...r.map(k=>l=='da'?k:EN[k])])}
}
