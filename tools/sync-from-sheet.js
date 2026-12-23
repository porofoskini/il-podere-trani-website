#!/usr/bin/env node
/*
 * Porta il listino dal Google Sheet privato a shared/data.js (Node 20+, nessuna dipendenza).
 * Se nel foglio c'è anche un solo errore non scrive nulla ed elenca tutte le righe da correggere.
 *
 * Linguette (intestazioni nella riga 1, l'ordine delle colonne non conta):
 *   Prezzi            dal | al | una colonna per ogni camera (vedi ROOM_IDS)
 *   Soggiorno minimo  dal | al | notti
 *   Occupate          camera | dal | al   (al = ultima notte occupata; vuoto = una sola notte)
 *   Impostazioni      voce | valore       (vedi VOCI)
 *   Voti              piattaforma | annuncio | voto | recensioni   (una riga per annuncio; "annuncio" è solo un promemoria)
 *
 * Variabili d'ambiente: GOOGLE_SERVICE_ACCOUNT_JSON, GOOGLE_SHEET_ID
 * Prova senza Google:   node tools/sync-from-sheet.js --from-json <file.json> [--check]
 *   (--check controlla soltanto, senza scrivere)
 */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const dataFile = path.resolve(__dirname, "../shared/data.js");
const ROOM_IDS = ["doppia-singoli", "matrimoniale", "matrimoniale-ampia", "tripla-terrazzo", "tripla-giardino", "quadrupla"];
const VOCI = ["apertura_dal", "apertura_al", "letto_aggiunto", "aria_condizionata"];
const FOGLI = { prezzi: "Prezzi", minStay: "Soggiorno minimo", occupate: "Occupate", impostazioni: "Impostazioni", voti: "Voti" };
const PIATTAFORME = {
  airbnb: { nome: "Airbnb", su: 5, decimali: 2, url: "https://www.airbnb.it/rooms/7087647" },
  booking: { nome: "Booking.com", su: 10, decimali: 1, url: "https://www.booking.com/hotel/it/il-podere-trani1.it.html" }
};

/* ---------- lettura da Google ---------- */
const b64url = x => Buffer.from(x).toString("base64url");

async function getAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." + b64url(JSON.stringify({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/spreadsheets.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600
  }));
  const jwt = `${unsigned}.${b64url(crypto.sign("RSA-SHA256", Buffer.from(unsigned), sa.private_key))}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt })
  });
  if (!res.ok) throw new Error(`Auth Google fallita (${res.status}): ${await res.text()}`);
  return (await res.json()).access_token;
}

async function fetchTab(sheetId, token, nome) {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(`'${nome}'!A1:Z`)}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Lettura del foglio "${nome}" fallita (${res.status}; 400 = linguetta mancante o nome diverso): ${await res.text()}`);
  return (await res.json()).values || [];
}

/* ---------- celle ---------- */
const testo = v => String(v == null ? "" : v).trim();

function dataValida(y, m, g) {
  const d = new Date(Date.UTC(y, m - 1, g));
  return d.getUTCMonth() === m - 1 && d.getUTCDate() === g;
}

