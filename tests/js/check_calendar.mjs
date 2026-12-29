// What the calendar of the shared company page is told.   node tests/js/check_calendar.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { duties } from "../../web/calendar.js";

const cfg = JSON.parse(readFileSync(new URL("../../web/inputs.json", import.meta.url), "utf8"));
const keys = (xs) => xs.map((x) => x.key);
const x = await duties({ IT: 1053, FR: 49, NL: 50, AT: 4, PL: 3, GB: 900 }, { cfg });
assert.deepEqual(keys(x.now), ["O01", "O02", "O03"]);
assert.deepEqual([x.ahead.from, keys(x.ahead.items)], ["2027-12-02", ["O04", "O05", "O06", "O07", "O08", "O09", "O10", "O11"]]);
assert.ok(x.now.every((o) => o.from <= x.checked) && x.ahead.items.every((o) => o.from === x.ahead.from), "what is in force and what is to come");
assert.deepEqual(x.countries.map((c) => [c.country, keys(c.rules)]), [["IT", ["W-IT1", "W-IT2", "W-IT3", "W-IT4"]], ["FR", ["W-FR3"]], ["NL", ["W-NL1", "W-NL2", "W-NL3"]], ["PL", ["W-PL1"]]], "a rule for 50 people does not reach 49");
const it = await duties(Object.fromEntries(cfg.countries.map((c) => [c, 500])), { cfg, lang: "it" });
assert.equal(it.countries.flatMap((c) => c.rules).length, cfg.worker_rules.length);
for (const o of [...it.now, ...it.ahead.items, ...it.countries.flatMap((c) => c.rules)]) for (const [k, v] of Object.entries(o)) assert.ok(v, `${o.key} has its ${k} in Italian`);
console.log("calendar: duties, dates and national rules as in the register");
