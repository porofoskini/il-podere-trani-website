/* Riempie #dove-box (mappa + info) e le righe contatto .contact-list.
   La mappa di Google si carica solo quando il visitatore preme il pulsante. */
(function () {
  const D = window.PODERE;
  const T = Object.assign({ mappa: "Mappa", indirizzo: "Indirizzo", comeArrivare: "Come arrivare →", telefono: "WhatsApp / telefono", email: "Email", lang: "it", mappaMostra: "Mostra la mappa", mappaNota: "La mappa è di Google. Se la apri, Google riceve il tuo indirizzo IP e può usare cookie.", mappaPrivacy: "Informativa di Google", privacy: "Privacy e cookie" }, window.PODERE_T || {});
  const q = encodeURIComponent(D.mappaQuery);
  const box = document.getElementById("dove-box");
  if (box) {
    box.innerHTML = `
      <div class="where-map where-ask"><p>${T.mappaNota} <span class="where-links"><a href="https://policies.google.com/privacy?hl=${T.lang}" target="_blank" rel="noopener">${T.mappaPrivacy}</a> <a href="privacy/">${T.privacy}</a></span></p>
        <button type="button" class="where-show">${T.mappaMostra}</button></div>
      <div class="where-info">
        <div><b>${T.indirizzo}</b>${D.indirizzo}<br>
          <a class="where-route" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">${T.comeArrivare}</a></div>
        ${D.arrivo.map(a => `<div><b>${a.titolo}</b>${a.testo}</div>`).join("")}
      </div>`;
    box.querySelector(".where-show").onclick = () => {
      const f = document.createElement("iframe");
      f.className = "where-map";
      f.title = `${T.mappa}: ${D.nome}, Trani`;
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.src = `https://maps.google.com/maps?q=${q}&hl=${T.lang}&z=14&output=embed`;
      box.querySelector(".where-ask").replaceWith(f);
      f.focus();
    };
  }
  document.querySelectorAll(".contact-list").forEach(el => {
    el.innerHTML = `
      <div><b>${T.telefono}</b><a href="tel:${D.telefono.replace(/\s/g, "")}">${D.telefono}</a></div>
      <div><b>${T.email}</b><a href="mailto:${D.email}">${D.email}</a></div>
      <div><b>${T.indirizzo}</b>${D.indirizzo}</div>`;
  });
})();
