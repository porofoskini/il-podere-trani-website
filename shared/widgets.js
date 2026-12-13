/* Voti Airbnb/Booking + tasti WhatsApp. Usa window.PODERE (data.js). */
(function () {
  const D = window.PODERE;
  const T = Object.assign({
    su: "su", recensioni: "recensioni", votiAggiornati: "Voti aggiornati a",
    scriviciWa: "Scrivici su WhatsApp", chiediWa: "Chiedi su WhatsApp",
    msgCamera: nome => `Buongiorno, vorrei informazioni sulla ${nome} a Il Podere (date: ...).`
  }, window.PODERE_T || {});
  const ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.8A13 13 0 0 0 16 29c7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.600c-2 0-3.900-.5-5.500-1.500l-.4-.2-4 1.100 1.100-3.900-.3-.4A10.600 10.600 0 1 1 16 26.600zm5.800-7.900c-.3-.2-1.900-.9-2.200-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7.100a8.700 8.700 0 0 1-4.300-3.800c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400s-1.200 1.200-1.200 2.900 1.200 3.300 1.400 3.500 2.400 3.700 5.800 5.100c2.100.9 2.900 1 4 .8.600-.1 1.900-.8 2.200-1.500s.3-1.400.2-1.500-.3-.2-.6-.3z"/></svg>';

  function waUrl(testo) {
    const t = encodeURIComponent(testo || D.messaggioWhatsapp);
    return D.whatsapp ? `https://wa.me/${D.whatsapp}?text=${t}` : `https://wa.me/?text=${t}`;
  }
  window.waUrl = waUrl;

  /* Badge voti dentro ogni elemento .ratings */
  document.querySelectorAll(".ratings").forEach(el => {
    el.innerHTML = D.voti.map(v => `
      <a class="rating" href="${v.url}" target="_blank" rel="noopener">
        <span class="rating-seal">${v.voto}</span>
        <span><b>${v.piattaforma}</b><span class="rating-sub">${T.su} ${v.su} · ${v.recensioni} ${T.recensioni}</span></span>
      </a>`).join("") + `<span class="ratings-note">${T.votiAggiornati} ${D.votiAggiornati}</span>`;
  });

  /* Pulsante flottante */
  const f = document.createElement("a");
  f.className = "wa-float"; f.href = waUrl(); f.target = "_blank"; f.rel = "noopener";
  f.setAttribute("aria-label", T.scriviciWa);
  f.innerHTML = ICON + `<span>${T.scriviciWa}</span>`;
  document.body.appendChild(f);

  /* Pulsanti inline: <a class="wa-btn" data-wa> */
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waUrl(a.dataset.wa || ""); a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = ICON + T.scriviciWa;
  });

  /* Pulsante per camera, aggiunto dopo che le card sono renderizzate */
  document.querySelectorAll(".room").forEach(art => {
    const c = D.camere.find(x => art.id === "room-" + x.id);
    const btn = art.querySelector(".room-toggle");
    if (!c || !btn) return;
    const a = document.createElement("a");
    a.className = "wa-btn room-wa"; a.target = "_blank"; a.rel = "noopener";
    a.href = waUrl(T.msgCamera(c.nome));
    a.innerHTML = ICON + T.chiediWa;
    btn.after(a);
  });
})();