/* GG/MM -> MM-GG. Solo con la barra: col trattino non si distinguono giorno e mese. */
function giornoMese(raw) {
  const m = testo(raw).match(/^(\d{1,2})\/(\d{1,2})$/);
  if (!m || !dataValida(2028, +m[2], +m[1])) throw new Error(`data "${testo(raw)}" non valida: scrivila come GG/MM, es. 28/04`);
  return `${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

/* GG/MM/AAAA (o AAAA-MM-GG) -> AAAA-MM-GG */
function dataIntera(raw) {
  const s = testo(raw);
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) {
    const i = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (i) m = [s, i[3], i[2].padStart(2, "0"), i[1].padStart(2, "0")];
  }
  if (!m || !dataValida(+m[1], +m[2], +m[3])) throw new Error(`data "${s}" non valida: scrivila come GG/MM/AAAA, es. 15/07/2027`);
  return `${m[1]}-${m[2]}-${m[3]}`;
}

function intero(raw, min, max) {
  const m = testo(raw).match(/^€?\s*(\d+)(?:[.,]0{1,2})?\s*€?$/);
  const n = m ? +m[1] : NaN;
  if (!(n >= min && n <= max)) throw new Error(`"${testo(raw)}" non valido: serve un numero intero tra ${min} e ${max}`);
  return n;
}

function decimale(raw, min, max) {
  const s = testo(raw);
  const n = /^\d+(?:[.,]\d{1,2})?$/.test(s) ? +s.replace(",", ".") : NaN;
  if (!(n >= min && n <= max)) throw new Error(`"${s}" non valido: serve un voto tra ${min} e ${max}, es. ${max === 5 ? "4,85" : "9,2"}`);
  return n;
}

/* ---------- righe ---------- */
/* Trasforma una linguetta in oggetti {colonna: valore, riga}, saltando solo le righe del tutto vuote. */
function tabella(rows, foglio, colonne, err) {
  const testa = (rows[0] || []).map(h => testo(h).toLowerCase());
  const mancanti = colonne.filter(c => !testa.includes(c));
  const doppie = colonne.filter(c => testa.indexOf(c) !== testa.lastIndexOf(c));
  if (mancanti.length) err.push(`Foglio "${foglio}", riga 1: mancano le colonne ${mancanti.join(", ")}`);
  if (doppie.length) err.push(`Foglio "${foglio}", riga 1: colonne ripetute ${doppie.join(", ")}`);
  if (mancanti.length || doppie.length) return [];
  return rows.slice(1)
    .map((r, i) => Object.assign({ riga: i + 2 }, Object.fromEntries(colonne.map(c => [c, testo(r[testa.indexOf(c)])]))))
    .filter(r => colonne.some(c => r[c]));
}

/* Legge un campo; se è sbagliato annota foglio, riga e colonna e continua. */
function lettore(foglio, err) {
  return (r, col, fn) => {
    try { return fn(r[col]); }
    catch (e) { err.push(`Foglio "${foglio}", riga ${r.riga}, colonna "${col}": ${e.message}`); return null; }
  };
}

const it = d => d.split("-").reverse().join("/");
function giornoDopo(mmgg) {
  const d = new Date(Date.UTC(2028, +mmgg.slice(0, 2) - 1, +mmgg.slice(3) + 1));
  return d.toISOString().slice(5, 10);
}

/* Le fasce devono coprire tutta l'apertura, senza buchi né sovrapposizioni. */
function controllaCopertura(fasce, apertura, foglio, err) {
  const f = [...fasce].sort((a, b) => a.dal < b.dal ? -1 : a.dal > b.dal ? 1 : 0);
  const buco = (da, a) => err.push(`Foglio "${foglio}": nessuna fascia ${da === a ? "per il " + it(da) : `dal ${it(da)} al ${it(a)}`}`);
  const giornoPrima = d => new Date(Date.UTC(2028, +d.slice(0, 2) - 1, +d.slice(3) - 1)).toISOString().slice(5, 10);
  for (let i = 1; i < f.length; i++) {
    if (f[i].dal <= f[i - 1].al) err.push(`Foglio "${foglio}", righe ${f[i - 1].riga} e ${f[i].riga}: fasce sovrapposte (${it(f[i].dal)})`);
  }
  let atteso = apertura.dal;
  for (const x of f) {
    if (x.al < atteso) continue;
    if (x.dal > apertura.al) break;
    if (x.dal > atteso) buco(atteso, giornoPrima(x.dal));
    if (x.al >= apertura.al) return;
    atteso = giornoDopo(x.al);
  }
  buco(atteso, apertura.al);
}

/* ---------- foglio -> dati ---------- */
function interpreta(sheet) {
  const err = [];

  const imp = {};
  const leggiImp = lettore(FOGLI.impostazioni, err);
  const righeImp = tabella(sheet.impostazioni || [], FOGLI.impostazioni, ["voce", "valore"], err);
  for (const r of righeImp) {
    const voce = r.voce.toLowerCase();
    if (!VOCI.includes(voce)) { err.push(`Foglio "${FOGLI.impostazioni}", riga ${r.riga}: voce "${r.voce}" sconosciuta (ammesse: ${VOCI.join(", ")})`); continue; }
    if (voce in imp) { err.push(`Foglio "${FOGLI.impostazioni}", riga ${r.riga}: voce "${voce}" ripetuta`); continue; }
    imp[voce] = leggiImp(r, "valore", voce.startsWith("apertura") ? giornoMese : v => intero(v, 0, 500));
  }
  if (righeImp.length || !err.length) {
    for (const v of VOCI) if (!(v in imp)) err.push(`Foglio "${FOGLI.impostazioni}": manca la voce "${v}"`);
  }
  let apertura = null;
  if (imp.apertura_dal && imp.apertura_al) {
    if (imp.apertura_dal < imp.apertura_al) apertura = { dal: imp.apertura_dal, al: imp.apertura_al };
    else err.push(`Foglio "${FOGLI.impostazioni}": apertura_dal deve venire prima di apertura_al`);
  }

  const fasce = (rows, foglio, colonne, valori) => {
    const leggi = lettore(foglio, err);
    const prima = err.length;
    const out = tabella(rows || [], foglio, ["dal", "al", ...colonne], err).map(r => {
      const x = { riga: r.riga, dal: leggi(r, "dal", giornoMese), al: leggi(r, "al", giornoMese), ...valori(r, leggi) };
      if (x.dal && x.al && x.dal > x.al) err.push(`Foglio "${foglio}", riga ${r.riga}: "dal" viene dopo "al"`);
      return x;
    });
    if (err.length === prima) {
      if (!out.length) err.push(`Foglio "${foglio}": nessuna riga`);
      else if (apertura) controllaCopertura(out, apertura, foglio, err);
    }
    return out.sort((a, b) => (a.dal || "") < (b.dal || "") ? -1 : 1);
  };
  const listino = fasce(sheet.prezzi, FOGLI.prezzi, ROOM_IDS, (r, leggi) => ({
    prezzi: Object.fromEntries(ROOM_IDS.map(id => [id, leggi(r, id, v => intero(v, 10, 2000))]))
  }));
  const minStay = fasce(sheet.minStay, FOGLI.minStay, ["notti"], (r, leggi) => ({ notti: leggi(r, "notti", v => intero(v, 1, 30)) }));

  const occ = {};
  const leggiOcc = lettore(FOGLI.occupate, err);
  for (const r of tabella(sheet.occupate || [], FOGLI.occupate, ["camera", "dal", "al"], err)) {
    const cam = r.camera.toLowerCase();
    const ids = cam === "tutte" ? ROOM_IDS : [cam];
    if (!ROOM_IDS.includes(ids[0])) err.push(`Foglio "${FOGLI.occupate}", riga ${r.riga}: camera "${r.camera}" sconosciuta (ammesse: ${ROOM_IDS.join(", ")}, tutte)`);
    const dal = leggiOcc(r, "dal", dataIntera);
    const al = r.al ? leggiOcc(r, "al", dataIntera) : dal;
    if (!dal || !al || !ROOM_IDS.includes(ids[0])) continue;
    const notti = (Date.parse(al) - Date.parse(dal)) / 864e5;
    if (notti < 0) { err.push(`Foglio "${FOGLI.occupate}", riga ${r.riga}: "dal" viene dopo "al"`); continue; }
    if (notti > 366) { err.push(`Foglio "${FOGLI.occupate}", riga ${r.riga}: periodo più lungo di un anno, controlla le date`); continue; }
    for (let i = 0; i <= notti; i++) {
      const d = new Date(Date.parse(dal) + i * 864e5).toISOString().slice(0, 10);
      ids.forEach(id => (occ[id] = occ[id] || new Set()).add(d));
    }
  }

  const voti = [];
  const leggiVoti = lettore(FOGLI.voti, err);
  const primaVoti = err.length;
  for (const r of tabella(sheet.voti || [], FOGLI.voti, ["piattaforma", "voto", "recensioni"], err)) {
    const id = r.piattaforma.toLowerCase().replace(/\.com$/, "");
    const p = Object.hasOwn(PIATTAFORME, id) && PIATTAFORME[id];
    if (!p) { err.push(`Foglio "${FOGLI.voti}", riga ${r.riga}: piattaforma "${r.piattaforma}" sconosciuta (ammesse: ${Object.keys(PIATTAFORME).join(", ")})`); continue; }
    voti.push([id, leggiVoti(r, "voto", v => decimale(v, 1, p.su)), leggiVoti(r, "recensioni", v => intero(v, 1, 100000))]);
  }
  if (err.length === primaVoti) {
    for (const id of Object.keys(PIATTAFORME)) if (!voti.some(v => v[0] === id)) err.push(`Foglio "${FOGLI.voti}": manca una riga per ${id}`);
  }

  if (err.length) {
    const e = new Error(`Il foglio ha ${err.length} errori: il sito non è stato modificato.`);
    e.errori = err;
    throw e;
  }
  const occupate = Object.fromEntries(ROOM_IDS.filter(id => occ[id]).map(id => [id, [...occ[id]].sort()]));
  return { apertura, lettoAggiunto: imp.letto_aggiunto, ariaCondizionata: imp.aria_condizionata, listino, minStay, occupate, voti };
}

/* ---------- dati -> shared/data.js ---------- */
function replaceBlock(src, tag, body) {
  const start = `/* SYNC:${tag}:START */`, end = `/* SYNC:${tag}:END */`;
  const i = src.indexOf(start), j = src.indexOf(end);
  if (i < 0 || j <= i) throw new Error(`Marker ${tag} non trovato in shared/data.js`);
  return src.slice(0, i + start.length) + "\n" + body + "\n  " + src.slice(j);
}

/* Voto = media degli annunci pesata sul numero di recensioni. La data cambia solo se nel foglio cambia un voto o un numero. */
function bloccoVoti(src, voti, oggi) {
  const righe = JSON.stringify([...voti].sort((a, b) => JSON.stringify(a) < JSON.stringify(b) ? -1 : 1));
  const prima = (src.match(/votiFoglio: (\[.*\]),/) || [])[1];
  const data = (src.match(/votiAggiornati: "(\d{4}-\d{2})"/) || [])[1];
  const mese = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit" }).format(oggi).slice(0, 7);
  const schede = Object.entries(PIATTAFORME).map(([id, p]) => {
    const r = voti.filter(v => v[0] === id), tot = r.reduce((s, v) => s + v[2], 0);
    /* conti in centesimi interi, così gli arrotondamenti a metà sono esatti */
    const k = 10 ** (2 - p.decimali), centesimi = r.reduce((s, v) => s + Math.round(v[1] * 100) * v[2], 0);
    const media = (Math.round(centesimi / (tot * k)) * k / 100).toFixed(p.decimali).replace(".", ",");
    return `    { piattaforma: "${p.nome}", voto: "${media}", su: ${p.su}, recensioni: ${tot}, annunci: ${r.length}, url: "${p.url}" }`;
  });
  return `  votiAggiornati: "${data && prima === righe ? data : mese}",\n  votiFoglio: ${righe},\n  voti: [\n${schede.join(",\n")}\n  ],`;
}

function applica(src, d, oggi = new Date()) {
  src = replaceBlock(src, "VOTI", bloccoVoti(src, d.voti, oggi));
  src = replaceBlock(src, "APERTURA", `  apertura: { dal: "${d.apertura.dal}", al: "${d.apertura.al}" },`);
  src = replaceBlock(src, "SUPPLEMENTI", `  lettoAggiunto: ${d.lettoAggiunto},\n  ariaCondizionata: ${d.ariaCondizionata},`);
  src = replaceBlock(src, "MIN_STAY", "  minSoggiornoPeriodi: [\n" +
    d.minStay.map(s => `    { dal: "${s.dal}", al: "${s.al}", notti: ${s.notti} }`).join(",\n") + "\n  ],");
  src = replaceBlock(src, "PRICES", "  listino: [\n" +
    d.listino.map(f => `    { dal: "${f.dal}", al: "${f.al}", prezzi: { ${ROOM_IDS.map(id => `"${id}": ${f.prezzi[id]}`).join(", ")} } }`).join(",\n") + "\n  ],");
  return replaceBlock(src, "OCCUPATE", `  occupatePerCamera: ${JSON.stringify(d.occupate)},`);
}

async function main() {
  const idx = process.argv.indexOf("--from-json");
  let sheet;
  if (idx >= 0) {
    sheet = JSON.parse(fs.readFileSync(path.resolve(process.argv[idx + 1] || ""), "utf8"));
  } else {
    const { GOOGLE_SERVICE_ACCOUNT_JSON: sa, GOOGLE_SHEET_ID: id } = process.env;
    if (!sa || !id) throw new Error("Imposta GOOGLE_SERVICE_ACCOUNT_JSON e GOOGLE_SHEET_ID");
    const token = await getAccessToken(JSON.parse(sa));
    const chiavi = Object.keys(FOGLI);
    const righe = await Promise.all(chiavi.map(k => fetchTab(id, token, FOGLI[k])));
    sheet = Object.fromEntries(chiavi.map((k, i) => [k, righe[i]]));
  }
  const d = interpreta(sheet);
  if (!process.argv.includes("--check")) fs.writeFileSync(dataFile, applica(fs.readFileSync(dataFile, "utf8"), d));
  console.log(`ok: ${d.listino.length} fasce prezzi, ${d.minStay.length} fasce soggiorno minimo, ${Object.keys(d.occupate).length} camere con date occupate`);
}

if (require.main === module) {
  main().catch(e => {
    /* "::error::" fa comparire il messaggio in evidenza nella pagina del run su GitHub */
    const pre = process.env.GITHUB_ACTIONS ? "::error::" : "";
    [e.message || String(e), ...(e.errori || [])].forEach(m => console.error(pre + String(m).replace(/\r?\n/g, " ")));
    process.exit(1);
  });
}
module.exports = { interpreta, applica, ROOM_IDS };
