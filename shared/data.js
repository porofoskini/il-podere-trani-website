/*
 * DATI DEL SITO — unico file che il cliente deve modificare.
 * Prezzi = euro a notte. Date in formato AAAA-MM-GG.
 * Prezzi e camere confermati dal cliente; foto delle camere e letti di triple/quadrupla da confermare.
 */
window.PODERE = {
  nome: "Il Podere",
  email: "ilpoderetrani@gmail.com",
  indirizzo: "Via Lama delle Campane, 8 · 76125 Trani (BT)",
  telefono: "+39 339 437 0387",
  cin: "IT110009B400076757", // Codice Identificativo Nazionale (fonte: sito Railway, da confermare)
  mappaQuery: "Via Lama delle Campane 8, 76125 Trani",
  arrivo: [
    { titolo: "Centro di Trani", testo: "3 minuti in auto, 8–10 in bicicletta" },
    { titolo: "Parcheggio", testo: "Gratuito, dentro la struttura" },
    { titolo: "Check-in", testo: "Da concordare con noi via WhatsApp o email" }
  ],
  // Periodo di apertura (MM-GG): fuori da queste date calendari e moduli sono bloccati.
  apertura: { dal: "05-01", al: "10-31" },
  social: {
    instagram: "https://www.instagram.com/ilpodere_trani/",
    facebook: "https://www.facebook.com/ilpodere"
  },
  tassaSoggiorno: "€ 1,50 a notte per ospite oltre i 16 anni, da pagare in struttura",
  fotoBase: "../shared/img/",

  // WhatsApp: solo cifre con prefisso internazionale, es. "393401234567".
  // Vuoto = il tasto apre WhatsApp senza destinatario.
  whatsapp: "393394370387",
  messaggioWhatsapp: "Buongiorno, vorrei informazioni su disponibilità e prezzi a Il Podere.",

  // Voti delle piattaforme (aggiornare a mano ogni tanto).
  votiAggiornati: "dicembre 2026",
  voti: [
    { piattaforma: "Airbnb",      voto: "4,85", su: 5, recensioni: 121, url: "https://www.airbnb.it/rooms/7263808" },
    { piattaforma: "Booking.com", voto: "9,0", su: 10, recensioni: 4,   url: "https://www.booking.com/hotel/it/il-podere-trani1.it.html" }
  ],

  // Servizi: fonte annuncio Airbnb (da confermare con il cliente).
  servizi: [
    { t: "Colazione a buffet", d: "Cornetti, focaccia pugliese, frutta, cereali e caffè, con prodotti locali" },
    { t: "Biciclette", d: "Per raggiungere il centro di Trani in 8–10 minuti" },
    { t: "Barbecue, orto e amaca", d: "Con i prodotti dell'orto e del frutteto" },
    { t: "Parcheggio gratuito", d: "Dentro la struttura" },
    { t: "Wi-Fi e spazio di lavoro", d: "Wi-Fi gratuito e una postazione dedicata" },
    { t: "In camera", d: "Bagno privato, TV, ventilatore a soffitto (aria condizionata nella quadrupla), asciugacapelli" },
    { t: "Patio, cortile, culla e deposito bagagli", d: "Spazi all'aperto e servizi per le famiglie" }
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
    // 10 recensioni Airbnb reali da 5 stelle (testo di Airbnb; tagli segnati con […], tolti i passaggi sulla piscina).
    // tradotta: true = traduzione automatica di Airbnb dal testo originale.
    citazioni: [
      {"testo": "Abbiamo trascorso un soggiorno meraviglioso! La stanza era pulita e disponeva di un bagno privato, il che è stato fantastico. Il terrazzo privato proprio fuori era un luogo fantastico dove rilassarsi dopo una giornata trascorsa a esplorare. […] anche le opzioni per la colazione erano davvero ottime. Consigliatissimo!", "nome": "Joanna", "voto": 5, "quando": "settembre 2026", "tradotta": true},
      {"testo": "Il proprietario è stato incredibilmente cordiale e ci ha fatto sentire accolti con grande calore dal momento in cui siamo arrivati. Il delizioso olio d'oliva e l'uva fresca dell'orto sono stati un meraviglioso bonus. Le biciclette erano a disposizione degli ospiti e andare in bicicletta nella zona sembrava di essere in un film italiano. Il proprietario ci ha anche consigliato alcuni ristoranti fantastici a Trani, il che ha reso il nostro soggiorno ancora più piacevole.", "nome": "Aleksandra", "voto": 5, "quando": "luglio 2026", "tradotta": true},
      {"testo": "Io e la mia piccola famiglia abbiamo trascorso la migliore vacanza di 10 giorni a Trani! […] Max e sua moglie sono incredibilmente dolci e disponibili. Non appena chiedi qualcosa, viene risolta. Sono davvero bravi a dare consigli su dove andare e cosa vedere e fare nella zona. È anche molto bello che abbiano a disposizione delle biciclette che puoi semplicemente prendere in prestito e usare per girare la zona. Tutto è pulito, ordinato e mantenuto alla perfezione.", "nome": "Rasmus", "voto": 5, "quando": "giugno 2026", "tradotta": true},
      {"testo": "Quello che doveva essere un semplice soggiorno per un matrimonio, si è rivelato qualcosa di fantastico. Struttura incantevole, immersa nei frutteti e nelle viti da quale è possibile raccogliere e gustare frutti fantastici […]. Massimo super disponibile mi ha fatto sentire subito a casa, accomodante e attento ai dettagli, vedi i prodotti tipici sempre freschi serviti al buffet colazione mattutina. Consigliatissimo! Un nuovo punto di riferimento a Trani!", "nome": "Luca", "voto": 5, "quando": "settembre 2025", "tradotta": false},
      {"testo": "Alloggio molto bello con un'atmosfera mediterranea. C'è tutto il necessario per trascorrere dei bei momenti. Come highlight ci sono vino e olio d'oliva di produzione propria, uva direttamente dalla vite e un piccolo giardino con frutta e verdura. Per la mia famiglia con 3 bambini è stato l'ideale. […] E Massimo è davvero un super padrone di casa...", "nome": "Michael", "voto": 5, "quando": "settembre 2025", "tradotta": true},
      {"testo": "Alloggio fantastico e pulito! Ci siamo trovati molto bene e abbiamo apprezzato il nostro soggiorno. C'era tutto il necessario per sentirsi bene. Il nostro host ci ha fornito molti consigli utili, suggerimenti su ristoranti e attività, ecc. ed è stato anche disponibile e raggiungibile quando abbiamo avuto bisogno di aiuto. Ci torneremo volentieri!", "nome": "René", "voto": 5, "quando": "agosto 2023", "tradotta": true},
      {"testo": "L'esperienza vissuta è stata assolutamente positiva. Massimiliano (figlio dell'host) ci ha accolti con entusiasmo e assieme a Nicole sono stati estremamente disponibili, coinvolgenti e mai invadenti durante tutta la durata del soggiorno. L'alloggio ti consente di sentirsi liberi come a casa e allo stesso tempo coccolati come in hotel, quello che cercavamo. […] la frutta a disposizione e la colazione con la macchina del caffè sempre accesa sono alcune tra le cose che ricorderemo come top!", "nome": "Serena", "voto": 5, "quando": "luglio 2023", "tradotta": false},
      {"testo": "Una posizione ottima se vuoi esplorare anche il sud Italia e i dintorni. Host molto gentili e cordiali che, con il loro lavoro e impegno, hanno fatto in modo che tutto fosse perfetto. I dintorni della casa, i giardini e la vegetazione fanno risaltare ogni foto con la loro bellezza e la cura dei dettagli. Molto pulito. […] Colazioni deliziose, sia dolci che con una deliziosa focaccia locale: ce n'è per tutti i gusti.", "nome": "Karina", "voto": 5, "quando": "luglio 2023", "tradotta": true},
      {"testo": "Bellissima struttura situata all'interno di un antico podere […]. Poco distante dal centro, si può raggiungere anche in bici che la struttura mette a disposizione. Molto piacevole l'accoglienza che ci è stata fornita da Massimo […], ci ha dato anche suggerimenti su dove mangiare. Insomma tutto perfetto, complimenti ai proprietari per l'organizzazione!", "nome": "Marisa", "voto": 5, "quando": "giugno 2023", "tradotta": false},
      {"testo": "Abbiamo trascorso un soggiorno fantastico. È un posto bellissimo. Buona colazione al mattino. Abbiamo raccolto uva e verdure dall'orto. Abbiamo anche bevuto un po' del loro vino fatto in casa. Molto gustoso! E si potrebbero usare le biciclette per andare in giro. Ma la cosa migliore è stato l'host. Era così cordiale e disponibile.", "nome": "Meghan", "voto": 5, "quando": "settembre 2022", "tradotta": true}]
  },

  // Prezzi confermati dal cliente (13/12/2026): € 100 a notte per camera,
  // + € 15 a notte per ogni letto aggiunto. Prezzo fisso tutto l'anno (confermato): le pagine lo dicono nel testo.
  prezzoCamera: 100,
  lettoAggiunto: 15,

  // Sei camere, tutte con bagno privato. Solo la quadrupla ha l'aria condizionata
  // (supplemento ariaCondizionata € al giorno, forfait per soggiorni lunghi); le altre il ventilatore a soffitto.
  ariaCondizionata: 10,
  camere: [
    { id: "doppia-singoli", nome: "Camera doppia con letti singoli", ospiti: 2, letti: "2 letti singoli", foto: "hp/hp08.webp",
      descrizione: "Due letti singoli, bagno privato e ventilatore a soffitto.",
      prezzi: {
        base: 100,                         // euro a notte
        stagioni: [],                      // es. { dal: "2027-07-01", al: "2027-08-31", prezzo: 120 }
        weekend: 0,                        // supplemento ven-sab
        speciali: {},                      // prezzo per giorno singolo, es. { "2027-08-15": 150 }
        occupate: []                       // giorni non disponibili, es. ["2027-08-14"]
      } },
    { id: "matrimoniale", nome: "Camera matrimoniale", ospiti: 2, letti: "1 letto matrimoniale", foto: "hp/hp14.webp",
      descrizione: "Letto matrimoniale, bagno privato e ventilatore a soffitto.",
      prezzi: { base: 100, stagioni: [], weekend: 0, speciali: {}, occupate: [] } },
    { id: "matrimoniale-ampia", nome: "Ampia camera matrimoniale", ospiti: 2, letti: "1 letto matrimoniale", foto: "hp/hp06.webp",
      descrizione: "La matrimoniale più spaziosa, con bagno privato e ventilatore a soffitto. Su richiesta un lettino aggiunto: € 15 al giorno.",
      prezzi: { base: 100, stagioni: [], weekend: 0, speciali: {}, occupate: [] } },
    { id: "tripla-terrazzo", nome: "Camera tripla con terrazzo", ospiti: 3, letti: "3 posti letto", foto: "hp/hp09.webp",
      descrizione: "Con terrazzo, bagno privato e ventilatore a soffitto. Prezzo con un letto aggiunto.",
      prezzi: { base: 115, stagioni: [], weekend: 0, speciali: {}, occupate: [] } },
    { id: "tripla-giardino", nome: "Camera tripla con vista giardino", ospiti: 3, letti: "3 posti letto", foto: "hp/hp16.webp",
      descrizione: "Affacciata sul giardino, con bagno privato e ventilatore a soffitto. Prezzo con un letto aggiunto.",
      prezzi: { base: 115, stagioni: [], weekend: 0, speciali: {}, occupate: [] } },
    { id: "quadrupla", nome: "Camera quadrupla con vista giardino", ospiti: 4, letti: "4 posti letto", foto: "hp/hp17.webp",
      descrizione: "Per famiglie e piccoli gruppi, affacciata sul giardino, con bagno privato. L'unica con aria condizionata: € 10 al giorno, forfait per soggiorni più lunghi. Prezzo con due letti aggiunti. Su richiesta un lettino aggiunto: € 15 al giorno.",
      prezzi: { base: 130, stagioni: [], weekend: 0, speciali: {}, occupate: [] } }
  ]
};
