/* Riempie #dove-box (mappa + info) e le righe contatto .contact-list. */
(function () {
  const D = window.PODERE;
  const T = Object.assign({ mappa: "Mappa", indirizzo: "Indirizzo", comeArrivare: "Come arrivare →", telefono: "WhatsApp / telefono", email: "Email", lang: "it" }, window.PODERE_T || {});
  const q = encodeURIComponent(D.mappaQuery);
  const box = document.getElementById("dove-box");
  if (box) {
    box.innerHTML = `
      <iframe class="where-map" title="${T.mappa}: ${D.nome}, Trani" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${q}&hl=${T.lang}&z=14&output=embed"></iframe>
      <div class="where-info">
        <div><b>${T.indirizzo}</b>${D.indirizzo}<br>
          <a class="where-route" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">${T.comeArrivare}</a></div>
        ${D.arrivo.map(a => `<div><b>${a.titolo}</b>${a.testo}</div>`).join("")}
      </div>`;
  }
  document.querySelectorAll(".contact-list").forEach(el => {
    el.innerHTML = `
      <div><b>${T.telefono}</b><a href="tel:${D.telefono.replace(/\s/g, "")}">${D.telefono}</a></div>
      <div><b>${T.email}</b><a href="mailto:${D.email}">${D.email}</a></div>
      <div><b>${T.indirizzo}</b>${D.indirizzo}</div>`;
  });
})();
