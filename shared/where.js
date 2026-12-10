/* Riempie #dove-box (mappa + info) e le righe contatto .contact-list. */
(function () {
  const D = window.PODERE;
  const q = encodeURIComponent(D.mappaQuery);
  const box = document.getElementById("dove-box");
  if (box) {
    box.innerHTML = `
      <iframe class="where-map" title="Mappa: ${D.nome}, Trani" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${q}&hl=it&z=14&output=embed"></iframe>
      <div class="where-info">
        <div><b>Indirizzo</b>${D.indirizzo}<br>
          <a class="where-route" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">Come arrivare →</a></div>
        ${D.arrivo.map(a => `<div><b>${a.titolo}</b>${a.testo}</div>`).join("")}
      </div>`;
  }
  document.querySelectorAll(".contact-list").forEach(el => {
    el.innerHTML = `
      <div><b>WhatsApp / telefono</b><a href="tel:${D.telefono.replace(/\s/g, "")}">${D.telefono}</a></div>
      <div><b>Email</b><a href="mailto:${D.email}">${D.email}</a></div>
      <div><b>Indirizzo</b>${D.indirizzo}</div>`;
  });
})();
