/* Pagina italiana: testi degli script. Dati e prezzi restano quelli di shared/data.js. */
window.PODERE_T={
  da:'da', aNotte:'a notte, per camera',
  foto:'Foto', locale:'it-IT',
  ospitiTxt:(a,b)=>`${a} ${a==='1'?'adulto':'adulti'}`+(b?` e ${b} ${b===1?'bambino':'bambini'}`:''),
  msgForm:(da,a,osp)=>`Buongiorno, vorrei sapere se c'è disponibilità a Il Podere dal ${da} al ${a} per ${osp}, e il prezzo. Grazie.`,
  msgCameraDate:(n,da,a)=>`Buongiorno, vorrei sapere se la ${n} a Il Podere è disponibile dal ${da} al ${a}, e il prezzo. Grazie.`,
  chiusoMsg:'Siamo aperti '+window.podereTesti('it').apertura+': scegli date in questo periodo.',
  minNottiMsg:n=>`In questo periodo il soggiorno minimo è di ${n} notti.`,
  galMore:'Mostra altre 11 foto', galLess:'Mostra meno foto', tradotta:'tradotta da Airbnb',
  mappaMostra:"Mostra la mappa", mappaNota:"La mappa è di Google. Se la apri, Google riceve il tuo indirizzo IP e può usare cookie.", mappaPrivacy:"Informativa di Google", privacy:"Privacy e cookie",
  barraPrezzo:p=>`<b>da €<span data-minprice>${p}</span></b>a notte`, barraWa:'Scrivici', barraWaLabel:'Scrivici su WhatsApp'
};
