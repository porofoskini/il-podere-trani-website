/* Prove del sync del listino: node --test tools/test-sync.js */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { interpreta, applica, ROOM_IDS } = require("./sync-from-sheet.js");

const foglio = () => ({
  prezzi: [["dal", "al", ...ROOM_IDS], ["28/04", "30/06", "70", "71", "72", "95", "85", "€ 100"], ["01/07", "31/10", "80", "81", "82", "105", "95", "110,00"]],
  minStay: [["dal", "al", "notti"], ["28/04", "31/10", "2"]],
  occupate: [["camera", "dal", "al"], ["matrimoniale", "30/07/2027", "02/08/2027"], ["tutte", "10/05/2027"]],
  impostazioni: [["voce", "valore"], ["apertura_dal", "28/04"], ["apertura_al", "31/10"], ["letto_aggiunto", "15"], ["aria_condizionata", "10"]]
});
const errori = cambia => {
  const f = foglio(); cambia(f);
  try { interpreta(f); } catch (e) { return (e.errori || [e.message]).join("\n"); }
  return "";
};

test("foglio valido: prezzi per camera, periodi occupati, scrittura in data.js", () => {
  const src = fs.readFileSync(path.join(__dirname, "../shared/data.js"), "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(applica(src, interpreta(foglio())), ctx);
  const D = ctx.window.PODERE, cam = id => D.camere.find(c => c.id === id).prezzi;
  assert.equal(cam("matrimoniale").stagioni[0].prezzo, 71);
  assert.equal(cam("quadrupla").stagioni[1].prezzo, 110);
  assert.equal(cam("matrimoniale").occupate.join(), "2027-05-10,2027-07-30,2027-07-31,2027-08-01,2027-08-02");
  assert.equal(cam("quadrupla").occupate.join(), "2027-05-10");
});
test("l'ordine delle colonne non conta", () => {
  const f = foglio(); f.prezzi = f.prezzi.map(r => [...r].reverse());
  assert.deepEqual(interpreta(f), interpreta(foglio()));
});
test("righe vuote ignorate", () => assert.equal(errori(f => f.prezzi.push([], ["", " "])), ""));
test("data col trattino", () => assert.match(errori(f => { f.prezzi[1][0] = "28-04"; }), /"Prezzi", riga 2, colonna "dal".*GG\/MM/));
test("data inesistente", () => assert.match(errori(f => { f.prezzi[1][1] = "31/06"; }), /riga 2, colonna "al"/));
test("prezzo mancante", () => assert.match(errori(f => { f.prezzi[2].pop(); }), /riga 3, colonna "quadrupla"/));
test("prezzo assurdo", () => assert.match(errori(f => { f.prezzi[2][2] = "1.000"; }), /riga 3, colonna "doppia-singoli"/));
test("buco all'inizio, in mezzo e alla fine", () => {
  assert.match(errori(f => { f.prezzi[1][0] = "29/04"; }), /nessuna fascia per il 28\/04/);
  assert.match(errori(f => { f.prezzi[2][0] = "05/07"; }), /nessuna fascia dal 01\/07 al 04\/07/);
  assert.match(errori(f => { f.minStay[1][1] = "15/10"; }), /"Soggiorno minimo": nessuna fascia dal 16\/10 al 31\/10/);
});
test("fasce sovrapposte", () => assert.match(errori(f => { f.prezzi[2][0] = "30/06"; }), /righe 2 e 3: fasce sovrapposte/));
test("colonna, voce o camera sbagliata", () => {
  assert.match(errori(f => { f.prezzi[0][2] = "doppia"; }), /mancano le colonne doppia-singoli/);
  assert.match(errori(f => { f.impostazioni.pop(); }), /manca la voce "aria_condizionata"/);
  assert.match(errori(f => { f.occupate[1][0] = "suite"; }), /camera "suite" sconosciuta/);
});
test("il vecchio foglio viene rifiutato, non letto male", () => assert.match(errori(f => {
  f.prezzi = [["dal", "al", "senza_terrazzo", "con_terrazzo"], ["28/04", "31/10", "70", "80"]];
}), /mancano le colonne/));
test("tutti gli errori insieme", () => assert.equal(errori(f => { f.prezzi[1][0] = "x"; f.prezzi[2][3] = "y"; f.minStay[1][2] = "0"; }).split("\n").length, 3));
