/*
 * DATI DEL SITO: contatti, prezzi, date, voti e foto delle camere. Niente testi:
 * quelli stanno in proposta-h/lang/<lingua>.json e li unisce shared/lingua.js.
 * Prezzi = euro a notte. Date in formato AAAA-MM-GG.
 * Prezzi e camere confermati dal cliente; letti di triple/quadrupla ricavati dalle foto, da confermare.
 */
window.PODERE = {
  nome: "Il Podere",
  email: "ilpoderetrani@gmail.com",
  telefono: "+39 339 437 0387",
  cin: "IT110009B400076757", // Codice Identificativo Nazionale (confermato il 30/12/2026)
  titolare: "Il Podere di Nicol Siroka",
  piva: "08808750726",
  mappaQuery: "Via Lama delle Campane 8, 76125 Trani",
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

  // WhatsApp: solo cifre con prefisso internazionale, es. "393401234567".
  // Vuoto = il tasto apre WhatsApp senza destinatario.
  whatsapp: "393394370387",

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

  // Le 10 recensioni sono in proposta-h/lang/<lingua>.json (recensioni.elenco): recensioni Airbnb reali da 5 stelle,
  // annunci 7263808 e 7225922. Tagli segnati con […]; tradotta: true = testo tradotto dall'originale. Non ritoccarle.

  // I blocchi SYNC (apertura, soggiorno minimo, supplementi, prezzi, date occupate) arrivano dal
  // Google Sheet: ogni notte tools/sync-from-sheet.js li riscrive. Si modificano nel foglio, non qui.
  // Letto o persona in più: € a notte. Aria condizionata (solo quadrupla): € al giorno.
  /* SYNC:SUPPLEMENTI:START */
  lettoAggiunto: 15,
  ariaCondizionata: 10,
  /* SYNC:SUPPLEMENTI:END */
  // Prezzo a notte di ogni camera, sempre per 2 persone: ogni persona o letto in più costa lettoAggiunto.
  /* SYNC:PRICES:START */
  listino: [
    { dal: "04-28", al: "05-02", prezzi: { "doppia-singoli": 70, "matrimoniale": 70, "matrimoniale-ampia": 70, "tripla-terrazzo": 80, "tripla-giardino": 80, "quadrupla": 80 } },
    { dal: "05-03", al: "06-10", prezzi: { "doppia-singoli": 65, "matrimoniale": 65, "matrimoniale-ampia": 65, "tripla-terrazzo": 75, "tripla-giardino": 75, "quadrupla": 75 } },
    { dal: "06-11", al: "07-01", prezzi: { "doppia-singoli": 70, "matrimoniale": 70, "matrimoniale-ampia": 70, "tripla-terrazzo": 80, "tripla-giardino": 80, "quadrupla": 80 } },
    { dal: "07-02", al: "07-22", prezzi: { "doppia-singoli": 75, "matrimoniale": 75, "matrimoniale-ampia": 75, "tripla-terrazzo": 85, "tripla-giardino": 85, "quadrupla": 85 } },
    { dal: "07-23", al: "08-05", prezzi: { "doppia-singoli": 85, "matrimoniale": 85, "matrimoniale-ampia": 85, "tripla-terrazzo": 95, "tripla-giardino": 95, "quadrupla": 95 } },
    { dal: "08-06", al: "08-22", prezzi: { "doppia-singoli": 90, "matrimoniale": 90, "matrimoniale-ampia": 90, "tripla-terrazzo": 100, "tripla-giardino": 100, "quadrupla": 100 } },
    { dal: "08-23", al: "09-05", prezzi: { "doppia-singoli": 85, "matrimoniale": 85, "matrimoniale-ampia": 85, "tripla-terrazzo": 95, "tripla-giardino": 95, "quadrupla": 95 } },
    { dal: "09-06", al: "09-19", prezzi: { "doppia-singoli": 80, "matrimoniale": 80, "matrimoniale-ampia": 80, "tripla-terrazzo": 90, "tripla-giardino": 90, "quadrupla": 90 } },
    { dal: "09-20", al: "10-31", prezzi: { "doppia-singoli": 70, "matrimoniale": 70, "matrimoniale-ampia": 70, "tripla-terrazzo": 80, "tripla-giardino": 80, "quadrupla": 80 } }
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
    { id: "doppia-singoli", ospiti: 2,
      foto: "camere/doppia-singoli-1.webp",
      fotoList: ["camere/doppia-singoli-1.webp", "camere/doppia-singoli-2.webp", "camere/doppia-singoli-3.webp"],
      prezzi: prezziPer("doppia-singoli") },
    { id: "matrimoniale", ospiti: 2,
      foto: "camere/matrimoniale-1.webp",
      fotoList: ["camere/matrimoniale-1.webp", "camere/matrimoniale-2.webp", "camere/matrimoniale-3.webp"],
      prezzi: prezziPer("matrimoniale") },
    { id: "matrimoniale-ampia", ospiti: 2, lettino: true,
      foto: "camere/matrimoniale-ampia-1.webp",
      fotoList: ["camere/matrimoniale-ampia-1.webp", "camere/matrimoniale-ampia-2.webp", "camere/matrimoniale-ampia-3.webp", "camere/matrimoniale-ampia-4.webp"],
      prezzi: prezziPer("matrimoniale-ampia") },
    { id: "tripla-terrazzo", ospiti: 3, lettino: true,
      foto: "camere/tripla-terrazzo-1.webp",
      fotoList: ["camere/tripla-terrazzo-1.webp", "camere/tripla-terrazzo-2.webp", "camere/tripla-terrazzo-3.webp", "camere/tripla-terrazzo-4.webp"],
      prezzi: prezziPer("tripla-terrazzo") },
    { id: "tripla-giardino", ospiti: 3, lettino: true,
      foto: "camere/tripla-giardino-1.webp",
      fotoList: ["camere/tripla-giardino-1.webp", "camere/tripla-giardino-2.webp"],
      prezzi: prezziPer("tripla-giardino") },
    { id: "quadrupla", ospiti: 4, lettino: true,
      foto: "camere/quadrupla-1.webp",
      fotoList: ["camere/quadrupla-1.webp", "camere/quadrupla-2.webp", "camere/quadrupla-3.webp", "camere/quadrupla-4.webp"],
      prezzi: prezziPer("quadrupla") }
  ];
})(window.PODERE);
