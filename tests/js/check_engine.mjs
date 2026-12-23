// Recomputes with web/engine.js every case Python computed, and exits with 1 at the first difference.
import { readFileSync } from "node:fs";
import { assess, readChange, reaches, possibleClasses, missing, settle, yesNo, annex, condition63 } from "../../web/engine.js";

const V = JSON.parse(readFileSync(new URL("../fixtures/js_vectors.json", import.meta.url)));
let checks = 0, failures = 0;
const expect = (ok, what) => { checks++; if (!ok) { failures++; if (failures <= 20) console.error("difference:", what); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

for (const c of V.cases) {
  const r = assess(c.system, V.cfg, V.cfg.headcount, c.deployer);
  for (const k of ["class", "role", "timing", "workers", "obligations", "rules", "questions", "literacy"])
    expect(same(r[k], c[k]), `${c.system.system_id} ${k}: ${JSON.stringify(r[k])} vs ${JSON.stringify(c[k])}`);
}
for (const c of V.changes) {
  const r = readChange(c, V.cfg);
  expect(r.outcome === c.outcome && r.from === c.from && r.provider === c.provider, `change ${JSON.stringify(c)}: ${JSON.stringify(r)}`);
}
// A gap is never read as a No
const full = V.cases[0].system, C = V.cfg.countries, gap = (k) => ({ ...full, system: "x", [k]: "" });
expect(same(missing({ ...full, system: "x" }, C), []), "a complete system has nothing missing");
for (const k of ["supplier", "applicants", "infers_emotions", "annex_iii", "profiling", "interacts", "on_market_before", "controls_input_data"])
  expect(missing(gap(k), C).includes(k), `missing ${k}`);
expect(possibleClasses(gap("infers_emotions")).length === 2, "without the emotions answer the class is open");
expect(same(possibleClasses({ infers_emotions: "Yes", medical_or_safety: "No" }), ["Prohibited"]), "a prohibited use is settled at once");
expect(!missing({ system: "x", supplier: "Vendor", in_it: "Yes", applicants: "Yes", infers_emotions: "Yes", medical_or_safety: "No" }, C).length, "a prohibited use asks nothing more");
expect(settle({ annex_iii: "None" }).profiling === "No", "settle");
const fr = V.cfg.worker_rules.find((r) => r.key === "W-FR1");
expect(reaches(fr, 49) === false && reaches(fr, 50) === true && reaches(fr, null) === null, "size threshold");
// Reading answers the way files write them
for (const [v, w] of [["Yes", "Yes"], ["sì", "Yes"], ["Ja", "Yes"], ["TAK", "Yes"], ["x", "Yes"], ["oui", "Yes"], ["No", "No"], ["", ""], ["nee", "No"], ["Non", "No"], ["maybe", null]])
  expect(yesNo(v) === w, `yesNo(${v})`);
for (const [v, w] of [["4(a)", "4(a)"], ["4a", "4(a)"], ["4 (b)", "4(b)"], ["None", "None"], ["", ""], ["5", null]])
  expect(annex(v) === w, `annex(${v})`);
for (const [v, w] of [["(a)", "(a)"], ["d", "(d)"], ["None", "None"], ["", ""], ["e", null]]) expect(condition63(v) === w, `condition63(${v})`);
console.log(`${checks - failures} of ${checks} values agree with Python in ${V.cases.length} systems and ${V.changes.length} changes`);
process.exit(failures ? 1 : 0);
