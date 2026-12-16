#!/usr/bin/env node
/*
 * Sincronizza listino, soggiorno minimo e date occupate da un Google Sheet privato
 * verso shared/data.js, senza dipendenze esterne (Node 20+).
 *
 * Variabili d'ambiente richieste:
 *   GOOGLE_SERVICE_ACCOUNT_JSON  JSON della chiave del Service Account Google
 *   GOOGLE_SHEET_ID              ID del Google Sheet (dalla URL /spreadsheets/d/<ID>/edit)
 *
 * Test locale offline:
 *   node tools/sync-from-sheet.js --from-json <file.json>
 */
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.resolve(__dirname, "..");
const dataFile = path.join(root, "shared/data.js");
const ROOM_IDS = [
  "doppia-singoli",
  "matrimoniale",
  "matrimoniale-ampia",
  "tripla-terrazzo",
  "tripla-giardino",
  "quadrupla"
];

const b64url = buf => Buffer.from(buf).toString("base64url");

async function getAccessToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: sa.client_email,
    scope: "https://www.googleapis.com/auth/spreadsheets.readonly",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600
  }));
  const unsigned = `${header}.${claim}`;
  const sig = crypto.sign("RSA-SHA256", Buffer.from(unsigned), sa.private_key);
  const jwt = `${unsigned}.${b64url(sig)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt
    })
  });
  if (!res.ok) throw new Error(`Auth Google fallita (${res.status}): ${await res.text()}`);
  const json = await res.json();
  return json.access_token;
}

async function fetchRange(sheetId, token, range, optional = false) {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(sheetId)}/values/${encodeURIComponent(range)}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) {
    if (optional && res.status === 400) return [];
    throw new Error(`Lettura range "${range}" fallita (${res.status}): ${await res.text()}`);
  }
  const json = await res.json();
  return json.values || [];
}

function normMmGg(raw) {
  const s = String(raw || "").trim();
  if (/^\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})(?:[\/\-]\d{2,4})?$/);
  if (!m) throw new Error(`Formato data MM-GG o GG/MM non valido: "${s}"`);
  return `${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

function normIsoDate(raw) {
  const s = String(raw || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (!m) throw new Error(`Formato data ISO o GG/MM/AAAA non valido: "${s}"`);
  return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

function normNum(raw) {
  const n = Number(String(raw || "").replace(/[^\d.,-]/g, "").replace(",", "."));
  if (!Number.isFinite(n) || n <= 0) throw new Error(`Numero non valido: "${raw}"`);
  return Math.round(n);
}

function parsePrezzi(rows) {
  return rows
    .filter(r => r && r.length >= 4 && String(r[0]).trim())
    .map(r => ({
      dal: normMmGg(r[0]),
      al: normMmGg(r[1]),
      base: normNum(r[2]),
      terrazzo: normNum(r[3])
    }));
}

function parseMinStay(rows) {
  return rows
    .filter(r => r && r.length >= 3 && String(r[0]).trim())
    .map(r => ({
      dal: normMmGg(r[0]),
      al: normMmGg(r[1]),
      notti: normNum(r[2])
    }));
}

function parseOccupate(rows) {
  const map = {};
  for (const r of rows) {
    if (!r || r.length < 2 || !String(r[0]).trim() || !String(r[1]).trim()) continue;
    const cam = String(r[0]).trim().toLowerCase();
    const dt = normIsoDate(r[1]);
    const targets = (cam === "tutte" || cam === "*") ? ROOM_IDS : [cam];
    for (const id of targets) {
      if (!ROOM_IDS.includes(id)) throw new Error(`ID camera sconosciuto in Occupate: "${cam}"`);
      if (!map[id]) map[id] = [];
      if (!map[id].includes(dt)) map[id].push(dt);
    }
  }
  for (const id of Object.keys(map)) map[id].sort();
  return map;
}

function replaceBlock(src, tag, body) {
  const start = `/* SYNC:${tag}:START */`;
  const end = `/* SYNC:${tag}:END */`;
  const i = src.indexOf(start);
  const j = src.indexOf(end);
  if (i < 0 || j < 0 || j <= i) throw new Error(`Marker ${tag} non trovato in shared/data.js`);
  return src.slice(0, i + start.length) + "\n" + body + "\n  " + src.slice(j);
}

async function main() {
  let prezziRows, minStayRows, occupateRows;
  const idx = process.argv.indexOf("--from-json");
  if (idx >= 0 && process.argv[idx + 1]) {
    const mock = JSON.parse(fs.readFileSync(path.resolve(process.argv[idx + 1]), "utf8"));
    prezziRows = mock.prezzi || [];
    minStayRows = mock.minStay || [];
    occupateRows = mock.occupate || [];
  } else {
    const saRaw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
    const sheetId = process.env.GOOGLE_SHEET_ID;
    if (!saRaw || !sheetId) {
      throw new Error("Imposta GOOGLE_SERVICE_ACCOUNT_JSON e GOOGLE_SHEET_ID");
    }
    const token = await getAccessToken(JSON.parse(saRaw));
    [prezziRows, minStayRows, occupateRows] = await Promise.all([
      fetchRange(sheetId, token, "Prezzi!A2:D100"),
      fetchRange(sheetId, token, "Soggiorno minimo!A2:C100"),
      fetchRange(sheetId, token, "Occupate!A2:B500", true)
    ]);
  }

  const fasce = parsePrezzi(prezziRows);
  const minStay = parseMinStay(minStayRows);
  const occupate = parseOccupate(occupateRows);

  if (!fasce.length) throw new Error("Nessuna riga valida nel foglio Prezzi");
  if (!minStay.length) throw new Error("Nessuna riga valida nel foglio Soggiorno minimo");

  const minBase = Math.min(...fasce.map(f => f.base));
  let src = fs.readFileSync(dataFile, "utf8");

  src = replaceBlock(
    src,
    "MIN_STAY",
    "  minSoggiornoPeriodi: [\n" +
      minStay.map(s => `    { dal: "${s.dal}", al: "${s.al}", notti: ${s.notti} }`).join(",\n") +
      "\n  ],"
  );
  src = replaceBlock(
    src,
    "PRICES",
    "  stagioniBase: [\n" +
      fasce.map(f => `    { dal: "${f.dal}", al: "${f.al}", base: ${f.base}, terrazzo: ${f.terrazzo} }`).join(",\n") +
      "\n  ],"
  );
  src = replaceBlock(
    src,
    "OCCUPATE",
    `  occupatePerCamera: ${JSON.stringify(occupate)},`
  );
  src = src.replace(/prezzoCamera:\s*\d+,/, `prezzoCamera: ${minBase},`);

  fs.writeFileSync(dataFile, src);
  console.log(`ok sync-from-sheet: ${fasce.length} fasce prezzi, ${minStay.length} fasce soggiorno minimo, ${Object.keys(occupate).length} camere con date occupate`);
}

main().catch(err => {
  console.error(err.message || err);
  process.exit(1);
});
