#!/usr/bin/env node
/*
 * Genera il sito in _site/: una pagina e una privacy per ogni lingua, a partire da
 *   proposta-h/template.html, proposta-h/privacy.template.html   struttura, uguale per tutte le lingue
 *   proposta-h/lang/<lingua>.json                                testi
 *   shared/data.js                                               prezzi, date, voti (dal Google Sheet)
 *
 * Uso:       node tools/build.js
 * Anteprima: python3 -m http.server -d _site   poi  http://localhost:8000/proposta-h/
 *
 * Nei template: {{sezione.chiave}} = testo del JSON; {{#elenco}} … {{/elenco}} = blocco ripetuto,
 * con {{.campo}} per ogni voce. Nei JSON: {prezzoMinimo}, {apertura}, {aria} ecc. = valori del listino.
 * La generazione si ferma se una lingua ha chiavi mancanti o in più, o se una chiave non esiste.
 *
 * Nuova lingua: aggiungerla a LINGUE, creare lang/<lingua>.json e bandiere/<lingua>.svg, aggiornare sitemap.xml.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const LINGUE = ["it", "en", "es", "cs"]; // la prima sta in /proposta-h/, le altre in /proposta-h/<lingua>/
const SITO = "https://www.ilpoderetrani.com/";
const CARTELLA = "proposta-h/";
const COPIA = ["index.html", "CNAME", "robots.txt", "sitemap.xml", ".nojekyll", "shared", "proposta-h/css", "proposta-h/js"];

const root = path.resolve(__dirname, "..");
const leggi = f => fs.readFileSync(path.join(root, f), "utf8");

/* ---------- lingue ---------- */
const eForme = v => v && typeof v === "object" && "other" in v; // forme plurali: cambiano da lingua a lingua

function controlla(rif, x, lingua, dove = "") {
  const err = [];
  const tipo = v => Array.isArray(v) ? "elenco" : typeof v;
  if (tipo(rif) !== tipo(x)) return [`${lingua}.json: "${dove}" dovrebbe essere ${tipo(rif)}`];
  if (eForme(rif)) {
    /* "many" serve solo per milioni e decimali */
    new Intl.PluralRules(lingua).resolvedOptions().pluralCategories.filter(c => c !== "many" && !(c in x))
      .forEach(c => err.push(`${lingua}.json: manca la forma plurale "${dove}.${c}"`));
  } else if (Array.isArray(rif)) {
    if (rif.length !== x.length) err.push(`${lingua}.json: "${dove}" ha ${x.length} voci invece di ${rif.length}`);
    else rif.forEach((v, i) => err.push(...controlla(v, x[i], lingua, `${dove}[${i}]`)));
  } else if (rif && typeof rif === "object") {
    for (const k of new Set([...Object.keys(rif), ...Object.keys(x)])) {
      const p = dove ? `${dove}.${k}` : k;
      if (!(k in x)) err.push(`${lingua}.json: manca "${p}"`);
      else if (!(k in rif)) err.push(`${lingua}.json: "${p}" non c'è in ${LINGUE[0]}.json`);
      else err.push(...controlla(rif[k], x[k], lingua, p));
    }
  } else if (typeof x === "string" && !x.trim() && rif.trim()) err.push(`${lingua}.json: "${dove}" è vuoto`);
  return err;
}

function leggiLingue() {
  const lingue = LINGUE.map(l => {
    try { return JSON.parse(leggi(`${CARTELLA}lang/${l}.json`)); }
    catch (e) { throw new Error(`${l}.json: ${e.message}`); }
  });
  const err = lingue.flatMap((x, i) => controlla(lingue[0], x, LINGUE[i]));
  if (err.length) throw new Error("Traduzioni da sistemare:\n" + err.join("\n"));
  return lingue;
}

/* ---------- template ---------- */
const cerca = (o, chiave) => chiave.split(".").reduce((x, k) => x == null ? undefined : x[k], o);

