/* Servizi (da data.js) e riquadro recensioni Airbnb. */
(function () {
  const D = window.PODERE;
  const T = Object.assign({ suRecAirbnb: (su, n) => `su ${su} · ${n} recensioni su Airbnb`, citano: "Cosa citano gli ospiti", citanoNota: "Numero di recensioni che citano il tema" }, window.PODERE_T || {});
  document.querySelectorAll("[data-servizi]").forEach(el => {
    const tag = el.dataset.servizi;
    el.innerHTML = D.servizi.map(x =>
      tag === "li" ? `<li><b>${x.t}</b>${x.d}</li>` :
      tag === "div" ? `<div><b>${x.t}</b>${x.d}</div>` :
      `<span title="${x.d}">${x.t}</span>`).join("");
  });
  const box = document.getElementById("ospiti-box");
  if (box) {
    const o = D.ospiti, max = Math.max(...o.temi.map(t => t.c));
    box.innerHTML = `
      <div class="osp-score"><strong>${o.voto}</strong><span>${T.suRecAirbnb(o.su, o.recensioni)}</span></div>
      <div class="osp-cat">${o.categorie.map(c => `<div><span>${c.n}</span><i style="--w:${(c.v / 5 * 100).toFixed(0)}%"></i><b>${String(c.v.toFixed(1)).replace(".", T.dec || ",")}</b></div>`).join("")}</div>
      <div class="osp-temi"><h3>${T.citano}</h3>${o.temi.map(t => `<div><span>${t.n}</span><i style="--w:${(t.c / max * 100).toFixed(0)}%"></i><b>${t.c}</b></div>`).join("")}<small>${T.citanoNota}</small></div>`;
  }
})();
