/* Hamburger mobile, header pieno dopo l'hero, lightbox foto, nasconde WhatsApp fisso sui contatti. */
(function () {
  const T = Object.assign({ apriMenu: "Apri il menu", chiudiMenu: "Chiudi il menu", chiudi: "Chiudi" }, window.PODERE_T || {});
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

  const sel = ".gal img,.gal6 img,.photos img,.room-img,.split img,.about img";
  const open = src => {
    const lb = document.createElement("div"); lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
    lb.innerHTML = `<img src="${src.src}" alt="${src.alt}"><button type="button" aria-label="${T.chiudi}">×</button>`;
    const close = () => { lb.remove(); document.removeEventListener("keydown", esc); };
    const esc = e => { if (e.key === "Escape") close(); };
    lb.onclick = close; document.addEventListener("keydown", esc); document.body.appendChild(lb); lb.querySelector("button").focus();
  };
  document.querySelectorAll(sel).forEach(i => { i.classList.add("zoomable"); i.onclick = () => open(i); });

  const wa = document.querySelector(".wa-float"), cont = document.getElementById("contatti");
  if (wa && cont && "IntersectionObserver" in window)
    new IntersectionObserver(([e]) => { wa.style.display = e.isIntersecting ? "none" : ""; }, { threshold: .25 }).observe(cont);
})();
