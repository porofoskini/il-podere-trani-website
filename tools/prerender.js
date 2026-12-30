#!/usr/bin/env node
/*
 * Scrive nell'HTML i contenuti che gli script generano da shared/data.js
 * (prezzi, camere, servizi, voti, recensioni, contatti, mappa, CIN), così li
 * leggono anche anteprime dei link, motori di ricerca e strumenti senza JavaScript.
 * Al caricamento gli script li riscrivono comunque da data.js.
 *
 * Uso, dopo ogni modifica a shared/data.js o a CSS e JS delle pagine:
 *   node tools/prerender.js proposta-h/index.html proposta-h/{en,es,cs}/index.html
 *
 * Il file js/lang/<lingua>.js caricato dalla pagina (foto delle camere, traduzioni
 * window.PODERE_T, dati in un'altra lingua) viene applicato prima di generare.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");

function load(page, dir) {
  const ctx = { window: {} };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, "shared/data.js"), "utf8"), ctx);
  vm.runInContext(fs.readFileSync(path.join(root, "shared/listino.js"), "utf8"), ctx);
  const m = page.match(/<script src="([^"?]*js\/lang\/\w+\.js)/);
  if (!m) throw new Error("manca lo script js/lang/<lingua>.js");
  vm.runInContext(fs.readFileSync(path.join(dir, m[1]), "utf8"), ctx);
  const T0 = ctx.window.PODERE_T || {};
  return { D: ctx.window.PODERE, T0, L: ctx.window.podereTesti(T0.lang || "it") };
}

/* Sostituisce il contenuto dell'elemento che si apre con `open` (tag esatto), contando i tag annidati. */
function setInner(s, open, html) {
  const start = s.indexOf(open);
  if (start < 0) return s;
  if (s.indexOf(open, start + 1) >= 0) throw new Error("tag non unico: " + open);
  const tag = open.match(/^<(\w+)/)[1];
  const re = new RegExp(`<${tag}\\b|</${tag}>`, "g");
  re.lastIndex = start + open.length;
  let depth = 1, m;
  while ((m = re.exec(s))) {
    depth += m[0].startsWith("</") ? -1 : 1;
    if (depth === 0) return s.slice(0, start + open.length) + html + s.slice(m.index);
  }
  throw new Error("tag non chiuso: " + open);
}

