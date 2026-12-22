/* ─────────────────────────────────────────────────────────────
   LOOPLO FEED - ÉN KILDE FOR BEGGE FEEDS.
   Redigér KUN denne liste. Ét objekt pr. LinkedIn-opslag.

   ai: true   -> vises BÅDE på Kobling (alle) og på AI-feedet
   ai: false  -> vises KUN på Kobling (alle)

   Kobling (kobling.html) = ALLE opslag. AI (ai.html) = kun ai:true.
   date: ISO (ÅÅÅÅ-MM-DD). Nyeste sorteres automatisk øverst. Viser de 10 seneste.

   url: FULD opslags-URL (deep link). Hentes paa LinkedIn: de tre prikker paa opslaget
        -> "Kopier link til opslag". Formen er:
        https://www.linkedin.com/posts/jacobfalkentorp_slug-activity-7301234567890123456-abcd
        Man kan ogsaa noejes med at skrive aktivitets-id'et alene, fx "7301234567890123456",
        saa bygger siden selv URL'en. Aabnes paa mobil springer den direkte ind i LinkedIn-appen.
   mere: valgfrit ekstra link under opslaget { da, en, url, en_url }.
   - url = PLACEHOLDER indtil de faktiske links er indsat.
   - ai-flag = mit skøn ud fra domæne. Ret hvor det er forkert.
   - et par datoer er anslået hvor trackeren kun gav måned (markeret // ca.).
   ───────────────────────────────────────────────────────────── */
