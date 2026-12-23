// The parts of the browser tool with no Python twin: the two languages, lists in the encodings Excel writes, the
// encrypted working file, the Word documents and the calendar.
//   node tests/js/check_modules.mjs
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { UI } from "../../web/text.js";
import * as IT from "../../web/law-it.js";
import { CATALOGUE } from "../../web/catalogue.js";
import { SAMPLE } from "../../web/sample.js";
import { lock, unlock, MIN_PASSWORD } from "../../web/workfile.js";
import { decodeText, parseCsv, readTable } from "../../web/design/table.js";
import { writeXlsx } from "../../web/design/xlsx.js";
import { writeDocx, toHtml } from "../../web/docx.js";
import { writeIcs } from "../../web/ws/documents.js";
import { monthAfter } from "../../web/ws/registers.js";

const web = new URL("../../web/", import.meta.url), read = (f) => readFile(new URL(f, web), "utf8");
const cfg = JSON.parse(await read("inputs.json"));

// ---- both languages say everything, and no text is written twice under one name
const names = [...(await read("text.js")).matchAll(/(?:^|[ ,{])([a-zA-Z]\w*): \["/gm)].map((m) => m[1]);
assert.deepEqual(names.filter((k, i) => names.indexOf(k) !== i), [], "a text defined twice");
for (const k of Object.keys(UI.en)) {
  const v = [UI.en[k], UI.it[k]];
  assert.ok(v.every((x) => typeof x === "string" && x.trim()), `${k}: English and Italian`);
  const holes = (s) => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join();
  assert.equal(holes(v[0]), holes(v[1]), `${k}: the same values in both languages`);
}
const same = (name, table, keys) => assert.deepEqual(Object.keys(table).sort(), [...keys].sort(), `${name}: every key in Italian, and no other`);
same("duties", IT.IT_OBBLIGHI, cfg.obligations.map((o) => o.key));
same("proofs", IT.IT_PROVE, cfg.obligations.map((o) => o.key));
same("national rules", IT.IT_REGOLE, cfg.worker_rules.map((r) => r.key));
same("supplier questions", IT.IT_DOMANDE, cfg.vendor_questions.map((q) => q.key));
same("why the questions", IT.IT_MOTIVI, cfg.vendor_questions.map((q) => q.key));
same("training modules", IT.IT_MODULI, cfg.literacy.map((m) => m.key));
same("changes", IT.IT_BASI, Object.keys(cfg.change_types));
for (const r of cfg.worker_rules) assert.ok(!/\b(of|with|where)\b/.test(IT.fonte(r.source)) || r.country === "IE", r.key);
for (const o of cfg.obligations) assert.ok(IT.IT_CHI[o.who], `who: ${o.who}`);
for (const c of cfg.countries) assert.ok(IT.PAESI_IT[c] && cfg.authorities[c].en && cfg.authorities[c].it, `country ${c}`);
for (const k of Object.keys(cfg.change_types)) assert.ok(UI.en[`ch_${k}`], `change ${k}`);

// every text the code asks for exists
const used = new Set();
for (const f of ["index.html", "app.js", ...(await readdir(new URL("ws/", web))).map((x) => `ws/${x}`)]) {
  const s = await read(f);
  for (const m of s.matchAll(/\bt\("(\w+)"/g)) used.add(m[1]);
  for (const m of s.matchAll(/data-i18n="(\w+)"/g)) used.add(m[1]);
  for (const m of s.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const p of m[1].split(";")) used.add(p.split(":")[1]);
}
for (const k of used) assert.ok(UI.en[k], `text ${k}`);
// what the offline copy lists is what the page loads
const kept = new Set((await read("sw.js")).match(/"[\w./-]+\.\w+"/g).map((x) => x.slice(1, -1)));
for (const f of kept) if (f !== "ai_systems.csv") await readFile(new URL(f, web));
for (const f of ["app.js", ...(await readdir(new URL("ws/", web))).map((x) => `ws/${x}`)])
  for (const m of (await read(f)).matchAll(/from "([^"]+)"/g)) assert.ok(kept.has(new URL(m[1], new URL(f, web)).href.slice(web.href.length)), `${f}: ${m[1]} offline`);

// ---- the sample and the list of usual tools
const systems = parseCsv(await readFile(new URL("../../data/ai_systems.csv", import.meta.url), "utf8")).rows;
assert.deepEqual(SAMPLE.map((x) => x.en.system), systems.map((s) => s.system), "the sample's words are in the order of the register");
const video = CATALOGUE.find((c) => c.id === "video");
assert.ok(!("infers_emotions" in video.answers), "whether a tool infers emotions is asked, never suggested");

// ---- files the way other software writes them
const bytes = (s, enc = "utf8") => new Uint8Array(Buffer.from(s, enc));
assert.equal(decodeText(bytes("Qualità", "latin1")), "Qualità", "Excel's own encoding");
assert.equal(decodeText(bytes("Qualità")), "Qualità");
assert.equal(decodeText(new Uint8Array([0x57, 0x79, 0x70, 0xb3, 0x61, 0x74, 0x61])), "Wypłata", "Polish Excel");
const book = writeXlsx([{ name: "S", rows: [["system", "vendor"], ["Città & <x>", "Così srl"]] }]);
const sheet = await readTable({ name: "s.xlsx", arrayBuffer: async () => book.buffer.slice(book.byteOffset, book.byteOffset + book.byteLength) }, { fields: [{ key: "system" }, { key: "vendor" }] });
assert.deepEqual([sheet.rows[0].system, sheet.rows[0].vendor], ["Città & <x>", "Così srl"]);

// ---- the working file
const state = { systems: [{ id: "S1", system: "Classifica dei CV" }], note: "è già → deciso" }, password = "correct horse";
const text = await lock(state, password);
assert.ok(!text.includes("Classifica"), "nothing readable in the file");
assert.deepEqual(await unlock(text, password), state);
const fails = async (x, p, why) => assert.rejects(unlock(x, p), (e) => e.message === why, why);
await assert.rejects(lock(state, "x".repeat(MIN_PASSWORD - 1)), /short/);
await fails(text, "wrong horse!", "password");
await fails("not json", password, "format");
await fails(JSON.stringify({ ...JSON.parse(text), format: "pay-transparency-case" }), password, "format");
await fails(JSON.stringify({ ...JSON.parse(text), version: 2 }), password, "version");
await fails(JSON.stringify({ ...JSON.parse(text), rounds: 100000 }), password, "password");
assert.notEqual(JSON.parse(await lock(state, password)).iv, JSON.parse(text).iv, "a new key and nonce at every save");

// ---- Word documents: text from the person's file stays text
const blocks = [{ h1: "T <1>" }, { p: "**A & B** plain" }, { table: [["k", "v"], ["<b>x</b>", "1"]] }];
const doc = new TextDecoder("latin1").decode(writeDocx(blocks, { title: "T" }));
assert.ok(doc.startsWith("PK") && doc.includes("word/document.xml"));
const html = toHtml(blocks);
assert.ok(!html.includes("<b>x</b>") && html.includes("&lt;b&gt;x") && html.includes("<b>A &amp; B</b>"));

// ---- the calendar and the month to answer in
const ics = writeIcs([{ id: "a", date: "2027-12-31", title: "Informare i lavoratori, i candidati; e le rappresentanze sindacali perché è già dovuto", note: "uno\ndue" }], "20261223T100000Z");
assert.ok(ics.includes("DTSTART;VALUE=DATE:20271231\r\nDTEND;VALUE=DATE:20280101\r\n") && ics.includes("DESCRIPTION:uno\\ndue"));
assert.ok(ics.split("\r\n").every((l) => Buffer.byteLength(l) <= 75), "lines of 75 bytes at most");
assert.ok(ics.replaceAll("\r\n ", "").includes("lavoratori\\, i candidati\\; e"));
assert.deepEqual(["2026-12-31", "2028-01-31", "2026-11-15"].map(monthAfter), ["2027-01-31", "2028-02-29", "2026-12-15"]);
console.log("Languages, lists, working file, Word documents and calendar: all checks passed");