function riempi(tpl, dati, testo) {
  const valore = (o, k) => {
    const v = cerca(o, k);
    if (typeof v !== "string") throw new Error(`Chiave {{${k}}} assente o non testuale`);
    return testo(v);
  };
  return tpl
    .replace(/\{\{#([\w.-]+)\}\}\n([\s\S]*?)\{\{\/\1\}\}\n/g, (_, k, blocco) => {
      const voci = cerca(dati, k);
      if (!Array.isArray(voci)) throw new Error(`{{#${k}}} non è un elenco`);
      return voci.map(v => blocco.replace(/\{\{\.([\w-]+)\}\}/g, (_, c) => valore(v, c))).join("");
    })
    .replace(/\{\{([\w.-]+)\}\}/g, (_, k) => k.startsWith("blocchi.") ? cerca(dati, k) : valore(dati, k));
}

/* ---------- pagine ---------- */
/* percorso della pagina rispetto alla radice del sito */
const percorso = (lingua, privacy) => CARTELLA + (lingua === LINGUE[0] ? "" : lingua + "/") + (privacy ? "privacy/" : "");
const verso = (da, a) => (path.posix.relative(da, a) || ".") + "/";

/* Carica dati e script della lingua come farebbe il browser. */
function carica(lang, scriptLingua) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(leggi("shared/data.js"), ctx);
  vm.runInContext(scriptLingua, ctx);
  vm.runInContext(leggi("shared/lingua.js"), ctx);
  return { D: ctx.window.PODERE, T: ctx.window.PODERE_T, L: ctx.window.podereTesti, fmt: ctx.window.podereFmt };
}

/* Contenuti che gli script riscrivono al caricamento: servono a motori di ricerca, anteprime e a chi non ha JavaScript. */
function blocchi({ D, T, L }) {
  const min = c => Math.min(...c.prezzi.stagioni.map(s => s.prezzo));
  const q = encodeURIComponent(D.mappaQuery);
  return {
    timbro: L.timbro,
    camere: D.camere.map(c =>
      `<article class="room" id="room-${c.id}"><div class="room-media"><img class="room-img" src="${D.fotoBase}${c.foto}" alt="${c.nome}" loading="lazy"></div><div class="room-body"><h3>${c.nome}</h3><p class="room-meta">${c.ospiti} ${T.ospiti} · ${c.letti}</p><p>${c.descrizione}</p><p class="room-from">${T.da} <strong>€${min(c)}</strong> ${T.aNotte}</p></div></article>`).join(""),
    voti: D.voti.map(v =>
      `<a class="rating" href="${v.url}" target="_blank" rel="noopener"><span class="rating-seal">${v.voto}</span><span><b>${v.piattaforma}</b><span class="rating-sub">${T.su} ${v.su} · ${v.recensioni} ${T.recensioni}</span></span></a>`).join("") +
      `<span class="ratings-note">${L.notaVoti}</span>`,
    recensioni: D.recensioni.map(c =>
      `<figure><div class="stars" role="img" aria-label="${c.voto}/5">${"★".repeat(c.voto)}</div><blockquote>${c.testo}</blockquote><figcaption><b>${c.nome}</b><span>Airbnb · ${c.quando}${c.tradotta ? " · " + T.tradotta : ""}</span></figcaption></figure>`).join(""),
    contatti: `<div><b>${T.telefono}</b><a href="tel:${D.telefono.replace(/\s/g, "")}">${D.telefono}</a></div><div><b>${T.email}</b><a href="mailto:${D.email}">${D.email}</a></div><div><b>${T.indirizzo}</b>${D.indirizzo}</div>`,
    dove: `<div class="where-map where-ask"><p>${T.mappaNota} <span class="where-links"><a href="https://policies.google.com/privacy?hl=${T.lang}" target="_blank" rel="noopener">${T.mappaPrivacy}</a> <a href="privacy/">${T.privacy}</a></span></p><button type="button" class="where-show">${T.mappaMostra}</button></div>` +
      `<div class="where-info"><div><b>${T.indirizzo}</b>${D.indirizzo}<br><a class="where-route" href="https://www.google.com/maps/dir/?api=1&destination=${q}" target="_blank" rel="noopener">${T.comeArrivare}</a></div>${D.arrivo.map(a => `<div><b>${a.titolo}</b>${a.testo}</div>`).join("")}</div>`
  };
}