window.POSTS = [
  {
    // url mangler: indsæt "Kopier link til opslag" fra LinkedIn
    date: "2026-12-22", ai: true,
    title: "Sat i gang i foråret. Bygget over sommeren. Hvorfor virker den ikke?",
    body: "Demoen var god. Nu svarer AI-løsningen forkert, når tallene kommer fra to systemer, og folk siger, at det er hurtigere at gøre det selv. Så begynder jagten på en bedre model. Men fejlen dukker sjældent op inde i modellen. Den dukker op, hvor sagen skifter hånd: to systemer bruger samme ord om hver sin ting, to afdelinger tror begge, at den anden har ansvaret. Kun 6 % af toplederne i en ny EY-undersøgelse kan både overvåge, opdage og rette fejl i de fleste eller alle deres agenter. Følg én sag, der gik galt. Begynd der, hvor ingen kan svare med et navn.",
    tags: "#Looplo #AgentiskAI #AIgovernance",
    en_title: "Started in spring. Built over the summer. Why isn't it working?",
    en_body: "The demo was good. Now the AI solution gets it wrong when the numbers come from two systems, and people say it is faster to do it themselves. So the hunt for a better model begins. But the fault rarely shows up inside the model. It shows up where the case changes hands: two systems use the same word for different things, two departments each think the other is responsible. Only 6 % of senior leaders in a new EY survey can monitor, detect and recover from mistakes across most or all of their agents. Follow one case that went wrong. Start where no one can answer with a name.",
    img: "billeder/find-fejlen.png",
    mere: { da: "Find fejlen på to klik", en: "Find the fault in two clicks",
            url: "https://looplo.si/dk/find-fejlen.html", en_url: "https://looplo.si/find-the-fault.html" }
  },
  {
    date: "2026-12-16", ai: true,
    title: "Kontekst uden bund",
    body: "Rådet lyder ens overalt: giv agenten mere kontekst. Ontologier, semantiske lag, ordlister og videngrafer. Men 69 % af virksomhederne med AI-agenter har sporet sikre, men forkerte svar tilbage til dårlige forretningsdata - og i november var tallet 83 %. Agenten tog ikke fejl, fordi den manglede kontekst, men fordi konteksten pegede på noget, der ikke holdt. Kontekst er kun brugbar, hvor den binder sig til de rigtige rækker: stabile nøgler, erklæret grain, tal der ikke tælles to gange. Få bunden på plads, før der bygges ovenpå.",
    tags: "#Looplo #AgentiskAI #SemantiskLag",
    en_title: "Context with no floor",
    en_body: "The advice sounds the same everywhere: give the agent more context. Ontologies, semantic layers, glossaries and knowledge graphs. Yet 69 % of companies running AI agents have traced confident but wrong answers back to bad business data - and by November the figure was 83 %. The agent was not wrong because it lacked context, but because the context pointed at something that did not hold. Context is only useful where it binds to the right rows: stable keys, a declared grain, numbers that are not counted twice. Get the floor in place before building on top.",
    img: "billeder/kontekst-uden-bund.png",
    url: "https://www.linkedin.com/posts/jacobfalkentorp_looplo-agentiskai-semantisklag-share-7538837197735759872-v8Bj/"
  },
  {
    date: "2026-12-12", ai: true,
    title: "Få succes med agentisk AI. Det afgøres i midten.",
    body: "Tre af de største huse siger det samme i disse uger. McKinsey finder agenter, der formerer sig uden fælles standarder. IBM finder agenter, der underpræsterer i uklare processer. Anthropic ser flaskehalsen flytte ind i huset: en beslutning, ingen klart må tage. Alle tre peger på rummet mellem domænerne - den uejede kobling. Governance bemander den. Det, der fylder den, er et bygget lag: en motor grundet i jeres egen virkelighed, med et semantisk lag, hændelseshåndtering og forvaltning.",
    tags: "#Looplo #AgenticAI",
    en_title: "Succeed with agentic AI. It is decided in the middle.",
    en_body: "Three of the biggest firms are saying the same thing these weeks. McKinsey finds agents multiplying without shared standards. IBM finds agents underperforming in unclear processes. Anthropic sees the bottleneck move inside the company: a decision nobody is clearly allowed to make. All three point at the space between the domains - the unowned coupling. Governance staffs it. What fills it is a built layer: an engine grounded in your own reality, with a semantic layer, event handling and stewardship.",
    img: "billeder/den-tomme-midte.png",
    url: "7537471863258628096"
  },
  {
    date: "2026-12-10", ai: true,
    title: "Fra custody til drift",
    body: "Koblingen beholder I selv. Den grundede arkitektur: AI, der kan forklare, hvorfor den sagde ja. De fleste AI-løsninger gætter - en sprogmodel skriver overbevisende, men kan ikke vise, hvilken regel der lå bag svaret. For en bestyrelse er det ikke et teknisk problem, men et ansvarsproblem: beslutningen er truffet, men ingen kan efterprøve den. En ejet model af forretningen efterprøver hver beslutning i stedet for at gætte.",
    tags: "#Looplo #AgenticAI",
    en_title: "From custody to operation",
    en_body: "You keep the coupling. The grounded architecture: AI that can explain why it said yes. Most AI solutions guess - a language model writes convincingly but cannot show which rule lay behind the answer. For a board that is not a technical problem but a problem of accountability: the decision is made, yet nobody can verify it. An owned model of the business verifies every decision instead of guessing.",
    img: "billeder/grundede-arkitektur.png",
    url: "https://www.linkedin.com/posts/jacobfalkentorp_den-grundede-arkitektur-ugcPost-7536697224890613760-peN2/"
  },
  {
    date: "2026-12-10", ai: true,
    title: "Hvad skal til, før agenterne får opgaverne?",
    body: "Før agenterne får opgaverne, skal koblingerne have en ejer. Det kræver ikke et nyt program, men fire greb: kortlæg overgangene, før I skærer. Giv hver kobling én ejer. Byg agenterne på jeres egen model. Og mål overgangene, ikke kun domænerne. Når midten er fyldt, kan agenterne få resten. Koblingen beholder I selv.",
    tags: "#Looplo #AgenticAI",
    en_title: "What does it take before the agents get the tasks?",
    en_body: "Before the agents get the tasks, the couplings need an owner. That does not take a new programme, but four moves: map the handovers before you cut. Give every coupling one owner. Build the agents on your own model. And measure the handovers, not just the domains. Once the middle is filled, the agents can have the rest. The coupling you keep.",
    img: "billeder/fyld-midten.png",
    url: "7536672917875625985"
  },
  {
    date: "2026-12-08", ai: true,
    title: "Agentisk AI giver ledelse et klarere job",
    body: "Agenterne kan tage udførelsen, opgaverne og farten. Det frigør tid og opmærksomhed til det, kun ledelsen kan bære: ansvaret, overgangene og risikoen. Når agenter overtager arbejdet, bliver midten af organisationen synlig - de grænseflader, mennesker før holdt sammen, uden at nogen så det. De organisationer, der tager ejerskab over koblingerne nu, står klar, når agenterne skalerer.",
    tags: "#Looplo #AgenticAI",
    en_title: "Agentic AI gives leadership a clearer job",
    en_body: "Agents can take the execution, the tasks and the speed. That frees time and attention for what only leadership can carry: the responsibility, the handovers and the risk. When agents take over the work, the middle of the organisation becomes visible - the interfaces people used to hold together without anyone noticing. The organisations that take ownership of the couplings now will be ready when the agents scale.",
    img: "billeder/koblingerne-er-jobbet.png",
    url: "7535964022710513664"
  },
  {
    date: "2026-12-05", ai: true,
    title: "Samfundssind og tag ejerskab i en AI tsunami",
    body: "Bill Gates' åbne brev til den nye amerikanske kongres gør AI til højeste prioritet og lægger syv skridt frem for de første 100 dage. Det mest afslørende er en stille konstatering: ansvaret for AI er spredt over så mange myndigheder og udvalg, at ingen har helheden. Borgeren falder sjældent igennem inde i én forvaltning, men mellem to. Når maskinerne overtager arbejdet inde i hver institution, bliver mellemrummene det eneste, der er tilbage at tage ansvar for, og ledelse må stå til ansvar for mere end bundlinjen.",
    tags: "#Looplo #AgenticAI",
    en_title: "Public spirit: taking ownership in an AI tsunami",
    en_body: "Bill Gates' open letter to the incoming US Congress makes AI the highest priority and sets out seven steps for the first 100 days. The most revealing part is a quiet observation: responsibility for AI is spread across so many agencies and committees that nobody holds the whole. Citizens rarely fall through inside one agency, but between two. As machines take over the work inside each institution, the gaps in between become the only thing left to take responsibility for, and leadership must answer for more than the bottom line.",
    url: "7535095881579167744"
  },
  {
    date: "2026-11-29", ai: true,
    title: "9 lag. Ingen ejer koblingerne.",
    body: "Basia Kubickas Agentic System Design deler en agent op i ni lag, fra model og hukommelse til orkestrering og governance. Hvert lag har en ejer. Men hvert lag trækker samtidig på flere domæner: AI, zero trust, enterprise-arkitektur, hyperscale cloud og psykologisk tryghed. Det er i koblingen mellem domænerne, udfordringerne opstår, og den har ingen ejer. Lagt over koblingsmatricen bliver det synligt, lag for lag.",
    tags: "#Looplo #AgenticAI",
    en_title: "9 layers. Nobody owns the couplings.",
    en_body: "Basia Kubicka's Agentic System Design splits an agent into nine layers, from model and memory to orchestration and governance. Each layer has an owner. But each layer also draws on several domains at once: AI, zero trust, enterprise architecture, hyperscale cloud and psychological safety. The challenges arise in the coupling between the domains, and that coupling has no owner. Laid over the coupling matrix it becomes visible, layer by layer.",
    img: "billeder/9-lag.png",
    url: "https://lnkd.in/p/e87tCTvn"
  },
  {
    date: "2026-11-28", ai: true,
    title: "Alle peger samme sted",
    body: "Satya Nadella skriver om agenter, der skal arbejde på tværs af systemer. Wiz' State of AI in the Cloud 2026 viser, at risikoen sidder mellem cloud, identitet og AI. En AAAI-artikel om world-modeller for agenter når frem til det samme. Tre afsendere uden fælles dagsorden peger på samme sted: koblingslaget mellem domænerne. Det er dér, værdien og risikoen samler sig.",
    tags: "#Looplo",
    en_title: "Everyone points to the same place",
    en_body: "Satya Nadella writes about agents that must work across systems. Wiz's State of AI in the Cloud 2026 shows that risk sits between cloud, identity and AI. An AAAI paper on world models for agents reaches the same conclusion. Three senders with no shared agenda point to the same place: the coupling layer between domains. That is where value and risk gather.",
    img: "billeder/alle-peger-samme-sted.png",
    url: "https://lnkd.in/p/e2XiZxsg"
  },
  {
    date: "2026-11-26", ai: false,
    title: "Alle vil koble. Ingen ejer koblingen.",
    body: "Optimum IT og Epinions transportrapport viser, at 85 % af virksomhederne vil dele data på tværs, men kun 44 % har strukturen til det. Viljen er der. Det, der mangler, er ejerskab af koblingen mellem parterne. Uden en ejer bliver datadeling til et projekt, der skal genforhandles hver gang.",
    tags: "#Looplo",
    en_title: "Everyone wants to connect. Nobody owns the coupling.",
    en_body: "Optimum IT and Epinion's transport report shows that 85% of companies want to share data across organisations, but only 44% have the structure for it. The will is there. What is missing is ownership of the coupling between the parties. Without an owner, data sharing becomes a project that has to be renegotiated every time.",
    img: "",
    url: "https://lnkd.in/p/eqK7j6GU"
  },
  {
    date: "2026-11-21", ai: true,
    title: "Strengen der ikke findes",
    body: "En musiker tegner harpestrenge i luften, og et kamera gør hver bevægelse til en tone. Fysikken står synlig, men en rigtig streng gør mere end at klinge: den gør modstand, og spændingen under fingeren er selve informationen. Strengen i luften beholder billedet af koblingen og slipper modstanden. De bedste grænseflader forsvinder - men nogle gange forsvinder den modstand, der holdt hånden på plads, med dem.",
    tags: "#Looplo",
    en_title: "The string that does not exist",
    en_body: "A musician draws harp strings in the air, and a camera turns each movement into a note. The physics becomes visible, but a real string does more than sound: it resists, and the tension under the finger is the information itself. The string in the air keeps the picture of the coupling and lets go of the resistance. The best interfaces disappear - but sometimes the resistance that held the hand in place disappears with them.",
    url: "7529862701032861696"
  },
  {
    date: "2026-11-05", ai: true,
    title: "Strategisk AI begynder, hvor business casen slutter",
    body: "En bestyrelse godkender AI som alt andet: én business case ad gangen. Men værdien og risikoen ved AI i skala sidder sjældent inde i det enkelte initiativ - den sidder i de uejede koblinger mellem domænerne. Det rette bestyrelses-spørgsmål er ikke, hvor mange initiativer der er finansieret, men hvem der ejer world-modellen, agenterne handler på.",
    tags: "#Looplo",
    en_title: "Strategic AI begins where the business case ends",
    en_body: "A board approves AI like everything else: one business case at a time. But the value and the risk of AI at scale rarely sit inside the single initiative - they sit in the unowned couplings between domains. The right board question is not how many initiatives are funded, but who owns the world-model the agents act on.",
    img: "billeder/strategisk-ai.png",
    url: "https://lnkd.in/p/eJtKEQNV"
  },
  {
    date: "2026-11-01", ai: true,
    title: "Værn mod kognitiv amputation - dagen efter dagen derpå",
    body: "Hvert nyt medie forstærker noget og amputerer noget andet, sagde McLuhan. Når maskinen tænker for os, er det dømmekraften og fordybelsen, der risikerer at svinde. Gevinsten er reel; faren er den evne, der holder op med at blive trænet, fordi vi lagde den fra os.",
    tags: "#Looplo",
    en_title: "Guard against cognitive amputation - the day after the day after",
    en_body: "Every new medium amplifies something and amputates something else, McLuhan said. When the machine thinks for us, it is judgement and depth that risk fading. The gain is real; the danger is the faculty that stops being trained because we set it down.",
    img: "",
    url: "https://lnkd.in/p/e6cvNbVq"
  },
  {
    date: "2026-10-30", ai: false,
    title: "Geoposition vs. nær orbit - forskellen er ikke teknik, men hvem der kan lukke",
    body: "To slags satellitter over os. Geoposition (GPS, Galileo, GLONASS) er et fælles, redundant lag - ingen enkelt ejer kan afbryde adgangen for de andre. Nær orbit (Starlink, Starshield) er en levende forbindelse med én ejer, der kan skrue op, ned eller lukke. Det fælles blev bygget én gang og delt; det eneejede bygges nu fire gange om. Forskellen er ikke teknik - det er, hvem der kan lukke.",
    tags: "#Looplo #Suverænitet #ZeroTrust #NIST",
    en_title: "Geoposition vs. near orbit - the difference is not technology, but who can close it",
    en_body: "Two kinds of satellites above us. Geoposition (GPS, Galileo, GLONASS) is a shared, redundant layer - no single owner can cut off access for the others. Near orbit (Starlink, Starshield) is a live connection with one owner who can turn it up, down or off. The shared layer was built once and shared; the single-owned one is now being built four times over. The difference is not technology - it is who can close it.",
    img: "billeder/geoposition.png",
    url: "https://lnkd.in/p/eB77nJWh"
  },
  {
    date: "2026-10-29", ai: true,
    title: "AI-stakken fejler ikke i sig selv - den fejler i koblingerne ud af den (2/2)",
    body: "Hele AI-stakken er kun én søjle. Den dybeste risiko ligger ikke mellem dens egne lag, men dér hvor søjlen skal hænge sammen med alt det andet: forretningen, dataejerskabet, sikkerheden, juraen, menneskene. Et poleret interface oven på et uejet fundament er stadig et hul. Det er netop dét lag, de fleste glemmer at eje.",
    tags: "#Looplo",
    en_title: "The AI stack does not fail in itself - it fails in the couplings out of it (2/2)",
    en_body: "The whole AI stack is only one column. The deepest risk is not between its own layers, but where the column must connect to everything else: the business, data ownership, security, the law, the people. A polished interface on top of an unowned foundation is still a gap. That is exactly the layer most forget to own.",
    img: "billeder/ai-stak-soejle.png",
    url: "https://lnkd.in/p/e4qjh-iB"
  },
  {
    date: "2026-10-28", ai: true,
    title: "En agentic LLM AI-stak har seks lag - værdien sidder i koblingerne imellem (1/2)",
    body: "En moderne AI-stak er lagdelt: regnekraft, data, modeller, opslag, agenter, app. Hvert lag løser sin egen opgave. Men værdien og risikoen koncentrerer sig i koblingerne imellem dem - ikke inde i det enkelte lag. Et forkert valg i ét lag binder hele stakken til én leverandør og ét regime.",
    tags: "#Looplo",
    en_title: "An agentic LLM AI stack has six layers - the value sits in the couplings between them (1/2)",
    en_body: "A modern AI stack is layered: compute, data, models, retrieval, agents, app. Each layer solves its own task. But the value and the risk concentrate in the couplings between them - not inside any single layer. A wrong choice in one layer binds the whole stack to one vendor and one regime.",
    img: "billeder/ai-stak-seks-lag.png",
    url: "https://lnkd.in/p/epEpbpR2"
  },
  {
    date: "2026-10-16", ai: true,
    title: "Alle så bilen flyve. Det vigtige gik den modsatte vej.",
    body: "En Tesla hang på hovedet i et loop og lignede en raket. Men det, der holder den fast, er ikke flyvning - det er det modsatte: blæsere suger den ned mod banen, samme kraft som presser en racerbil fladt i et sving. Der er to systemer, ikke ét. Suget trækker ned, stille, og giver grebet. Thrusterne kaster op, højlydt - det alle filmede. Sådan er det tit: alle husker det, der flyver, de færreste ser det, der bærer. Det vigtige gemmer sig dér, hvor ingen kigger - i koblingen. Det samme gælder AI: det lærende gætter, det provbare bestemmer.",
    tags: "#Looplo",
    en_title: "Everyone watched the car fly. The important part went the other way.",
    en_body: "A Tesla hung upside down in a loop and looked like a rocket. But what holds it there is not flight - it is the opposite: fans suck it down onto the track, the same force that presses a race car flat through a corner. There are two systems, not one. The suck pulls down, quietly, and gives the grip. The thrusters push up, loudly - the part everyone filmed. It is often like this: everyone remembers what flies, few see what carries. The important thing usually hides where no one looks - in the coupling. The same holds for AI: the learning one guesses, the provable one decides.",
    img: "billeder/to-systemer.png",
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7516839469837119488"
  },
  {
    date: "2026-10-10", ai: true,
    title: "Guardrails, ikke gates - man kan kun outsource det man har styr på",
    body: "Alle har indført AI. Næsten ingen styrer det. Organisationerne mangler ikke governance - de har komitéer, politikker og audits nok; spørgsmålet er hvor den sidder. Som gates passeres styringen én gang, mens agenten bagefter handler tusind gange ubundet - en gate er ikke styring, men renten på en gæld ingen ejer. Kald det koblingsgæld. Governance der virker er et værn bygget ind i landing zonen: politik som kode, ikke et referat længere nede i flowet.",
    tags: "#Looplo",
    en_title: "Guardrails, not gates - you can only outsource what you have a handle on",
    en_body: "Everyone has adopted AI. Almost no one governs it. Organisations are not short of governance - they have committees, policies and audits enough; the question is where it sits. As gates, control is passed once, while the agent then acts a thousand times unbound - a gate is not governance, but the interest on a debt no one owns. Call it coupling debt. Governance that works is a guardrail built into the landing zone: policy as code, not minutes further down the flow.",
    img: "billeder/guardrails-ikke-gates.png",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7514678269791690752"
  },
  {
    date: "2026-10-04", ai: true,
    title: "AI kill switch - lagt udenpå",
    body: "NVIDIAs Open Agent Safety Platform lægger sandbox og hardware-watchdog udenom agenten. Men et lag udenpå kan begrænse hvad agenten når - ikke afgøre om en handling burde ske, for den kunde, på det mandat. Det kræver en levende verdensmodel, og den kobling mellem AI og EA ejer ingen. Uden den er kill switchen alt, der er tilbage - og den fejler kun i én retning: mod stop.",
    tags: "#Looplo",
    en_title: "AI kill switch - bolted on",
    en_body: "NVIDIA's Open Agent Safety Platform wraps a sandbox and a hardware watchdog around the agent. But a layer bolted on can limit what the agent reaches - not decide whether an action should happen, for that client, on that mandate. That takes a living world model, and the coupling between AI and EA that no one owns. Without it, the kill switch is all that is left - and it fails in only one direction: toward stop.",
    img: "billeder/kill-switch.png",   // valgfri illustration
    url: "7512537041453178880"
  },
  {
    date: "2026-09-29", ai: true,
    title: "Det sker allerede - når beslutningen bliver gratis, siver den ned i koblingerne",
    body: "Debatten siger, at når analysen bliver gratis, flytter værdien til at se sammenhængen. Rigtigt - men der er en stille halvdel: når selve beslutningen også bliver gratis, flytter den ikke op til dømmekraften. Den siver ned i koblingerne, hvor ingen ejer den.",
    tags: "#Looplo",
    en_title: "It is already happening - when the decision becomes free, it seeps into the couplings",
    en_body: "The debate says that when analysis becomes free, value moves to seeing the connections. True - but there is a quiet half: when the decision itself also becomes free, it does not move up to judgement. It seeps down into the couplings, where no one owns it.",
    img: "billeder/det-sker-allerede.png",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7510674053360246785"
  },
  {
    date: "2026-09-27", ai: false,
    title: "Hvem ejer fejlen? Just culture og psykologisk tryghed",
    body: "En ung maskinfører skrev, at et uheld var hundrede procent hans fejl - og hans tid i virksomheden sluttede. Just culture skelner mellem ærlig fejl og hensynsløs handling og flytter spørgsmålet fra \"hvem\" til \"hvad gjorde det muligt\". Nulfejlskultur flytter bare fejlene under overfladen.",
    tags: "#Looplo",
    en_title: "Who owns the error? Just culture and psychological safety",
    en_body: "A young operator wrote that an accident was one hundred percent his fault - and his time at the company ended. Just culture distinguishes honest error from reckless action and moves the question from \"who\" to \"what made it possible\". A zero-error culture only pushes the errors below the surface.",
    img: "",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7509886033698811904"
  },
  {
    date: "2026-09-23", ai: false,
    title: "Hvem ejer adgangen? Suverænitet flytter fra grænsen til koblingen",
    body: "En ny forsvarsaftale om Grønland uden slutdato. Det mest interessante står ikke i afsnittene om baser, men længere nede: tre regelsæt gælder over samme territorium på én gang. Suverænitet flytter fra grænsen til koblingen - EU-medlemskab bruges som tillidskriterium et sted, hvor EU's regler ikke gælder.",
    tags: "#Looplo",
    en_title: "Who owns access? Sovereignty moves from the border to the coupling",
    en_body: "A new defence agreement on Greenland with no end date. The most interesting part is not in the sections on bases, but further down: three sets of rules apply over the same territory at once. Sovereignty moves from the border to the coupling - EU membership is used as a trust criterion in a place where EU rules do not apply.",
    img: "billeder/jurisdiktion.png",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7508444866444451840"
  },
  {
    date: "2026-09-22", ai: true,
    title: "Samme ord, forskellige tal - koblingen er det semantiske lag",
    body: "To direktører giver forskellige svar på samme spørgsmål. Ikke fordi nogen tager fejl, men fordi de bruger det samme ord om forskellige ting. Det semantiske lag er koblingen mellem EA og AI - og når det er udefineret, bliver hvert tal til en forhandling.",
    tags: "#Looplo",
    en_title: "Same words, different numbers - the coupling is the semantic layer",
    en_body: "Two executives give different answers to the same question. Not because anyone is wrong, but because they use the same word for different things. The semantic layer is the coupling between EA and AI - and when it is undefined, every number becomes a negotiation.",
    img: "billeder/semantisk-lag.png",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7508039916262567936"
  },
  {
    date: "2026-09-20", ai: true,
    title: "Grooven ligger mellem sporene - AI i musik",
    body: "En komponist har skilt Diana Ross' \"Upside Down\" ad - bassen for sig, trommerne for sig. AI kan isolere hvert spor, men grooven sad aldrig i noget spor. Den bor i splitsekundet mellem bas og trommer. Maskinen adskiller; mennesket spiller mellemrummet.",
    tags: "#Looplo",
    en_title: "The groove lives between the tracks - AI in music",
    en_body: "A composer took Diana Ross' \"Upside Down\" apart - bass on its own, drums on their own. AI can isolate every track, but the groove never lived in any track. It lives in the split second between bass and drums. The machine separates; the human plays the gap.",
    img: "",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7507505057341349888"
  },
  {
    date: "2026-09-17", ai: false,
    title: "Exit i kontrakten. Ikke i arkitekturen.",
    body: "Kontrakten har en exit-klausul. Den er skrevet, forhandlet, underskrevet - på papiret kan I gå. Men exit lever i arkitekturen, ikke i kontrakten: hvis afhængigheden er bygget ind, står I stille i to år, uanset hvad der står i aftalen.",
    tags: "#Looplo",
    en_title: "Exit in the contract. Not in the architecture.",
    en_body: "The contract has an exit clause. Written, negotiated, signed - on paper you can leave. But exit lives in the architecture, not the contract: if the dependency is built in, you stand still for two years no matter what the agreement says.",
    img: "billeder/exit-i-kontrakten.png",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7506197176746909696"
  },
  {
    date: "2026-09-15", ai: false,
    title: "Moden arkitektur, moden cloud - men ingen kan sige hvad der må leve hvor",
    body: "\"Vi har en arkitektur, og vi har en cloud-platform. Men ingen kan sige hvad der må leve hvor.\" Det er ikke et modenhedsproblem i nogen af de to domæner - det er koblingsgæld mellem dem. Beslutningen om placering har ingen ejer, så den bliver aldrig truffet.",
    tags: "#Looplo",
    en_title: "Mature architecture, mature cloud - but no one can say what may live where",
    en_body: "\"We have an architecture and we have a cloud platform. But no one can say what may live where.\" This is not a maturity problem in either domain - it is coupling debt between them. The placement decision has no owner, so it never gets made.",
    img: "billeder/hvad-maa-leve-hvor.png",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7505490822461779969"
  },
  {
    date: "2026-09-13", ai: true,
    title: "AI erstatter ikke forfatterskab - den viser hvad der aldrig var det",
    body: "Werner Herzog blev spurgt til en dansk AI-film bygget i hans ånd. Hans dom var kort: den vil fejle - men ikke af teknofobi. AI kan træde ind netop dér, hvor arbejdet allerede var kollapset til efterligning. Den truer ikke dømmekraften - den afslører alt det omkring den, der var standardiseret nok til at automatisere, og som vi kaldte arbejde, fordi ingen så efter.",
    tags: "#Looplo",
    en_title: "AI does not replace authorship - it reveals what never was",
    en_body: "Werner Herzog was asked about a Danish AI film built in his spirit. His verdict was short: it will fail - but not out of technophobia. AI can step in precisely where the work had already collapsed into imitation. It does not threaten judgement - it exposes everything around it that was standardised enough to automate, and that we called work because no one was looking.",
    img: "",   // valgfri illustration
    url: "https://www.linkedin.com/feed/update/urn:li:activity:7504950234083508224"
  },
  {
    date: "2026-09-05", ai: true,
    title: "AI - udvidelse og kognitiv amputation",
    body: "Hvis det, der automatiseres, er kognitionen, risikerer vi, at nødudgangen er lukket. Gates citerer det korrekt og med forbehold, men læser det som en risiko ved brug. McLuhan ville sige, det er ikke en risiko. Det er prisen. Den følger med udvidelsen og kan ikke reguleres væk.",
    tags: "#Looplo",
    en_title: "AI - extension and cognitive amputation",
    en_body: "If what gets automated is cognition, we risk the emergency exit being closed. Gates cites it correctly and with reservations, but reads it as a risk of use. McLuhan would say it is not a risk. It is the price. It comes with the extension and cannot be regulated away.",
    img: "",   // valgfri illustration
    url: "https://www.linkedin.com/posts/jacobfalkentorp_%F0%9D%97%94%F0%9D%97%9C-%F0%9D%98%82%F0%9D%97%B1%F0%9D%98%83%F0%9D%97%B6%F0%9D%97%B1%F0%9D%97%B2%F0%9D%97%B9%F0%9D%98%80%F0%9D%97%B2-%F0%9D%97%BC%F0%9D%97%B4-%F0%9D%97%B8%F0%9D%97%BC%F0%9D%97%B4%F0%9D%97%BB%F0%9D%97%B6-ugcPost-7501878621238632449-btZV/"
  },
  {
    date: "2026-09-03", ai: true,
    title: "Fem AI-initiativer. Ingen i drift.",
    body: "Bestyrelsen har godkendt fem AI-initiativer. Tocifrede millioner er brugt. Og ingen kan sætte noget i drift. Det er ikke et kapabilitetsproblem - domænerne blev finansieret, koblingerne imellem dem blev ikke.",
    tags: "#Looplo",
    en_title: "Five AI initiatives. None in production.",
    en_body: "The board approved five AI initiatives. Tens of millions spent. And nothing can be put into production. This is not a capability problem: the domains were funded, the couplings between them were not.",
    img: "billeder/pilot-til-produktion.jpg",   // valgfri illustration, fx "billeder/navn.jpg"
    url: "7501158391730503683"
  },
  {
    date: "2026-08-31", ai: true,
    title: "Generativ AI kan skrive alt. Derfor betyder det næsten ingenting.",
    body: "Modellen udfører. Den formulerer. Men velskrevet var før et tegn på, at nogen havde tænkt sig om - og det tegn er nu gratis at producere. Kvalitetssikring, der bestod i at læse om noget lød rigtigt, kontrollerer ingenting.",
    tags: "#Looplo",
    en_title: "Generative AI can write anything. Which is why it means almost nothing.",
    en_body: "The model executes. It formulates. But well written used to signal that someone had thought it through, and that signal is now free to produce. Quality assurance that consisted of reading whether something sounded right now checks nothing.",
    img: "",   // valgfri illustration, fx "billeder/navn.jpg"
    url: "7499907342722031616"
  },
  {
    date: "2026-09-01", ai: true,
    title: "Suverænitet koster teknologisk modenhed",
    body: "Digital suverænitet er en trappe, ikke ja eller nej. De fleste data skal ikke helt op - at tvinge alt mod øverste trin koster unødig modenhed. Det svære er at vide hvad der skal ligge hvor, og at nogen ejer overblikket på tværs af de fem domæner. Overblikket kan ikke lejes.",
    en_title: "Sovereignty costs technological maturity",
    en_body: "Digital sovereignty is a staircase, not a yes or no. Most data does not need the top step, and forcing everything upward costs maturity you do not need to spend. The hard part is knowing what belongs where, and having someone own that picture across the five domains. The overview cannot be leased.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-08-26", ai: true,
    title: "En maskine, der kontrollerer om en anden maskine gjorde arbejdet ordentligt",
    body: "Behavior specs checker mod et opslagsværk - men kun det der allerede står skrevet. Organisationens egen model findes ikke og skal graves frem. Man skal lukke for vandet før man tørrer op.",
    en_title: "A machine that checks whether another machine did the work properly",
    en_body: "Behaviour specs check against a reference work, but only what is already written down. The organisation's own model does not exist and has to be excavated. You close the water before you mop the floor.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-07-31", ai: false,
    title: "Det, der blev knapt",
    body: "Når produktionen bliver billig, bliver sammenhængen dyr. Hvert domæne kan melde grønt, mens helheden skrider - fordi ingen ejer koblingerne imellem dem.",
    en_title: "What became scarce",
    en_body: "When production turns cheap, coherence turns expensive. Every domain can report green while the whole slips, because nobody owns the couplings between them.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/company/looplo"
  },
  {
    date: "2026-07-25", ai: false,
    title: "Vi bliver tit spurgt, hvad vi egentlig laver",
    body: "Kort sagt: vi hjælper med det der ligger mellem domænerne. Værdi og risiko samler sig i koblingerne, ikke inde i de enkelte dele.",
    en_title: "We are often asked what we actually do",
    en_body: "Briefly: we help with what sits between the domains. Value and risk gather in the couplings, not inside the individual parts.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/company/looplo"
  },
  {
    date: "2026-07-18", ai: false, // ca. (trackeren: juli, sommerserie 1/3)
    title: "Vi hjælper med at håndtere koblingerne",
    body: "Kort til værdi: en trekvarters snak, en workshoprække efter behov, og løbende koblingsejerskab. Vi sælger ikke det vi måler.",
    en_title: "We help you handle the couplings",
    en_body: "Short path to value: a forty-five minute conversation, a workshop series as needed, and continuous coupling ownership. We do not sell what we measure.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/company/looplo"
  },
  {
    date: "2026-07-10", ai: true,
    title: "Når signalet bliver gratis, kollapser processen der byggede på det",
    body: "Når AI gør et signal gratis at producere, holder de processer op med at virke, som stiltiende regnede med at signalet var dyrt. Proxy-erkendelsen bliver et bestyrelsesspørgsmål.",
    en_title: "When the signal becomes free, the process built on it collapses",
    en_body: "When AI makes a signal free to produce, processes that quietly assumed the signal was expensive stop working. Recognising the proxy becomes a board-level question.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-06-26", ai: true,
    title: "AI op 13 procent, tillid ned 18 procent",
    body: "Anvendelsen stiger, mens tilliden falder. Forskellen er trust ambiguity: uden psykologisk tryghed forbliver det uklart hvad man kan stole på - og AI forstærker uklarheden i stedet for at fjerne den.",
    en_title: "AI up 13 percent, trust down 18 percent",
    en_body: "Adoption rises while trust falls. The gap is trust ambiguity: without psychological safety it stays unclear what can be relied on, and AI amplifies the uncertainty rather than removing it.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-06-25", ai: false,
    title: "AI lander ikke på budgettet - den lander på de tværgående afhængigheder",
    body: "Enig i diagnosen, men vægten ligger et andet sted: fem ligeværdige domæner, inklusive det menneskelige. Et er søkort at forstå, et andet skib at føre. Hvem ejer de tværgående afhængigheder?",
    en_title: "AI does not land on the budget, it lands on the cross-cutting dependencies",
    en_body: "Agreed on the diagnosis, but the weight sits elsewhere: five co-equal domains, including the human one. Reading the chart is one thing, sailing the ship another. Who owns the cross-cutting dependencies?",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-06-22", ai: false,
    title: "Da USA trak stikket, opdagede Europa hvor lidt vi ejer",
    body: "En suspendering var nok til at vise afhængigheden. Suverænitet er ikke et politisk slogan, men et spørgsmål om hvem der ejer koblingerne, når adgangen kan lukkes udefra.",
    en_title: "When the US pulled the plug, Europe discovered how little we own",
    en_body: "A suspension was enough to expose the dependency. Sovereignty is not a political slogan but a question of who owns the couplings when access can be closed from outside.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-06-13", ai: false,
    title: "Når en kapabilitet kan slukkes af et dekret, er det en suverænitetsrisiko",
    body: "Amerikansk eksportkontrol gjorde det konkret: en evne du ikke ejer, kan forsvinde ved en beslutning truffet et andet sted. Det er en kobling, ingen på dansk jord har hånd om.",
    en_title: "When a capability can be switched off by decree, it is a sovereignty risk",
    en_body: "US export controls made it concrete: a capability you do not own can disappear by a decision taken somewhere else. That is a coupling nobody on Danish soil has a hand on.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-06-12", ai: false,
    title: "BI er box-shaped, intelligens er netværk-shaped",
    body: "Men netværket stopper ikke ved data - de sværeste kanter går på tværs af domæner. Til sidst handler det om hvem der ejer sammenhængen, ikke om hvor dataene ligger.",
    en_title: "BI is box-shaped, intelligence is network-shaped",
    en_body: "But the network does not stop at data. The hardest edges run across domains. In the end it is about who owns the coherence, not where the data sits.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-05-28", ai: true,
    title: "LLM i en nøddeskal: modellen forstærker den dømmekraft I bringer ind",
    body: "Præcise spørgsmål giver brugbart materiale. Uklare giver overbevisende svar, der føles færdige uden at være det. Beslutning og ansvar forbliver jeres.",
    en_title: "LLMs in a nutshell: the model amplifies the judgement you bring to it",
    en_body: "Sharp questions yield usable material. Vague ones yield convincing answers that feel finished without being so. The decision and the accountability remain yours.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-05-27", ai: false,
    title: "50 CEOer nikkede - men det svære er koblingerne og kadencen",
    body: "Enigheden om isbjerget er nem. Det svære ligger under vandlinjen: afhængighederne mellem domænerne og tempoet de skal spille sammen i. Der ender arbejdet på en bygherrerolle.",
    en_title: "Fifty CEOs nodded, but the hard part is the couplings and the cadence",
    en_body: "Agreeing about the iceberg is easy. The hard part sits below the waterline: the dependencies between domains and the pace at which they must work together. That is where the work becomes an owner-side role.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-04-28", ai: true,
    title: "Netcompany put AI in the peloton - but it starts with architecture",
    body: "AI kommer ikke i mål på egen hånd. Det starter med den arkitektur, der afgør om modellen kobler til det den skal - data, ansvar og organisationsdesign under vandlinjen.",
    en_title: "Netcompany put AI in the peloton, but it starts with architecture",
    en_body: "AI does not finish the race on its own. It starts with the architecture that decides whether the model connects to what it must: data, accountability and organisational design below the waterline.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  },
  {
    date: "2026-03-22", ai: false,
    title: "EU chips, RISC-V og Zero Trust starter ved silicium",
    body: "Suverænitet begynder længere nede end de fleste tror. Uden kontrol over det underliggende lag er tilliden lånt - og en lånt tillid kan opsiges.",
    en_title: "EU chips, RISC-V and Zero Trust start at silicon",
    en_body: "Sovereignty begins further down than most assume. Without control of the underlying layer the trust is borrowed, and borrowed trust can be revoked.",
    img: "",   // valgfri illustration
    tags: "#Looplo",
    url: "https://www.linkedin.com/in/jacobfalkentorp/"
  }
];
