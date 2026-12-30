/* Pagina ceca: testi degli script e dati tradotti (i prezzi restano quelli di data.js). */
(function(){
const P=window.PODERE;const TX=window.podereTesti('cs'); /* apertura e supplementi da shared/listino.js */
P.fotoBase='../../shared/img/';
window.PODERE_T={
  lang:'cs', locale:'cs-CZ', dec:',',
  mesi:['Leden','Únor','Březen','Duben','Květen','Červen','Červenec','Srpen','Září','Říjen','Listopad','Prosinec'],
  gg:['Po','Út','St','Čt','Pá','So','Ne'],
  mesePrec:'Předchozí měsíc', meseSucc:'Další měsíc', occupato:'Obsazeno', chiuso:'Zavřeno',
  legenda:'<span class="dot free"></span>Volno <span class="dot busy"></span>Obsazeno nebo zavřeno (×) · cena za noc · otevřeno '+TX.apertura,
  ospiti:'hosté', da:'od', aNotte:'za noc, za pokoj', vediCal:'Zobrazit kalendář a ceny', nascondiCal:'Skrýt kalendář',
  su:'z', recensioni:'recenzí',
  scriviciWa:'Napište nám na WhatsApp', chiediWa:'Zeptat se přes WhatsApp',
  msgCamera:n=>`Dobrý den, prosím o informace o pokoji „${n}“ v Il Podere (termín: ...).`,
  mappa:'Mapa', indirizzo:'Adresa', comeArrivare:'Jak se k nám dostat →', telefono:'WhatsApp / telefon', email:'E-mail',
  suRecAirbnb:(su,n)=>`z ${su} · ${n} recenzí na Airbnb`, citano:'Co hosté zmiňují', citanoNota:'Počet recenzí, které dané téma zmiňují',
  apriMenu:'Otevřít menu', chiudiMenu:'Zavřít menu', chiudi:'Zavřít', fotoPrec:'Předchozí fotka', fotoSucc:'Další fotka',
  foto:'Fotografie',
  ospitiTxt:(a,b)=>{const n=+a,ad=n===1?'dospělého':n<5?'dospělé':'dospělých',ch=b===1?'dítě':b<5?'děti':'dětí';return `${a} ${ad}`+(b?` a ${b} ${ch}`:'')},
  msgForm:(da,a,osp)=>`Dobrý den, máte v Il Podere volno od ${da} do ${a} pro ${osp}? Jaká je cena? Děkuji.`,
  msgCameraDate:(n,da,a)=>`Dobrý den, je pokoj „${n}“ v Il Podere volný od ${da} do ${a}? Jaká je cena? Děkuji.`,
  chiusoMsg:'Máme otevřeno '+TX.apertura+': vyberte prosím termín v tomto období.',
  minNottiMsg:n=>`Minimální délka pobytu v tomto období je ${n} ${n<5?'noci':'nocí'}.`,
  galMore:'Zobrazit dalších 11 fotografií', galLess:'Zobrazit méně fotografií', tradotta:'přeloženo',
  mappaMostra:"Zobrazit mapu", mappaNota:"Mapu poskytuje Google. Když ji otevřete, Google získá vaši IP adresu a může používat cookies.", mappaPrivacy:"Zásady ochrany soukromí Google", privacy:"Soukromí a cookies",
  barraPrezzo:p=>`<b>od <span data-minprice>${p}</span> €</b>za noc`, barraWa:'Napište nám', barraWaLabel:'Napište nám na WhatsApp'
};
P.messaggioWhatsapp="Dobrý den, prosím o informace o volných termínech a cenách v Il Podere.";
P.indirizzo='Via Lama delle Campane, 8 · 76125 Trani (BT), Itálie';
P.arrivo=[
  {titolo:'Centrum Trani',testo:'3 minuty autem, 8–10 minut na kole'},
  {titolo:'Parkování',testo:'Zdarma, přímo v areálu'},
  {titolo:'Check-in',testo:'Domluvíme se spolu přes WhatsApp nebo e-mail'}];
P.servizi=[
  {t:'Snídaně formou bufetu',d:'Croissanty, apulská focaccia, ovoce, cereálie a káva'},
  {t:'Jízdní kola',d:'Kdykoli k půjčení: v centru Trani jste za 8–10 minut'},
  {t:'Gril, zahrádka a houpací síť',d:'S úrodou ze zahrady a sadu, když je sezóna'},
  {t:'Parkování zdarma',d:'Přímo v areálu'},
  {t:'Wi-Fi a stůl na práci',d:'Wi-Fi zdarma a klidné místo pro notebook, když je potřeba'},
  {t:'Na pokoji',d:'Vlastní koupelna, TV, stropní ventilátor (klimatizace ve čtyřlůžkovém pokoji), fén'},
  {t:'Zahrada, patio, postýlka a zavazadla',d:'Venkovní trávník, bezplatná postýlka na vyžádání a bezplatná úschova kufrů'}];
const C={
  'doppia-singoli':{nome:'Dvoulůžkový pokoj se samostatnými lůžky',letti:'2 jednolůžka',descrizione:"Pro ty, kdo cestují spolu a chtějí spát v oddělených postelích. Na pokoji je psací stůl."},
  'matrimoniale':{nome:'Pokoj s manželskou postelí',letti:'1 manželská postel',descrizione:"Postel stojí u stěny ze světlého kamene; na pokoji je i psací stůl."},
  'matrimoniale-ampia':{nome:'Prostorný pokoj s manželskou postelí',letti:'1 manželská postel',descrizione:`Náš největší pokoj s manželskou postelí, se skříní a psacím stolem. Na vyžádání přidáme přistýlku (${TX.letto} za noc).`},
  'tripla-terrazzo':{nome:'Třílůžkový pokoj s terasou',letti:'1 manželská postel a 1 jednolůžko',descrizione:"Vlastní terasa s lavičkou a stolkem mezi rostlinami. Cena pro 3 osoby."},
  'tripla-giardino':{nome:'Třílůžkový pokoj s výhledem do zahrady',letti:'1 manželská postel a 1 jednolůžko',descrizione:"Francouzské okno vede do zahrady. Cena pro 3 osoby."},
  'quadrupla':{nome:'Čtyřlůžkový pokoj s výhledem do zahrady',letti:'1 manželská postel a 1 palanda',descrizione:`Rodinný pokoj s výhledem do zahrady. Jako jediný má klimatizaci (${TX.aria} za den, u delších pobytů paušál). Cena pro 4 osoby; další přistýlka na vyžádání stojí ${TX.letto} za noc.`}};
P.camere.forEach(c=>Object.assign(c,C[c.id]||{}));
const nomi={'Pulizia':'Čistota','Precisione':'Přesnost','Check-in':'Check-in','Comunicazione':'Komunikace','Posizione':'Lokalita','Qualità/prezzo':'Poměr cena/kvalita','Ospitalità':'Pohostinnost','Colazione':'Snídaně',"Spazi all'aperto":'Venkovní prostory'};
P.ospiti.categorie.forEach(c=>c.n=nomi[c.n]||c.n);P.ospiti.temi.forEach(t=>t.n=nomi[t.n]||t.n);
P.ospiti.citazioni=[
  {"testo": "Měli jsme nádherný pobyt! Pokoj byl čistý a měl vlastní koupelnu, což bylo skvělé. Soukromá terasa hned před pokojem byla úžasným místem k odpočinku po dni plném objevování. […] i nabídka snídaní byla opravdu výborná. Vřele doporučujeme!", "nome": "Joanna", "voto": 5, "quando": "září 2026", "tradotta": true},
  {"testo": "Majitel byl neuvěřitelně přátelský a od první chvíle nás vřele přivítal. Lahodný olivový olej a čerstvé hrozny ze zahrady byly nádherným bonusem. Hosté měli k dispozici kola a projížďky po okolí byly jako v italském filmu. Majitel nám také doporučil několik skvělých restaurací v Trani, díky čemuž byl náš pobyt ještě příjemnější.", "nome": "Aleksandra", "voto": 5, "quando": "červenec 2026", "tradotta": true},
  {"testo": "S mou malou rodinou jsme v Trani strávili nejlepší desetidenní dovolenou! […] Max a jeho žena jsou neuvěřitelně milí a ochotní. Jakmile o něco požádáte, je to vyřešeno. Skvěle poradí, kam jet a co v okolí vidět a dělat. Moc pěkné je i to, že mají kola, která si můžete prostě půjčit a projet se po okolí. Všechno je čisté, uklizené a dokonale udržované.", "nome": "Rasmus", "voto": 5, "quando": "červen 2026", "tradotta": true},
  {"testo": "Fantastické místo, fantastický pokoj, moc milé přivítání od Nicol a Maxe. Vyzvedli nás na nádraží, ochutnali jsme domácí vína a dostali jsme dobré tipy na výlety po okolí. Doporučujeme všem!!", "nome": "Pleun", "voto": 5, "quando": "září 2025", "tradotta": true},
  {"testo": "Byli jsme tu s velkou skupinou přátel a vše splnilo naše očekávání. Massimo a jeho žena byli vždy k dispozici, pokaždé milí a pozorní. Místo je opravdová oáza klidu, ideální k vypnutí a odpočinku. Určitě se vrátíme, cítili jsme se jako doma!", "nome": "Lucia", "voto": 5, "quando": "září 2025", "tradotta": true},
  {"testo": "Moc pěkné ubytování se středomořskou atmosférou. Je tu vše, co potřebujete pro krásné chvíle. Vrcholem je vlastní víno a olivový olej, hrozny přímo z révy a malá zahrádka s ovocem a zeleninou. Pro mou rodinu se 3 dětmi to bylo ideální. […] A Massimo je opravdu skvělý hostitel...", "nome": "Michael", "voto": 5, "quando": "září 2025", "tradotta": true},
  {"testo": "Max byl fantastický hostitel a ubytování byl skvost. V Trani jsem několik let žil a nikdy jsem nevěděl, že tahle část města existuje! Máte pocit, že jste na venkově, a přitom jste ve městě! Rozhodně to stojí za to a rád se vrátím! Vřele doporučuji!", "nome": "Mark Anthony", "voto": 5, "quando": "srpen 2025", "tradotta": true},
  {"testo": "B&B je nádherné a udržované, s parkovištěm, […] grilem, stolním fotbalem a koly k dispozici, vše v ceně. […] Snídaně je výborná a vydatná, převážně sladká po italsku, ale nikdy nechybí apulská focaccia pro milovníky slaného. Vždy jsou k dispozici i produkty ze zahrádky. Výborný olej, víno, ovoce a zelenina z vlastní produkce! […] Moc se nám tu líbilo!", "nome": "Alessandra", "voto": 5, "quando": "srpen 2023", "tradotta": true},
  {"testo": "Zážitek byl naprosto pozitivní. Massimiliano (syn hostitele) nás nadšeně přivítal a spolu s Nicole byli po celou dobu pobytu nesmírně ochotní, vstřícní a nikdy nevtíraví. Ubytování vám dá pocit svobody jako doma a zároveň hýčkání jako v hotelu – přesně to, co jsme hledali. […] ovoce k dispozici a snídaně s kávovarem, který je pořád zapnutý, patří k věcem, na které budeme vzpomínat nejraději!", "nome": "Serena", "voto": 5, "quando": "červenec 2023", "tradotta": true},
  {"testo": "Statek je obklopený zelení, kousek za Trani, kam se dá dojít pěšky i za 20 minut. Náš pokoj byl prostorný a velmi čistý. […] Dobrá snídaně s čerstvými croissanty a apulskou focaccií. Skutečnou perlou je laskavost a ochota majitelů, kteří hostům nabízejí zeleninu ze zahrádky, ovoce a víno z vlastní produkce. Doporučujeme a doufáme, že se jednou vrátíme!", "nome": "Gabriele", "voto": 5, "quando": "srpen 2018", "tradotta": true}];
})();
