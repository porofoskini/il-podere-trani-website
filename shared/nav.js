/* Hamburger mobile, header pieno dopo l'hero, lightbox foto, nasconde WhatsApp fisso sui contatti. */
(function () {
  const T = Object.assign({ apriMenu: "Apri il menu", chiudiMenu: "Chiudi il menu", chiudi: "Chiudi", fotoPrec: "Foto precedente", fotoSucc: "Foto successiva" }, window.PODERE_T || {});
  const header = document.querySelector("header");
  const nav = header && header.querySelector("nav");
  if (nav) {
    nav.id = nav.id || "site-nav";
    const b = document.createElement("button");
    b.type = "button"; b.className = "nav-toggle";
    b.setAttribute("aria-label", T.apriMenu); b.setAttribute("aria-controls", nav.id); b.setAttribute("aria-expanded", "false");
    b.innerHTML = "<span></span><span></span><span></span>";
    header.appendChild(b);
    const set = open => { header.classList.toggle("open", open); b.setAttribute("aria-expanded", open); b.setAttribute("aria-label", open ? T.chiudiMenu : T.apriMenu); };
    b.onclick = () => set(!header.classList.contains("open"));
    nav.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
    const hero = document.querySelector(".hero");
    const upd = () => header.classList.toggle("solid", scrollY > (hero ? hero.offsetHeight - 90 : 40));
    addEventListener("scroll", upd, { passive: true }); upd();
  }

  /* selettore lingua a tendina */
  const lb = document.querySelector(".lang-btn"), ll = lb && document.getElementById(lb.getAttribute("aria-controls"));
  if (lb && ll) {
    const setL = open => { ll.hidden = !open; lb.setAttribute("aria-expanded", open); };
    lb.onclick = e => { e.stopPropagation(); setL(ll.hidden); if (!ll.hidden) ll.querySelector("a").focus(); };
    document.addEventListener("click", e => { if (!e.target.closest(".lang-sw")) setL(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !ll.hidden) { setL(false); lb.focus(); } });
  }

  const sel = ".gal img,.mosaic img,.gal6 img,.photos img,.room-img,.split img,.about img";
  const open = src => {
    const media = src.closest(".room-media");
    if (media && media.dataset.swiped) return;
    let items = [{ src: src.src, alt: src.alt }], idx = 0;
    if (src.dataset.photos) {
      const list = JSON.parse(src.dataset.photos);
      if (list.length) {
        items = list.map(u => ({ src: u, alt: src.alt }));
        idx = +(src.dataset.index || 0);
      }
    } else if (src.closest(".gal,.mosaic")) {
      const imgs = [...src.closest(".gal,.mosaic").querySelectorAll("img:not([hidden])")];
      if (imgs.length > 1) {
        items = imgs.map(im => ({ src: im.src, alt: im.alt }));
        idx = Math.max(0, imgs.indexOf(src));
      }
    }
    const multi = items.length > 1;
    const lb = document.createElement("div"); lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = `<img src="${items[idx].src}" alt="${items[idx].alt}">` +
      (multi ? `<button type="button" class="lb-nav lb-prev" aria-label="${T.fotoPrec}">‹</button><button type="button" class="lb-nav lb-next" aria-label="${T.fotoSucc}">›</button><span class="lb-count">${idx + 1} / ${items.length}</span>` : "") +
      `<button type="button" class="lb-close" aria-label="${T.chiudi}">×</button>`;
    const imgEl = lb.querySelector("img"), cntEl = lb.querySelector(".lb-count");
    const go = n => {
      idx = (n + items.length) % items.length;
      imgEl.src = items[idx].src; imgEl.alt = items[idx].alt;
      if (cntEl) cntEl.textContent = `${idx + 1} / ${items.length}`;
    };
    const close = () => { lb.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = e => {
      if (e.key === "Escape") close();
      else if (multi && e.key === "ArrowLeft") go(idx - 1);
      else if (multi && e.key === "ArrowRight") go(idx + 1);
    };
    if (multi) {
      lb.querySelector(".lb-prev").onclick = e => { e.stopPropagation(); go(idx - 1); };
      lb.querySelector(".lb-next").onclick = e => { e.stopPropagation(); go(idx + 1); };
      let sx = null, sy = 0;
      lb.addEventListener("pointerdown", e => { if (!e.target.closest("button")) { sx = e.clientX; sy = e.clientY; } });
      lb.addEventListener("pointerup", e => {
        if (sx === null) return;
        const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
      });
    }
    lb.onclick = e => { if (e.target === lb || e.target.closest(".lb-close")) close(); };
    imgEl.onclick = e => e.stopPropagation();
    document.addEventListener("keydown", onKey);
    document.body.appendChild(lb);
    lb.querySelector(".lb-close").focus();
  };
  document.querySelectorAll(sel).forEach(i => { i.classList.add("zoomable"); i.onclick = () => open(i); });

  const wa = document.querySelector(".wa-float"), cont = document.getElementById("contatti");
  if (wa && cont && "IntersectionObserver" in window)
    new IntersectionObserver(([e]) => { wa.style.display = e.isIntersecting ? "none" : ""; }, { threshold: .25 }).observe(cont);
})();