/* Collegamenti fra le lingue: menu a tendina, footer, intestazione della privacy, hreflang. */
function blocchiLingue(J, lingue, privacy) {
  const qui = percorso(J.codice, privacy);
  const href = x => verso(qui, percorso(x.codice, privacy));
  /* gli id dentro gli SVG devono restare unici nella pagina */
  const bandiera = (x, id) => leggi(`${CARTELLA}bandiere/${x.codice}.svg`).trim().replace(/\bID\b/g, id);
  const link = x => `<a href="${href(x)}" hreflang="${x.codice}" lang="${x.codice}">${x.nome}</a>`;
  const alternate = (codice, x) => `<link rel="alternate" hreflang="${codice}" href="${SITO}${percorso(x.codice, privacy)}">`;
  return {
    menuLingue: `<div class="lang-sw"><button type="button" class="lang-btn" aria-expanded="false" aria-controls="lang-list" aria-label="${J.menu.lingua}: ${J.nome}">${bandiera(J, "flag-btn")}<span>${J.codice.toUpperCase()}</span><svg class="caret" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg></button><ul class="lang-list" id="lang-list" hidden>` +
      lingue.map(x => `<li><a href="${href(x)}" hreflang="${x.codice}" lang="${x.codice}"${x === J ? ' aria-current="page"' : ""}>${bandiera(x, "flag-" + x.codice)}${x.nome}</a></li>`).join("") + "</ul></div>",
    lingueFooter: lingue.map(x => `<li>${x === J ? `<span aria-current="true">${x.nome}</span>` : link(x)}</li>`).join(""),
    lingue: lingue.map(x => x === J ? `<b>${x.nome}</b>` : link(x)).join(" · "),
    hreflang: [...lingue.map(x => alternate(x.codice, x)), alternate("x-default", lingue[0])].join("\n")
  };
}

function build(out = path.join(root, "_site")) {
  const lingue = leggiLingue();
  fs.rmSync(out, { recursive: true, force: true });
  for (const f of COPIA) fs.cpSync(path.join(root, f), path.join(out, f), { recursive: true });
  const scrivi = (f, s) => {
    fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
    fs.writeFileSync(path.join(out, f), s);
  };
  /* versione = impronta del file, così il browser non tiene in cache prezzi, stile o script vecchi */
  const versioni = (s, dir) => s.replace(/((?:src|href)="([^":?]+\.(?:js|css)))"/g, (_, a, f) =>
    `${a}?v=${crypto.createHash("sha256").update(fs.readFileSync(path.join(out, dir, f))).digest("hex").slice(0, 8)}"`);

  for (const J of lingue) {
    const l = J.codice, dir = percorso(l, false);
    /* al browser vanno solo i testi che servono agli script */
    const perScript = {
      codice: l, locale: J.locale, separatoreDecimale: J.separatoreDecimale, radice: verso(dir, ""),
      interfaccia: J.interfaccia, listino: J.listino, footer: { privacy: J.footer.privacy },
      camere: { elenco: J.camere.elenco }, trani: { arrivo: J.trani.arrivo }, recensioni: { elenco: J.recensioni.elenco }
    };
    const script = `/* Generato da tools/build.js: modificare proposta-h/lang/${l}.json */\nwindow.PODERE_LINGUA = ${JSON.stringify(perScript)};\n`;
    scrivi(`${CARTELLA}js/lang/${l}.js`, script);

    const c = carica(l, script), { D, L } = c;
    const prezzi = D.camere.flatMap(x => x.prezzi.stagioni.map(s => s.prezzo));
    const valori = {
      ...L, prezzoMinimo: Math.min(...prezzi), lettoAggiunto: D.lettoAggiunto,
      linkEmail: `<a href="mailto:${D.email}">${D.email}</a>`,
      linkTelefono: `<a href="tel:${D.telefono.replace(/\s/g, "")}">${D.telefono}</a>`
    };
    for (const privacy of [false, true]) {
      const pagina = percorso(l, privacy);
      const dati = {
        ...J, url: SITO + pagina, radice: verso(pagina, ""), base: pagina === CARTELLA ? "" : verso(pagina, CARTELLA), cin: D.cin,
        fasciaPrezzi: `€${Math.min(...prezzi)}–€${Math.max(...prezzi)}`,
        blocchi: { ...blocchi(c), ...blocchiLingue(J, lingue, privacy) }
      };
      const html = riempi(leggi(CARTELLA + (privacy ? "privacy.template.html" : "template.html")), dati, s => c.fmt(s, valori));
      scrivi(pagina + "index.html", versioni(html, pagina));
      console.log("ok", pagina);
    }
  }
}

if (require.main === module) {
  try { build(); } catch (e) {
    /* "::error::" mette il messaggio in evidenza nella pagina del run su GitHub */
    const pre = process.env.GITHUB_ACTIONS ? "::error::" : "";
    e.message.split("\n").forEach(m => console.error(pre + m));
    process.exit(1);
  }
}
module.exports = { build, controlla, riempi, LINGUE };
