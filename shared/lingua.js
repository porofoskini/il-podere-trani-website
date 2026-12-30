/*
 * Applica la lingua della pagina: unisce i testi di proposta-h/lang/<lingua>.json ai dati di shared/data.js.
 * I testi arrivano da window.PODERE_LINGUA (js/lang/<lingua>.js, generato da tools/build.js):
 * qui non ci sono parole, solo le regole per comporle. Va caricato subito dopo.
 *
 * Crea: window.podereTesti  frasi che dipendono dal foglio (apertura, soggiorno minimo, supplementi, voti)
 *       window.PODERE_T     testi degli script
 */
(function () {
  const D = window.PODERE, J = window.PODERE_LINGUA, t = J.interfaccia, l = J.listino;

  /* "{nome}" -> valore; un segnaposto sconosciuto è un errore, non un testo sbagliato in pagina. */
  const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => {
    if (!(k in v)) throw new Error(`Segnaposto {${k}} sconosciuto in "${s}"`);
    return v[k];
  });
  const regole = new Intl.PluralRules(J.codice);
  const plurale = (forme, n) => fmt(forme[regole.select(+n)] || forme.other, { n });

  /* Italiano: 1° giugno, dall'8, all'11, ad agosto. */
  const italiano = J.codice === "it";
  const elisioni = s => italiano ? s.replace(/\b(d?al) (?=(?:8|11)\b)/g, "$1l'").replace(/ a (?=a)/g, " ad ") : s;

  const giornoDi = d => +d.slice(3), meseDi = d => l.mesiNelleDate[+d.slice(0, 2) - 1];
  const data = (d, modello) => fmt(modello, { giorno: italiano && giornoDi(d) === 1 ? "1°" : giornoDi(d), mese: meseDi(d) });
  const giorno = d => data(d, l.giorno);
  const periodo = p => p.dal === p.al ? giorno(p.dal) : elisioni(fmt(l.periodo, { dal: giorno(p.dal), al: giorno(p.al) }));
  const euro = n => fmt(l.euro, { n });
  const notti = n => plurale(l.notti, n);

  function testiListino() {
    /* periodi con lo stesso minimo raggruppati: "2 notti (…), 3 notti (…)" */
    const gruppi = {};
    D.minSoggiornoPeriodi.forEach(p => (gruppi[p.notti] = gruppi[p.notti] || []).push(periodo(p)));
    const minimi = Object.keys(gruppi).map(Number).sort((a, b) => a - b);
    const min = minimi[0], max = minimi[minimi.length - 1];
    const elenco = minimi.map(n => {
      const g = gruppi[n];
      return `${notti(n)} (${g.length > 1 ? g.slice(0, -1).join(", ") + l.congiunzione + g[g.length - 1] : g[0]})`;
    }).join(", ");
    const annunci = D.voti.find(v => v.piattaforma === "Airbnb").annunci;
    const [anno, mese] = D.votiAggiornati.split("-");
    return {
      apertura: periodo(D.apertura),
      letto: euro(D.lettoAggiunto),
      aria: euro(D.ariaCondizionata),
      minimo: fmt(l.minimo, { elenco }),
      minimoBreve: fmt(min === max ? l.minimoBreveUnico : l.minimoBreve, { notti: notti(min), max, maxNotti: notti(max) }),
      timbro: [D.apertura.dal, D.apertura.al].map(d => data(d, l.giornoTimbro)).join("<br>–<br>"),
      notaVoti: (annunci > 1 ? fmt(l.mediaVoti, { n: annunci }) + " " : "") +
        elisioni(fmt(l.votiAggiornati, { mese: l.mesi[+mese - 1], anno }))
    };
  }
  const L = window.podereTesti = testiListino();

  const maiuscola = s => s[0].toUpperCase() + s.slice(1);
  window.PODERE_T = Object.assign({}, t, {
    lang: J.codice,
    locale: J.locale,
    mesi: l.mesi.map(maiuscola),
    gg: t.giorniSettimana,
    privacy: J.footer.privacy,
    legenda: fmt(t.legenda, L),
    chiusoMsg: fmt(t.chiusoMsg, L),
    minNottiMsg: n => fmt(t.minNottiMsg, { notti: notti(n) }),
    barraPrezzo: prezzo => fmt(t.barraPrezzo, { prezzo }),
    ospitiTxt: (adulti, bambini) => {
      const a = plurale(t.adulti, adulti);
      return +bambini ? fmt(t.adultiEBambini, { adulti: a, bambini: plurale(t.bambini, bambini) }) : a;
    },
    msgCamera: camera => fmt(t.msgCamera, { camera }),
    msgForm: (dal, al, ospiti) => fmt(t.msgForm, { dal, al, ospiti }),
    msgCameraDate: (camera, dal, al) => fmt(t.msgCameraDate, { camera, dal, al })
  });

  D.fotoBase = J.radice + "shared/img/";
  D.messaggioWhatsapp = t.messaggioWhatsapp;
  D.indirizzo = t.indirizzoCompleto;
  D.arrivo = J.trani.arrivo;
  D.recensioni = J.recensioni.elenco;
  D.voti.forEach(v => { v.voto = v.voto.replace(",", J.separatoreDecimale); });
  D.camere.forEach(c => {
    const x = J.camere.elenco[c.id];
    if (!x) throw new Error(`Manca la camera "${c.id}" in lang/${J.codice}.json`);
    Object.assign(c, x, { descrizione: fmt(x.descrizione, L) });
  });
  window.podereFmt = fmt;
})();
