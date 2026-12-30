/*
 * DATI DEL SITO — unico file che il cliente deve modificare.
 * Prezzi = euro a notte. Date in formato AAAA-MM-GG.
 * Prezzi e camere confermati dal cliente; letti di triple/quadrupla ricavati dalle foto, da confermare.
 */
window.PODERE = {
  nome: "Il Podere",
  email: "ilpoderetrani@gmail.com",
  indirizzo: "Via Lama delle Campane, 8 · 76125 Trani (BT)",
  telefono: "+39 339 437 0387",
  cin: "IT110009B400076757", // Codice Identificativo Nazionale (confermato il 30/12/2026)
  mappaQuery: "Via Lama delle Campane 8, 76125 Trani",
  arrivo: [
    { titolo: "Centro di Trani", testo: "3 minuti in auto, 8–10 in bicicletta" },
    { titolo: "Parcheggio", testo: "Gratuito, dentro la proprietà" },
    { titolo: "Check-in", testo: "Ci mettiamo d'accordo su WhatsApp o via email" }
  ],
  // Periodo di apertura (MM-GG): fuori da queste date calendari e moduli sono bloccati.
  /* SYNC:APERTURA:START */
  apertura: { dal: "04-28", al: "10-31" },
  /* SYNC:APERTURA:END */
  // Soggiorno minimo in notti: 2 di base, oppure per periodo (vale per tutte le camere).
  minimoSoggiorno: 2,
  /* SYNC:MIN_STAY:START */
  minSoggiornoPeriodi: [
    { dal: "04-28", al: "06-01", notti: 2 },
    { dal: "06-02", al: "07-04", notti: 3 },
    { dal: "07-05", al: "08-01", notti: 4 },
    { dal: "08-02", al: "08-22", notti: 5 },
    { dal: "08-23", al: "09-05", notti: 4 },
    { dal: "09-06", al: "09-19", notti: 3 },
    { dal: "09-20", al: "10-31", notti: 2 }
  ],
  /* SYNC:MIN_STAY:END */
  social: {
    instagram: "https://www.instagram.com/ilpodere_trani/",
    facebook: "https://www.facebook.com/ilPodereTrani"
  },
  tassaSoggiorno: "€ 1,50 a notte per ospite dai 16 anni compiuti, per massimo 6 notti consecutive, da pagare in struttura. Esenzioni secondo il regolamento del Comune di Trani.",
  fotoBase: "../shared/img/",

  // WhatsApp: solo cifre con prefisso internazionale, es. "393401234567".
  // Vuoto = il tasto apre WhatsApp senza destinatario.
  whatsapp: "393394370387",
  messaggioWhatsapp: "Buongiorno, vorrei informazioni su disponibilità e prezzi a Il Podere.",

  // Voti: si modificano nel Google Sheet, linguetta Voti (una riga per annuncio). Media, totale e
  // mese di aggiornamento li calcola il sync; il mese cambia solo quando cambia un voto o un numero.
  /* SYNC:VOTI:START */
  votiAggiornati: "2026-12",
  votiFoglio: [["airbnb",4.77,77],["airbnb",4.83,103],["airbnb",4.85,121],["airbnb",4.9,183],["airbnb",4.92,86],["booking",9.2,16]],
  voti: [
    { piattaforma: "Airbnb", voto: "4,86", su: 5, recensioni: 570, annunci: 5, url: "https://www.airbnb.it/rooms/7087647" },
    { piattaforma: "Booking.com", voto: "9,2", su: 10, recensioni: 16, annunci: 1, url: "https://www.booking.com/hotel/it/il-podere-trani1.it.html" }
  ],
  /* SYNC:VOTI:END */

  // Servizi: fonte annuncio Airbnb (da confermare con il cliente).
  servizi: [
    { t: "Colazione a buffet", d: "Cornetti, focaccia pugliese, frutta, cereali e caffè" },
    { t: "Biciclette", d: "Prendile pure: in 8–10 minuti sei in centro a Trani" },
    { t: "Barbecue, orto e amaca", d: "Con i prodotti dell'orto e del frutteto quando sono di stagione" },
    { t: "Parcheggio gratuito", d: "Dentro la proprietà" },
    { t: "Wi-Fi e tavolo per lavorare", d: "Wi-Fi gratuito e un posto tranquillo per il pc, se serve" },
    { t: "In camera", d: "Bagno privato, TV, ventilatore a soffitto (aria condizionata nella quadrupla), asciugacapelli" },
    { t: "Giardino, patio, culla e bagagli", d: "Prato all'aperto, culla gratuita su richiesta e deposito bagagli gratuito" }
  ],

  // Recensioni Airbnb (aggiornate a dicembre 2026).
  ospiti: {
    voto: "4,85", su: 5, recensioni: 121,
    categorie: [
      { n: "Pulizia", v: 4.9 }, { n: "Precisione", v: 4.9 }, { n: "Check-in", v: 5.0 },
      { n: "Comunicazione", v: 5.0 }, { n: "Posizione", v: 4.5 }, { n: "Qualità/prezzo", v: 4.9 }
    ],
    temi: [
      { n: "Ospitalità", c: 104 }, { n: "Colazione", c: 39 },
      { n: "Spazi all'aperto", c: 38 }, { n: "Posizione", c: 36 }, { n: "Pulizia", c: 29 }
    ],
    // 10 recensioni Airbnb reali da 5 stelle, dagli annunci 7263808 e 7225922 (testo di Airbnb; tagli segnati con […], tolti i passaggi sulla piscina).
    // tradotta: true = traduzione automatica di Airbnb dal testo originale.
    citazioni: [
      {"testo": "Abbiamo trascorso un soggiorno meraviglioso! La stanza era pulita e disponeva di un bagno privato, il che è stato fantastico. Il terrazzo privato proprio fuori era un luogo fantastico dove rilassarsi dopo una giornata trascorsa a esplorare. […] anche le opzioni per la colazione erano davvero ottime. Consigliatissimo!", "nome": "Joanna", "voto": 5, "quando": "settembre 2026", "tradotta": true},
      {"testo": "Il proprietario è stato incredibilmente cordiale e ci ha fatto sentire accolti con grande calore dal momento in cui siamo arrivati. Il delizioso olio d'oliva e l'uva fresca dell'orto sono stati un meraviglioso bonus. Le biciclette erano a disposizione degli ospiti e andare in bicicletta nella zona sembrava di essere in un film italiano. Il proprietario ci ha anche consigliato alcuni ristoranti fantastici a Trani, il che ha reso il nostro soggiorno ancora più piacevole.", "nome": "Aleksandra", "voto": 5, "quando": "luglio 2026", "tradotta": true},
      {"testo": "Io e la mia piccola famiglia abbiamo trascorso la migliore vacanza di 10 giorni a Trani! […] Max e sua moglie sono incredibilmente dolci e disponibili. Non appena chiedi qualcosa, viene risolta. Sono davvero bravi a dare consigli su dove andare e cosa vedere e fare nella zona. È anche molto bello che abbiano a disposizione delle biciclette che puoi semplicemente prendere in prestito e usare per girare la zona. Tutto è pulito, ordinato e mantenuto alla perfezione.", "nome": "Rasmus", "voto": 5, "quando": "giugno 2026", "tradotta": true},
      {"testo": "Posto fantastico, camera fantastica, accoglienza molto bella da parte di Nicol e Max. Ci hanno accolto alla stazione ferroviaria, abbiamo apprezzato i vini fatti in casa, abbiamo ricevuto buoni consigli per visitare i dintorni. Consigliato a tutti!!", "nome": "Pleun", "voto": 5, "quando": "settembre 2025", "tradotta": true},
      {"testo": "Siamo stati con un gruppo numeroso di amici ed è stato tutto all’altezza delle aspettative. Massimo e sua moglie sono stati super disponibili per qualsiasi necessità, sempre gentili e attenti. Il posto è una vera oasi di pace, perfetto per staccare e rilassarsi. Sicuramente torneremo, ci siamo sentiti come a casa!", "nome": "Lucia", "voto": 5, "quando": "settembre 2025", "tradotta": false},
      {"testo": "Alloggio molto bello con un'atmosfera mediterranea. C'è tutto il necessario per trascorrere dei bei momenti. Come highlight ci sono vino e olio d'oliva di produzione propria, uva direttamente dalla vite e un piccolo giardino con frutta e verdura. Per la mia famiglia con 3 bambini è stato l'ideale. […] E Massimo è davvero un super padrone di casa...", "nome": "Michael", "voto": 5, "quando": "settembre 2025", "tradotta": true},
      {"testo": "Max è stato un host fantastico e l'alloggio era un gioiello. Ho vissuto a Trani per diversi anni e non ho mai saputo che esistesse questa parte della città! Sembra di essere in campagna, ma in realtà si è in città! Vale sicuramente il tempo trascorso qui e ci tornerei! Lo consiglio vivamente!", "nome": "Mark Anthony", "voto": 5, "quando": "agosto 2025", "tradotta": true},
      {"testo": "Il Bed & Breakfast è bellissimo, curato, con area parcheggio, […] barbecue, biliardino, biciclette a disposizione, tutto incluso nel prezzo. […] La colazione è ottima e abbondante, prevalentemente dolce all'Italiana, anche se non manca mai la focaccia pugliese per i golosi del salato. Sempre a disposizione anche i prodotti dell'orto. Ottimi l'olio, il vino, la frutta e le verdure di loro produzione! […] Ci siamo trovati molto bene!", "nome": "Alessandra", "voto": 5, "quando": "agosto 2023", "tradotta": false},
      {"testo": "L'esperienza vissuta è stata assolutamente positiva. Massimiliano (figlio dell'host) ci ha accolti con entusiasmo e assieme a Nicole sono stati estremamente disponibili, coinvolgenti e mai invadenti durante tutta la durata del soggiorno. L'alloggio ti consente di sentirsi liberi come a casa e allo stesso tempo coccolati come in hotel, quello che cercavamo. […] la frutta a disposizione e la colazione con la macchina del caffè sempre accesa sono alcune tra le cose che ricorderemo come top!", "nome": "Serena", "voto": 5, "quando": "luglio 2023", "tradotta": false},
      {"testo": "Il podere è immerso nel verde ed è subito fuori Trani, che in 20 minuti si raggiunge anche a piedi. La nostra camera era ampia e molto pulita. […] Buona la colazione con i cornetti freschi e la focaccia pugliese. La vera chicca è la gentilezza e disponibilità dei proprietari che mettono a disposizione degli ospiti le verdure dell'orto, la frutta e il vino che producono. Lo consigliamo e speriamo di tornarci un giorno!", "nome": "Gabriele", "voto": 5, "quando": "agosto 2018", "tradotta": false}]
  },

  // I blocchi SYNC (apertura, soggiorno minimo, supplementi, prezzi, date occupate) arrivano dal
  // Google Sheet: ogni notte tools/sync-from-sheet.js li riscrive. Si modificano nel foglio, non qui.
  // Letto o persona in più: € a notte. Aria condizionata (solo quadrupla): € al giorno.
  /* SYNC:SUPPLEMENTI:START */
  lettoAggiunto: 15,
  ariaCondizionata: 10,
  /* SYNC:SUPPLEMENTI:END */
  // Prezzo finale a notte di ogni camera, per il numero di ospiti della camera.
  /* SYNC:PRICES:START */
  listino: [
    { dal: "04-28", al: "05-02", prezzi: { "doppia-singoli": 70, "matrimoniale": 70, "matrimoniale-ampia": 70, "tripla-terrazzo": 95, "tripla-giardino": 85, "quadrupla": 100 } },
    { dal: "05-03", al: "06-10", prezzi: { "doppia-singoli": 65, "matrimoniale": 65, "matrimoniale-ampia": 65, "tripla-terrazzo": 90, "tripla-giardino": 80, "quadrupla": 95 } },
    { dal: "06-11", al: "07-01", prezzi: { "doppia-singoli": 70, "matrimoniale": 70, "matrimoniale-ampia": 70, "tripla-terrazzo": 95, "tripla-giardino": 85, "quadrupla": 100 } },
    { dal: "07-02", al: "07-22", prezzi: { "doppia-singoli": 75, "matrimoniale": 75, "matrimoniale-ampia": 75, "tripla-terrazzo": 100, "tripla-giardino": 90, "quadrupla": 105 } },
    { dal: "07-23", al: "08-05", prezzi: { "doppia-singoli": 85, "matrimoniale": 85, "matrimoniale-ampia": 85, "tripla-terrazzo": 110, "tripla-giardino": 100, "quadrupla": 115 } },
    { dal: "08-06", al: "08-22", prezzi: { "doppia-singoli": 90, "matrimoniale": 90, "matrimoniale-ampia": 90, "tripla-terrazzo": 115, "tripla-giardino": 105, "quadrupla": 120 } },
    { dal: "08-23", al: "09-05", prezzi: { "doppia-singoli": 85, "matrimoniale": 85, "matrimoniale-ampia": 85, "tripla-terrazzo": 110, "tripla-giardino": 100, "quadrupla": 115 } },
    { dal: "09-06", al: "09-19", prezzi: { "doppia-singoli": 80, "matrimoniale": 80, "matrimoniale-ampia": 80, "tripla-terrazzo": 105, "tripla-giardino": 95, "quadrupla": 110 } },
    { dal: "09-20", al: "10-31", prezzi: { "doppia-singoli": 70, "matrimoniale": 70, "matrimoniale-ampia": 70, "tripla-terrazzo": 95, "tripla-giardino": 85, "quadrupla": 100 } }
  ],
  /* SYNC:PRICES:END */
  /* SYNC:OCCUPATE:START */
  occupatePerCamera: {},
  /* SYNC:OCCUPATE:END */

  // Sei camere, tutte con bagno privato. Solo la quadrupla ha l'aria condizionata; le altre il ventilatore a soffitto.
  camere: []
};
(function (D) {
  const prezziPer = id => {
    const stagioni = D.listino.map(f => ({ dal: f.dal, al: f.al, prezzo: f.prezzi[id] }));
    return {
      base: Math.min(...stagioni.map(s => s.prezzo)),
      stagioni,
      weekend: 0,
      speciali: {},
      occupate: D.occupatePerCamera[id] || []
    };
  };
  D.camere = [
    { id: "doppia-singoli", nome: "Camera doppia con letti singoli", ospiti: 2, letti: "2 letti singoli",
      foto: "camere/doppia-singoli-1.webp",
      fotoList: ["camere/doppia-singoli-1.webp", "camere/doppia-singoli-2.webp", "camere/doppia-singoli-3.webp"],
      descrizione: "Per chi viaggia insieme e preferisce letti separati. In camera c'è una scrivania.",
      prezzi: prezziPer("doppia-singoli") },
    { id: "matrimoniale", nome: "Camera matrimoniale", ospiti: 2, letti: "1 letto matrimoniale",
      foto: "camere/matrimoniale-1.webp",
      fotoList: ["camere/matrimoniale-1.webp", "camere/matrimoniale-2.webp", "camere/matrimoniale-3.webp"],
      descrizione: "Il letto è contro una parete di pietra chiara; c'è anche una scrivania.",
      prezzi: prezziPer("matrimoniale") },
    { id: "matrimoniale-ampia", nome: "Ampia camera matrimoniale", ospiti: 2, letti: "1 letto matrimoniale",
      foto: "camere/matrimoniale-ampia-1.webp",
      fotoList: ["camere/matrimoniale-ampia-1.webp", "camere/matrimoniale-ampia-2.webp", "camere/matrimoniale-ampia-3.webp", "camere/matrimoniale-ampia-4.webp"],
      descrizione: `La matrimoniale più grande, con armadio e scrivania. Su richiesta aggiungiamo un letto (€ ${D.lettoAggiunto} a notte).`,
      prezzi: prezziPer("matrimoniale-ampia") },
    { id: "tripla-terrazzo", nome: "Camera tripla con terrazzo", ospiti: 3, letti: "1 letto matrimoniale e 1 singolo",
      foto: "camere/tripla-terrazzo-1.webp",
      fotoList: ["camere/tripla-terrazzo-1.webp", "camere/tripla-terrazzo-2.webp", "camere/tripla-terrazzo-3.webp", "camere/tripla-terrazzo-4.webp"],
      descrizione: "Terrazzo privato con panca e tavolino tra le piante. Prezzo per 3 persone.",
      prezzi: prezziPer("tripla-terrazzo") },
    { id: "tripla-giardino", nome: "Camera tripla con vista giardino", ospiti: 3, letti: "1 letto matrimoniale e 1 singolo",
      foto: "camere/tripla-giardino-1.webp",
      fotoList: ["camere/tripla-giardino-1.webp", "camere/tripla-giardino-2.webp"],
      descrizione: "La portafinestra si apre sul giardino. Prezzo per 3 persone.",
      prezzi: prezziPer("tripla-giardino") },
    { id: "quadrupla", nome: "Camera quadrupla con vista giardino", ospiti: 4, letti: "1 letto matrimoniale e 1 letto a castello",
      foto: "camere/quadrupla-1.webp",
      fotoList: ["camere/quadrupla-1.webp", "camere/quadrupla-2.webp", "camere/quadrupla-3.webp", "camere/quadrupla-4.webp"],
      descrizione: `La camera per le famiglie, affacciata sul giardino. È l'unica con aria condizionata (€ ${D.ariaCondizionata} al giorno, forfait per soggiorni lunghi). Prezzo per 4 persone; un altro letto, su richiesta, costa € ${D.lettoAggiunto} a notte.`,
      prezzi: prezziPer("quadrupla") }
  ];
})(window.PODERE);