function render(file) {
  let s = fs.readFileSync(file, "utf8");
  const { D, T0, L } = load(s, path.dirname(file));
  const T = Object.assign({
    da: "da", aNotte: "a notte", ospiti: "ospiti", vediCal: "Vedi calendario e prezzi",
    su: "su", recensioni: "recensioni",
    suRecAirbnb: (su, n) => `su ${su} · ${n} recensioni su Airbnb`, citano: "Cosa citano gli ospiti",
    citanoNota: "Numero di recensioni che citano il tema", tradotta: "tradotta da Airbnb",
    indirizzo: "Indirizzo", comeArrivare: "Come arrivare →", telefono: "WhatsApp / telefono",
    email: "Email", lang: "it"
  }, T0);
  const min = p => Math.min(p.base, ...p.stagioni.map(x => x.prezzo));
  const q = encodeURIComponent(D.mappaQuery);
  const fmt = n => String(n.toFixed(1)).replace(".", T.dec || ",");

  s = s.replace(/<span data-minprice>[^<]*<\/span>/g, `<span data-minprice>${Math.min(...D.camere.map(c => min(c.prezzi)))}</span>`);
  s = s.replace(/<span data-extrabed>[^<]*<\/span>/g, `<span data-extrabed>${D.lettoAggiunto}</span>`);
  s = s.replace(/<span id="cin">[^<]*<\/span>/, `<span id="cin">CIN ${D.cin}</span>`);

  /* testi legati al listino: apertura, soggiorno minimo, supplementi (shared/listino.js) */
  s = s.replace(/(<span data-listino="(\w+)">)[^<]*<\/span>/g, (_, apri, k) => {
    if (!L[k]) throw new Error(`data-listino sconosciuto: ${k}`);
    return `${apri}${L[k]}</span>`;
  });
  s = setInner(s, '<div class="stamp" aria-hidden="true">', L.timbro);
  /* nella meta description l'apertura è l'ultima frase */
  s = s.replace(/(<meta name="description" content="[^"]*?(?:Aperto|Open|Abierto|Otevřeno) )[^"]*(">)/, (_, a, b) => `${a}${L.apertura}.${b}`);
  const tutti = D.camere.flatMap(c => c.prezzi.stagioni.map(x => x.prezzo));
  s = s.replace(/"priceRange": "[^"]*"/, `"priceRange": "€${Math.min(...tutti)}–€${Math.max(...tutti)}"`);
  /* versione = impronta del file, così il browser non tiene in cache prezzi, stile o script vecchi */
  s = s.replace(/((?:src|href)="([^":?]+\.(?:js|css))\?v=)\w+/g, (_, a, f) =>
    a + crypto.createHash("sha256").update(fs.readFileSync(path.join(path.dirname(file), f))).digest("hex").slice(0, 8));

  s = setInner(s, '<div class="rooms" id="rooms">', D.camere.map(c =>
    `<article class="room" id="room-${c.id}"><div class="room-media"><img class="room-img" src="${D.fotoBase}${c.foto}" alt="${c.nome}" loading="lazy"></div><div class="room-body"><h3>${c.nome}</h3><p class="room-meta">${c.ospiti} ${T.ospiti} · ${c.letti}</p><p>${c.descrizione}</p><p class="room-from">${T.da} <strong>€${min(c.prezzi)}</strong> ${T.aNotte}</p></div></article>`).join(""));

  s = setInner(s, '<ul data-servizi="li">', D.servizi.map(x => `<li><b>${x.t}</b>${x.d}</li>`).join(""));

  s = setInner(s, '<div class="ratings">', D.voti.map(v =>
    `<a class="rating" href="${v.url}" target="_blank" rel="noopener"><span class="rating-seal">${v.voto}</span><span><b>${v.piattaforma}</b><span class="rating-sub">${T.su} ${v.su} · ${v.recensioni} ${T.recensioni}</span></span></a>`).join("") +
    `<span class="ratings-note">${L.notaVoti}</span>`);

  const o = D.ospiti, maxT = Math.max(...o.temi.map(t => t.c));
  s = setInner(s, '<div class="osp" id="ospiti-box">',
    `<div class="osp-score"><strong>${o.voto}</strong><span>${T.suRecAirbnb(o.su, o.recensioni)}</span></div>` +
    `<div class="osp-cat">${o.categorie.map(c => `<div><span>${c.n}</span><i style="--w:${(c.v / 5 * 100).toFixed(0)}%"></i><b>${fmt(c.v)}</b></div>`).join("")}</div>` +
    `<div class="osp-temi"><h3>${T.citano}</h3>${o.temi.map(t => `<div><span>${t.n}</span><i style="--w:${(t.c / maxT * 100).toFixed(0)}%"></i><b>${t.c}</b></div>`).join("")}<small>${T.citanoNota}</small></div>`);

  s = setInner(s, '<div class="quotes" id="quotes">', (o.citazioni || []).map(c =>
    `<figure><div class="stars" role="img" aria-label="${c.voto}/5">${"★".repeat(c.voto)}</div><blockquote>${c.testo}</blockquote><figcaption><b>${c.nome}</b><span>Airbnb · ${c.quando}${c.tradotta ? " · " + T.tradotta : ""}</span></figcaption></figure>`).join(""));

  s = setInner(s, '<div class="where-info contact-list">',
    `<div><b>${T.telefono}</b><a href="tel:${D.telefono.replace(/\s/g, "")}">${D.telefono}</a></div><div><b>${T.email}</b><a href="mailto:${D.email}">${D.email}</a></div><div><b>${T.indirizzo}</b>${D.indirizzo}</div>`);

  s = setInner(s, '<div class="where" id="dove-box">',
    `<div class="where-map where-ask"><p>${T.mappaNota} <span class="where-links"><a href="https://policies.google.com/privacy?hl=${T.lang}" target="_blank" rel="noopener">${T.mappaPrivacy}</a> <a href="privacy/">${T.privacy}</a></span></p><button type="button" class="where-show">${T.mappaMostra}</button></div>` +
    `<div class="where-info"><div><b>${T.indirizzo}</b>${D.indirizzo}<br><a class="where-route" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">${T.comeArrivare}</a></div>${D.arrivo.map(a => `<div><b>${a.titolo}</b>${a.testo}</div>`).join("")}</div>`);

  fs.writeFileSync(file, s);
  console.log("ok", path.relative(root, file));
}

const files = process.argv.slice(2);
if (!files.length) { console.error("Uso: node tools/prerender.js <pagina.html> [...]"); process.exit(1); }
files.forEach(f => render(path.resolve(f)));
