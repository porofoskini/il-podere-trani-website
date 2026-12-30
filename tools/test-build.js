/* Prove della generazione delle pagine: node --test tools/test-build.js */
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { build, controlla, riempi, LINGUE } = require("./build.js");

const out = fs.mkdtempSync(path.join(os.tmpdir(), "podere-"));
test.after(() => fs.rmSync(out, { recursive: true, force: true }));
build(out);
const pagine = LINGUE.flatMap((l, i) => ["", "privacy/"].map(p => `proposta-h/${i ? l + "/" : ""}${p}index.html`));

test("ogni pagina è completa: nessun segnaposto rimasto, lingua giusta", () => pagine.forEach((p, i) => {
  const s = fs.readFileSync(path.join(out, p), "utf8");
  assert.doesNotMatch(s, /\{\{|\{\w+\}|undefined|NaN/, p);
  assert.ok(s.includes(`<html lang="${LINGUE[Math.floor(i / 2)]}">`), p);
}));
test("link e file locali esistono", () => pagine.forEach(p => {
  const s = fs.readFileSync(path.join(out, p), "utf8");
  for (const [, url] of s.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
    const f = path.join(out, path.dirname(p), url.replace(/\?.*/, ""));
    assert.ok(fs.existsSync(url.endsWith("/") ? path.join(f, "index.html") : f), `${p}: ${url}`);
  }
}));
test("i dati strutturati per Google sono JSON valido", () => pagine.filter(p => !p.includes("privacy")).forEach(p =>
  JSON.parse(fs.readFileSync(path.join(out, p), "utf8").match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])));
test("traduzioni: segnala chiavi mancanti, in più, vuote e plurali incompleti", () => {
  const it = { a: "x", b: { c: "y" }, n: { one: "1", other: "2" }, e: ["p", "q"] };
  assert.deepEqual(controlla(it, { a: " ", b: {}, z: "", n: { one: "1", other: "2" }, e: ["p"] }, "cs"), [
    'cs.json: "a" è vuoto', 'cs.json: manca "b.c"', 'cs.json: manca la forma plurale "n.few"',
    'cs.json: "e" ha 1 voci invece di 2', 'cs.json: "z" non c\'è in it.json'
  ]);
});
test("template: una chiave sconosciuta ferma la generazione", () =>
  assert.throws(() => riempi("{{hero.titlo}}", { hero: { titolo: "x" } }, s => s), /hero\.titlo/));
