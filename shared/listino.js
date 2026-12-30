/*
 * Testi che dipendono dal foglio (apertura, soggiorno minimo, supplementi, nota sui voti), in 4 lingue.
 * I valori arrivano da shared/data.js: qui ci sono solo le parole.
 * Uso: window.podereTesti("it") -> { apertura, letto, aria, minimo, minimoBreve, timbro, notaVoti }
 */
(function () {
  const MESI = {
    it: ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"],
    en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    es: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
    cs: ["ledna","února","března","dubna","května","června","července","srpna","září","října","listopadu","prosince"]
  };
  const L = {
    it: {
      giorno: (g, m) => `${g === 1 ? "1°" : g} ${m}`,
      periodo: (a, b, ga, gb) => `${ga === 8 || ga === 11 ? "dall'" : "dal "}${a} ${gb === 8 || gb === 11 ? "all'" : "al "}${b}`,
      euro: n => `€ ${n}`, e: " e ",
      notti: n => `${n} ${n === 1 ? "notte" : "notti"}`,
      minimo: s => `Il soggiorno minimo dipende dal giorno di arrivo: ${s}.`,
      breve: (a, b, N) => a === b ? `Si resta almeno ${N(a)}.` : `Si resta almeno ${N(a)}, fino a ${b} nei periodi più richiesti.`,
      media: n => `Airbnb: media dei nostri ${n} annunci. `, voti: (m, a) => `Voti aggiornati ${/^a/.test(m) ? "ad" : "a"} ${m} ${a}`
    },
    en: {
      giorno: (g, m) => `${g} ${m}`,
      periodo: (a, b) => `${a} to ${b}`,
      euro: n => `€${n}`, e: " and ",
      notti: n => `${n} ${n === 1 ? "night" : "nights"}`,
      minimo: s => `The minimum stay depends on your arrival date: ${s}.`,
      breve: (a, b, N) => a === b ? `The minimum stay is ${N(a)}.` : `The minimum stay is ${N(a)}, rising to ${b} in the busiest periods.`,
      media: n => `Airbnb: average of our ${n} listings. `, voti: (m, a) => `Ratings updated ${m} ${a}`
    },
    es: {
      giorno: (g, m) => `${g} de ${m}`, giornoTimbro: (g, m) => `${g} ${m}`,
      periodo: (a, b) => `del ${a} al ${b}`,
      euro: n => `${n} €`, e: " y ",
      notti: n => `${n} ${n === 1 ? "noche" : "noches"}`,
      minimo: s => `La estancia mínima depende del día de llegada: ${s}.`,
      breve: (a, b, N) => a === b ? `La estancia mínima es de ${N(a)}.` : `La estancia mínima es de ${N(a)}, y llega a ${b} en los periodos de más demanda.`,
      media: n => `Airbnb: media de nuestros ${n} anuncios. `, voti: (m, a) => `Puntuaciones actualizadas en ${m} de ${a}`
    },
    cs: {
      giorno: (g, m) => `${g}. ${m}`,
      periodo: (a, b) => `od ${a} do ${b}`,
      euro: n => `${n} €`, e: " a ",
      notti: n => `${n} ${n === 1 ? "noc" : n < 5 ? "noci" : "nocí"}`,
      minimo: s => `Minimální délka pobytu závisí na dni příjezdu: ${s}.`,
      breve: (a, b, N) => a === b ? `Minimální délka pobytu: ${N(a)}.` : `Minimální délka pobytu: ${N(a)}, v nejžádanějších obdobích až ${N(b)}.`,
      mesi: ["leden","únor","březen","duben","květen","červen","červenec","srpen","září","říjen","listopad","prosinec"],
      media: n => `Airbnb: průměr našich ${n} inzerátů. `, voti: (m, a) => `Hodnocení aktualizováno: ${m} ${a}`
    }
  };
  window.podereTesti = function (lang) {
    const D = window.PODERE, l = L[lang] || L.it, mesi = MESI[lang] || MESI.it;
    const gg = d => +d.slice(3), mese = d => mesi[+d.slice(0, 2) - 1];
    const giorno = d => l.giorno(gg(d), mese(d));
    const periodo = p => p.dal === p.al ? giorno(p.dal) : l.periodo(giorno(p.dal), giorno(p.al), gg(p.dal), gg(p.al));
    const timbro = d => (l.giornoTimbro || l.giorno)(gg(d), mese(d));
    /* periodi con lo stesso minimo raggruppati: "2 notti (…), 3 notti (…)" */
    const gruppi = {};
    D.minSoggiornoPeriodi.forEach(p => (gruppi[p.notti] = gruppi[p.notti] || []).push(periodo(p)));
    const annunci = D.voti.find(v => v.piattaforma === "Airbnb").annunci;
    const [annoVoti, meseVoti] = D.votiAggiornati.split("-");
    const notti = Object.keys(gruppi).map(Number).sort((a, b) => a - b);
    return {
      apertura: periodo(D.apertura),
      letto: l.euro(D.lettoAggiunto),
      aria: l.euro(D.ariaCondizionata),
      minimo: l.minimo(notti.map(n => `${l.notti(n)} ${gruppi[n].length > 1 ? "(" + gruppi[n].slice(0, -1).join(", ") + l.e + gruppi[n].slice(-1) + ")" : "(" + gruppi[n][0] + ")"}`).join(", ")),
      minimoBreve: l.breve(notti[0], notti[notti.length - 1], l.notti),
      timbro: `${timbro(D.apertura.dal)}<br>–<br>${timbro(D.apertura.al)}`,
      notaVoti: (annunci > 1 ? l.media(annunci) : "") + l.voti((l.mesi || mesi)[+meseVoti - 1], annoVoti)
    };
  };
})();
