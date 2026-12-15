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
    // Brani di recensioni Airbnb reali (accorciati con […], testo non modificato).
    // tradotta: true = traduzione automatica di Airbnb dal testo originale.
    citazioni: [
      { testo: "Il proprietario è stato incredibilmente cordiale e ci ha fatto sentire accolti con grande calore dal momento in cui siamo arrivati. […] Andare in bicicletta nella zona sembrava di essere in un film italiano.", nome: "Aleksandra", voto: 5, quando: "luglio 2026", tradotta: true },
      { testo: "Una villa affascinante con […] vigneti tutt'intorno. Abbiamo anche potuto gustare prodotti freschi del giardino, tra cui melanzane, uva, vino e cachi.", nome: "Chiara", voto: 5, quando: "ottobre 2025", tradotta: true },
      { testo: "L'alloggio ti consente di sentirsi liberi come a casa e allo stesso tempo coccolati come in hotel, quello che cercavamo.", nome: "Serena", voto: 5, quando: "luglio 2023", tradotta: false }
    ]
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
      descrizione: "La matrimoniale più spaziosa, con bagno privato e ventilatore a soffitto.",
      prezzi: { base: 100, stagioni: [], weekend: 0, speciali: {}, occupate: [] } },
    { id: "tripla-terrazzo", nome: "Camera tripla con terrazzo", ospiti: 3, letti: "3 posti letto", foto: "hp/hp09.webp",
      descrizione: "Con terrazzo, bagno privato e ventilatore a soffitto. Prezzo con un letto aggiunto.",
      prezzi: { base: 115, stagioni: [], weekend: 0, speciali: {}, occupate: [] } },
    { id: "tripla-giardino", nome: "Camera tripla con vista giardino", ospiti: 3, letti: "3 posti letto", foto: "hp/hp16.webp",
      descrizione: "Affacciata sul giardino, con bagno privato e ventilatore a soffitto. Prezzo con un letto aggiunto.",
      prezzi: { base: 115, stagioni: [], weekend: 0, speciali: {}, occupate: [] } },
    { id: "quadrupla", nome: "Camera quadrupla con vista giardino", ospiti: 4, letti: "4 posti letto", foto: "hp/hp17.webp",
      descrizione: "Per famiglie e piccoli gruppi, affacciata sul giardino, con bagno privato. L'unica con aria condizionata: € 10 al giorno, forfait per soggiorni più lunghi. Prezzo con due letti aggiunti.",
      prezzi: { base: 130, stagioni: [], weekend: 0, speciali: {}, occupate: [] } }
  ]
};
