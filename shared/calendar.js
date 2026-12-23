/* Calendario prezzi per camera + render card camere. Nessuna dipendenza. */
(function () {
  /* Testi: italiano di default; una pagina può tradurli con window.PODERE_T (es. pagina inglese). */
  const T = Object.assign({
    mesi: ["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"],
    gg: ["Lun","Mar","Mer","Gio","Ven","Sab","Dom"],
    mesePrec: "Mese precedente", meseSucc: "Mese successivo", occupato: "Occupato", chiuso: "Chiuso",
    legenda: '<span class="dot free"></span>Disponibile <span class="dot busy"></span>Occupato o chiuso (×) · prezzo a notte · aperti ' + window.podereTesti("it").apertura,
    ospiti: "ospiti", da: "da", aNotte: "a notte", vediCal: "Vedi calendario e prezzi", nascondiCal: "Nascondi calendario",
    fotoPrec: "Foto precedente", fotoSucc: "Foto successiva"
  }, window.PODERE_T || {});
  const MESI = T.mesi, GG = T.gg;
  const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

  /* Periodo di apertura da data.js (apertura: { dal: "MM-GG", al: "MM-GG" }). */
  const AP = (window.PODERE && window.PODERE.apertura) || { dal: "01-01", al: "12-31" };
  const aperto = data => data.slice(5) >= AP.dal && data.slice(5) <= AP.al;
  window.podereAperto = aperto;
  /* Primo giorno aperto a partire da una data ISO. */
  window.poderePrimoAperto = function (data) {
    const y = +data.slice(0, 4);
    if (data.slice(5) < AP.dal) return `${y}-${AP.dal}`;
    if (data.slice(5) > AP.al) return `${y + 1}-${AP.dal}`;
    return data;
  };

  /* Soggiorno minimo in notti per la data di arrivo ISO (da data.js: minimoSoggiorno / minSoggiornoPeriodi). */
  window.podereMinNotti = function (data) {
    const D = window.PODERE || {};
    const base = D.minimoSoggiorno || 2;
    const per = D.minSoggiornoPeriodi || [];
    for (const s of per) {
      const k = s.dal.length === 5 ? data.slice(5) : data;
      if (k >= s.dal && k <= s.al) return s.notti;
    }
    return base;
  };

  function prezzoGiorno(p, data, dow) {
    if (!aperto(data) || p.occupate.includes(data)) return null;
    if (p.speciali && p.speciali[data] != null) return p.speciali[data];
    let v = p.base;
    for (const s of p.stagioni) {
      const k = s.dal.length === 5 ? data.slice(5) : data;
      if (k >= s.dal && k <= s.al) v = s.prezzo;
    }
    if (p.weekend && (dow === 4 || dow === 5)) v += p.weekend;
    return v;
  }

  function calendario(el, camera) {
    const now = new Date();
    const oggiIso = iso(now.getFullYear(), now.getMonth(), now.getDate());
    const primo0 = window.poderePrimoAperto(oggiIso);
    const oggi = new Date(+primo0.slice(0, 4), +primo0.slice(5, 7) - 1, 1); /* si parte dal primo mese aperto */
    const stato = { y: oggi.getFullYear(), m: oggi.getMonth() };
    const limite = 18; // mesi navigabili
    let offset = 0;
    el.classList.add("cal");
    function draw() {
      const y = stato.y, m = stato.m;
      const primo = new Date(y, m, 1);
      const start = (primo.getDay() + 6) % 7;
      const giorni = new Date(y, m + 1, 0).getDate();
      let h = `<div class="cal-head"><button type="button" class="cal-nav" data-d="-1" aria-label="${T.mesePrec}" ${offset === 0 ? "disabled" : ""}>‹</button>
        <strong>${MESI[m]} ${y}</strong>
        <button type="button" class="cal-nav" data-d="1" aria-label="${T.meseSucc}" ${offset >= limite ? "disabled" : ""}>›</button></div>
        <div class="cal-grid">${GG.map(g => `<span class="cal-dow">${g}</span>`).join("")}`;
      for (let i = 0; i < start; i++) h += `<span class="cal-cell empty"></span>`;
      for (let d = 1; d <= giorni; d++) {
        const data = iso(y, m, d);
        const dow = (new Date(y, m, d).getDay() + 6) % 7;
        const passato = data < oggiIso;
        const pr = passato ? null : prezzoGiorno(camera.prezzi, data, dow);
        const cls = passato ? "past" : pr === null ? "busy" : "free";
        const motivo = aperto(data) ? T.occupato : T.chiuso;
        h += `<span class="cal-cell ${cls}"${cls === "busy" ? ` title="${motivo}" aria-label="${d} ${MESI[m]}: ${motivo}"` : ""}><i>${d}</i><b>${pr === null ? (passato ? "" : "×") : "€" + pr}</b></span>`;
      }
      h += `</div><p class="cal-legend">${T.legenda}</p>`;
      el.innerHTML = h;
      el.querySelectorAll(".cal-nav").forEach(b => b.onclick = () => {
        const d = +b.dataset.d; offset += d;
        const nd = new Date(oggi.getFullYear(), oggi.getMonth() + offset, 1);
        stato.y = nd.getFullYear(); stato.m = nd.getMonth(); draw();
      });
    }
    draw();
  }

  function minPrezzo(p) {
    return Math.min(p.base, ...p.stagioni.map(s => s.prezzo));
  }

  /* Renderizza le card camere nel contenitore. */
  window.renderCamere = function (container) {
    const D = window.PODERE;
    container.innerHTML = D.camere.map(c => {
      const imgs = (c.fotoList && c.fotoList.length ? c.fotoList : [c.foto]).map(f => D.fotoBase + f);
      const multi = imgs.length > 1;
      const json = JSON.stringify(imgs).replace(/"/g, "&quot;");
      return `
      <article class="room" id="room-${c.id}">
        <div class="room-media">
          <img class="room-img" src="${imgs[0]}" alt="${c.nome}" loading="lazy" data-photos="${json}" data-index="0">
          ${multi ? `<button type="button" class="rm-nav rm-prev" aria-label="${T.fotoPrec}">‹</button>
          <button type="button" class="rm-nav rm-next" aria-label="${T.fotoSucc}">›</button>
          <span class="rm-count" aria-live="polite">1 / ${imgs.length}</span>` : ""}
        </div>
        <div class="room-body">
          <h3>${c.nome}</h3>
          <p class="room-meta">${c.ospiti} ${T.ospiti} · ${c.letti}</p>
          <p>${c.descrizione}</p>
          <p class="room-from">${T.da} <strong>€${minPrezzo(c.prezzi)}</strong> ${T.aNotte}</p>
          <button type="button" class="room-toggle" aria-expanded="false">${T.vediCal}</button>
          <div class="room-cal" hidden></div>
        </div>
      </article>`;
    }).join("");
    container.querySelectorAll(".room").forEach((art, i) => {
      const btn = art.querySelector(".room-toggle"), box = art.querySelector(".room-cal");
      btn.onclick = () => {
        const open = box.hidden;
        box.hidden = !open;
        btn.setAttribute("aria-expanded", open);
        btn.textContent = open ? T.nascondiCal : T.vediCal;
        if (open && !box.dataset.ready) { calendario(box, D.camere[i]); box.dataset.ready = 1; }
      };
      const media = art.querySelector(".room-media"), img = art.querySelector(".room-img"), cnt = art.querySelector(".rm-count");
      const imgs = JSON.parse(img.dataset.photos || "[]");
      if (imgs.length > 1) {
        let idx = 0, sx = null, sy = 0;
        const setImg = n => {
          idx = (n + imgs.length) % imgs.length;
          img.src = imgs[idx];
          img.dataset.index = idx;
          if (cnt) cnt.textContent = `${idx + 1} / ${imgs.length}`;
        };
        art.querySelector(".rm-prev").onclick = e => { e.stopPropagation(); setImg(idx - 1); };
        art.querySelector(".rm-next").onclick = e => { e.stopPropagation(); setImg(idx + 1); };
        media.addEventListener("pointerdown", e => { if (!e.target.closest("button")) { sx = e.clientX; sy = e.clientY; } });
        media.addEventListener("pointerup", e => {
          if (sx === null) return;
          const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
            media.dataset.swiped = "1";
            setImg(idx + (dx < 0 ? 1 : -1));
            setTimeout(() => { delete media.dataset.swiped; }, 50);
          }
        });
        media.addEventListener("pointercancel", () => { sx = null; });
      }
    });
  };
})();
